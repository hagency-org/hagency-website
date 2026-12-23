import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { chmod, mkdtemp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const dist = resolve('dist');
const site = new URL(process.env.SITE_URL || 'https://hagency.org/');
const prefix = site.pathname;
const publicOrigin = site.origin;
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml' };
let server, browser, origin;
async function walk(directory) {
  return (await Promise.all((await readdir(directory, { withFileTypes: true })).map(entry => entry.isDirectory()
    ? walk(join(directory, entry.name)) : join(directory, entry.name)))).flat();
}
before(async () => {
  if (process.env.PUBLISHED_SITE) {
    const published = new URL(process.env.PUBLISHED_SITE);
    assert.equal(published.pathname, prefix);
    origin = published.origin;
  } else {
    server = createServer(async (req, res) => {
      try {
        const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
        if (!pathname.startsWith(prefix)) { res.writeHead(404).end(); return; }
        let file = resolve(dist, pathname.slice(prefix.length));
        if (file !== dist && !file.startsWith(dist + sep)) { res.writeHead(403).end(); return; }
        if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
        res.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' }).end(await readFile(file));
      } catch { res.writeHead(404).end(); }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    origin = `http://127.0.0.1:${server.address().port}`;
  }
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); if (server) await new Promise(resolve => server.close(resolve)); });
async function withPage(run) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (new URL(response.url()).origin === origin && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  try { await run(page); assert.deepEqual(errors, []); } finally { await context.close(); }
}
test('GitHub Pages serves localized routes and assets under its base path', async () => {
  const routes = (await walk(dist)).filter(file => /[/\\](en|zh-cn)[/\\].*index\.html$/.test(file))
    .map(file => file.slice(dist.length + 1).replaceAll(sep, '/').replace(/index\.html$/, ''));
  assert.equal(routes.length, 68);
  await withPage(async page => {
    await page.goto(origin + prefix);
    await page.waitForURL(origin + prefix + 'en/');
    for (const route of routes) {
      const response = await page.goto(origin + prefix + route);
      assert.equal(response.status(), 200, route);
      assert.equal(await page.locator('main h1').count(), 1);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), publicOrigin + prefix + route);
      assert.equal(await page.locator('meta[name=robots]').count(), 0);
      const links = await page.locator('a[href],img[src],script[src],link[rel=stylesheet]').evaluateAll(nodes => nodes.map(node => node.getAttribute('href') || node.getAttribute('src')));
      for (const link of links) {
        const target = new URL(link, page.url());
        if (target.origin !== origin) continue;
        assert.ok(target.pathname.startsWith(prefix), `${route}: ${link} escapes the site base path`);
        const file = resolve(dist, decodeURIComponent(target.pathname.slice(prefix.length)));
        assert.ok(file === dist || file.startsWith(dist + sep));
        await stat(file);
      }
    }
    for (const path of ['sitemap.xml', 'en/rss.xml', 'zh-cn/rss.xml', 'install.sh']) {
      const res = await fetch(origin + prefix + path);
      assert.equal(res.status, 200, path);
      const content = await res.text();
      if (path === 'install.sh') {
        assert.match(content, /^#!\/usr\/bin\/env bash/);
        assert.match(content, /DEFAULT_ARM64_SHA256="[a-f0-9]{64}"/);
        assert.match(content, /printf 'Y\\n' \| PAGER=cat hdiutil attach/);
      } else {
        assert.ok(content.includes(publicOrigin + prefix));
      }
      assert.ok(!content.includes('localhost:4328'));
    }
    const outside = prefix === '/' ? '/hagency-website/en/' : '/en/';
    if (!process.env.PUBLISHED_SITE) assert.equal((await fetch(origin + outside)).status, 404);
  });
});
test('GitHub Pages serves Matrix well-known delegation for hagency.org', async () => {
  const clientRes = await fetch(origin + prefix + '.well-known/matrix/client');
  assert.equal(clientRes.status, 200);
  const client = await clientRes.json();
  assert.equal(client['m.homeserver']?.base_url, 'https://client.hagency.org/');
  assert.equal(client['m.authentication']?.issuer, 'https://client.hagency.org/auth/');
  assert.equal(client['m.authentication']?.account, 'https://client.hagency.org/auth/settings');
  assert.equal(client['org.matrix.msc2965.authentication']?.issuer, 'https://client.hagency.org/auth/');

  const serverRes = await fetch(origin + prefix + '.well-known/matrix/server');
  assert.equal(serverRes.status, 200);
  const serverDoc = await serverRes.json();
  assert.equal(serverDoc['m.server'], 'client.hagency.org:443');
});
test('install.sh ignores uninstalled bundles and background daemons while blocking open GUI apps', async () => {
  if (process.platform === 'win32') return;
  const scriptText = await (await fetch(origin + prefix + 'install.sh')).text();
  const work = await mkdtemp(join(tmpdir(), 'hagency-install-test-'));
  try {
    const binDir = join(work, 'bin');
    const appsDir = join(work, 'Applications');
    const appBundle = join(appsDir, 'Hagency Desktop.app');
    const scriptFile = join(work, 'install.sh');
    await mkdir(binDir, { recursive: true });
    await mkdir(appsDir, { recursive: true });
    await writeFile(scriptFile, scriptText, 'utf8');

    const writeStub = async (name, body) => {
      const p = join(binDir, name);
      await writeFile(p, `#!/usr/bin/env bash\n${body}\n`, 'utf8');
      await chmod(p, 0o755);
    };
    await writeStub('uname', 'if [[ "${1:-}" == "-s" ]]; then echo Darwin; else echo arm64; fi');
    await writeStub('ps', 'printf "%s\\n" "$MOCK_PS_LINES"');
    // Stop cleanly right at the download step so we know the running-app guard passed.
    await writeStub('curl', 'echo "REACHED_DOWNLOAD" >&2; exit 42');

    const runInstaller = (mockPs, extraEnv = {}) => {
      try {
        execFileSync('bash', [scriptFile], {
          env: {
            ...process.env,
            PATH: `${binDir}:${process.env.PATH}`,
            HAGENCY_INSTALL_DIR: appsDir,
            MOCK_PS_LINES: mockPs,
            ...extraEnv,
          },
          stdio: 'pipe',
          encoding: 'utf8',
        });
        return { code: 0, stderr: '' };
      } catch (err) {
        return { code: err.status, stderr: String(err.stderr ?? '') };
      }
    };

    // 1. App bundle removed from disk while old owner-daemon or GUI process remains in ps: allowed.
    let res = runInstaller(`${appBundle}/Contents/MacOS/hagency daemon run --home /tmp/owner`);
    assert.equal(res.code, 42);
    assert.match(res.stderr, /REACHED_DOWNLOAD/);

    // 2. App bundle exists on disk and background daemon/guardian/document workers are running: allowed.
    await mkdir(appBundle, { recursive: true });
    res = runInstaller([
      `${appBundle}/Contents/MacOS/hagency daemon run --home /Users/test/Library/Application Support/Hagency/owner-daemon`,
      `${appBundle}/Contents/MacOS/hagency guardian`,
      `${appBundle}/Contents/MacOS/hagency --hagency-extract-document`,
      `${appBundle}/Contents/MacOS/octos serve`,
    ].join('\n'));
    assert.equal(res.code, 42);
    assert.match(res.stderr, /REACHED_DOWNLOAD/);

    // 3. App bundle exists on disk and GUI app is open: blocked unless HAGENCY_FORCE=1.
    res = runInstaller([
      `${appBundle}/Contents/MacOS/hagency daemon run --home /tmp/owner`,
      `${appBundle}/Contents/MacOS/hagency`,
    ].join('\n'));
    assert.equal(res.code, 1);
    assert.match(res.stderr, /Hagency Desktop is currently open/);

    res = runInstaller(`${appBundle}/Contents/MacOS/hagency`, { HAGENCY_FORCE: '1' });
    assert.equal(res.code, 42);
    assert.match(res.stderr, /REACHED_DOWNLOAD/);
  } finally {
    await rm(work, { recursive: true, force: true });
  }
});
test('GitHub Pages keeps locale search screenshots and architecture interactive', async () => {
  for (const lang of ['en', 'zh-cn']) await withPage(async page => {
    await page.goto(origin + prefix + lang + '/projects/robrix2/');
    const other = lang === 'en' ? 'zh-cn' : 'en';
    assert.equal(await page.locator('[data-language-switch]').getAttribute('href'), prefix + other + '/projects/robrix2/');
    await page.locator('[data-language-switch]').click();
    await page.waitForURL(origin + prefix + other + '/projects/robrix2/');
    await page.locator('[data-screenshot]').first().click();
    await page.waitForFunction(() => document.querySelector('[data-screenshot-image] img')?.naturalWidth > 0);
    await page.locator('[data-screenshot-close]').click();
    await page.locator('.search-open').first().click();
    await page.locator('.search-dialog input').fill(other === 'en' ? 'approval' : '审批');
    const result = page.locator(`.search-results a[href="${prefix}${other}/docs/approvals/"]`);
    await result.click();
    await page.waitForURL(origin + prefix + other + '/docs/approvals/');
    await page.goto(origin + prefix + lang + '/architecture/');
    await page.locator('[data-architecture-view=runtimes]').click();
    await page.waitForFunction(() => document.querySelectorAll('.react-flow__node').length === 9);
    assert.equal(await page.locator('[data-architecture-view=runtimes]').getAttribute('aria-pressed'), 'true');
    await page.goto(origin + prefix + lang + '/media/');
    for (const link of await page.locator('a[download]').evaluateAll(nodes => nodes.map(node => node.href))) {
      assert.ok(new URL(link).pathname.startsWith(prefix));
      assert.equal((await fetch(link)).status, 200);
    }
  });
});
