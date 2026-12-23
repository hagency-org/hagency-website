import {readFile, writeFile} from 'node:fs/promises';

// Refresh src/data/releases.json from GitHub Releases.
// Writes the file only when release tags, metadata or asset digests changed (or when --force is passed).
const force = process.argv.includes('--force');
const targetUrl = new URL('../src/data/releases.json', import.meta.url);
const repositories = {
  robrix2: 'hagency-org/hagency-desktop',
  palpo: 'palpo-im/palpo',
  hagency: 'hagency-org/hagency-server',
};

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'hagency-website-release-sync',
  ...(process.env.GITHUB_TOKEN ? {Authorization: `Bearer ${process.env.GITHUB_TOKEN}`} : {}),
};

async function parseChecksums(url) {
  if (!url) return new Map();
  try {
    const res = await fetch(url, {headers: {'User-Agent': 'hagency-website-release-sync'}});
    if (!res.ok) return new Map();
    const text = await res.text();
    const map = new Map();
    for (const line of text.split(/\r?\n/)) {
      const match = line.trim().match(/^([a-fA-F0-9]{64})\s+\*?(.+)$/);
      if (match) map.set(match[2].trim(), `sha256:${match[1].toLowerCase()}`);
    }
    return map;
  } catch {
    return new Map();
  }
}

const results = await Promise.all(
  Object.entries(repositories).map(async ([id, repo]) => {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=30`, {headers});
    if (!response.ok) throw new Error(`${repo}: GitHub returned ${response.status}`);
    const candidates = (await response.json())
      .filter(r => !r.draft)
      .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
    // /releases/latest excludes Desktop prereleases. Select the newest release with actual installer assets.
    const release =
      id === 'hagency'
        ? candidates[0]
        : candidates.find(r => r.assets.some(a => /\.(tar\.gz|zip|apk|deb|dmg|exe|appimage)$/i.test(a.name)));
    if (!release) throw new Error(`${repo}: no published release snapshot found`);
    const checksums =
      release.assets.find(a => /^SHA256SUMS(?:\.txt)?$/.test(a.name))?.browser_download_url ?? null;
    const fallbackDigests = await parseChecksums(checksums);
    const assets = release.assets
      .filter(a => /\.(tar\.gz|zip|apk|deb|dmg|exe|appimage)$/i.test(a.name))
      .map(a => {
        const name = a.name.toLowerCase();
        const platform = /macos|apple-darwin/.test(name)
          ? 'macos'
          : /windows/.test(name)
            ? 'windows'
            : /android/.test(name)
              ? 'android'
              : /linux/.test(name)
                ? 'linux'
                : null;
        const arch = /aarch64|arm64/.test(name)
          ? 'ARM64'
          : /x86_64|amd64|x64/.test(name)
            ? 'x86-64'
            : null;
        if (!platform || !arch) throw new Error(`Unrecognized installer: ${a.name}`);
        const digest = a.digest || fallbackDigests.get(a.name) || undefined;
        return {
          name: a.name,
          url: a.browser_download_url,
          size: a.size,
          platform,
          arch,
          signature: release.assets.find(s => s.name === a.name + '.sig')?.browser_download_url ?? null,
          ...(digest ? {digest} : {}),
        };
      });
    return {
      id,
      tag: release.tag_name,
      publishedAt: release.published_at,
      prerelease: release.prerelease,
      source: release.html_url,
      assets,
      checksums,
    };
  }),
);

let previousReleases = null;
try {
  const existing = JSON.parse(await readFile(targetUrl, 'utf8'));
  previousReleases = existing.releases;
} catch {
  // File missing or invalid; write fresh snapshot.
}

if (!force && JSON.stringify(previousReleases) === JSON.stringify(results)) {
  console.log('Release manifest is already up to date.');
} else {
  await writeFile(
    targetUrl,
    JSON.stringify({verifiedAt: new Date().toISOString(), releases: results}, null, 2) + '\n',
  );
  console.log(
    `Updated ${results.length} release records (${results.map(r => `${r.id}:${r.tag}`).join(', ')}) and ${results.reduce((n, r) => n + r.assets.length, 0)} installers.`,
  );
}
