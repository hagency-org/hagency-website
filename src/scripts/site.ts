const themeButton = document.querySelector<HTMLButtonElement>('.theme-toggle');
themeButton?.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('hagency-theme', theme); } catch { /* Theme still works for this page. */ }
});
const toggle = document.querySelector<HTMLButtonElement>('.mobile-toggle');
const mobile = document.querySelector<HTMLElement>('#mobile-nav');
toggle?.addEventListener('click', () => {
  if (!mobile) return;
  mobile.hidden = !mobile.hidden;
  toggle.setAttribute('aria-expanded', String(!mobile.hidden));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile && !mobile.hidden) { mobile.hidden = true; toggle?.setAttribute('aria-expanded', 'false'); toggle?.focus(); }
});
document.addEventListener('click', event => {
  document.querySelectorAll<HTMLDetailsElement>('.project-menu[open]').forEach(menu => { if (event.target instanceof Node && !menu.contains(event.target)) menu.open = false; });
});

const dialog = document.querySelector<HTMLDialogElement>('.search-dialog');
const input = dialog?.querySelector<HTMLInputElement>('input');
const results = dialog?.querySelector<HTMLElement>('.search-results');
type SearchItem = { title: string; description: string; href: string; type: string; keywords?: string };
const items: SearchItem[] = JSON.parse(dialog?.dataset.searchIndex ?? '[]');
function renderSearch() {
  if (!results || !input) return;
  const query = input.value.trim().toLocaleLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);
  const score = (item: SearchItem) => terms.reduce((sum, term) => sum + (item.title.toLocaleLowerCase().includes(term) ? 3 : item.description.toLocaleLowerCase().includes(term) ? 2 : 1), 0);
  const matches = items.filter(item => terms.every(term => `${item.title} ${item.description} ${item.type} ${item.keywords ?? ''}`.toLocaleLowerCase().includes(term))).sort((a,b)=>score(b)-score(a)).slice(0, 9);
  results.replaceChildren();
  for (const item of matches) {
    const a = document.createElement('a'); a.href = item.href;
    const type = document.createElement('span'); type.className = 'eyebrow'; type.textContent = item.type;
    const title = document.createElement('strong'); title.textContent = item.title;
    const description = document.createElement('p'); description.textContent = item.description;
    a.append(type, title, description); results.append(a);
  }
  if (!matches.length) { const p = document.createElement('p'); p.className = 'search-empty'; p.textContent = dialog?.dataset.empty ?? ''; results.append(p); }
}
const openSearch = () => { if (dialog && !dialog.open && !document.querySelector('.screenshot-dialog[open]')) { dialog.showModal(); renderSearch(); input?.focus(); } };
document.querySelectorAll('.search-open').forEach(button => button.addEventListener('click', openSearch));
document.querySelector('.search-close')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
input?.addEventListener('input', renderSearch);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dialog?.open) { event.preventDefault(); dialog.close(); }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
});

document.querySelectorAll<HTMLElement>('[data-demo]').forEach(demo => {
  const buttons = [...demo.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const panels = [...demo.querySelectorAll<HTMLElement>('[data-panel]')];
  const prev = demo.querySelector<HTMLButtonElement>('[data-prev]');
  const next = demo.querySelector<HTMLButtonElement>('[data-next]');
  let active = 0;
  const show = (index: number) => {
    active = Math.max(0, Math.min(index, panels.length - 1));
    panels.forEach((panel, i) => { panel.hidden = i !== active; });
    buttons.forEach((button, i) => { button.classList.toggle('active', i === active); button.setAttribute('aria-pressed', String(i === active)); });
    if (prev) prev.disabled = active === 0;
    const label = next?.querySelector('span');
    if (label && next) label.textContent = (active === panels.length - 1 ? next.dataset.replayLabel : next.dataset.nextLabel) ?? '';
    const count = demo.querySelector('[data-progress] span'); if (count) count.textContent = String(active + 1);
  };
  buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
  prev?.addEventListener('click', () => show(active - 1));
  next?.addEventListener('click', () => show(active === panels.length - 1 ? 0 : active + 1));
});

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  const block = button.closest('.code-block'); const code = block?.querySelector('code')?.textContent;
  if (!code) return;
  const label = button.querySelector('span'); const initial = label?.textContent;
  try { await navigator.clipboard.writeText(code); if (label) label.textContent = button.dataset.success ?? ''; const status = block?.querySelector('.copy-status'); if (status) status.textContent = button.dataset.success ?? ''; setTimeout(() => { if (label) label.textContent = initial ?? ''; }, 1800); }
  catch { const status = block?.querySelector('.copy-status'); if (status) { status.classList.remove('sr-only'); status.textContent = button.dataset.failure ?? ''; } }
}));

const platformSelect = document.querySelector<HTMLSelectElement>('[data-platform-select]');
platformSelect?.addEventListener('change', () => {
  const value = platformSelect.value;
  document.querySelectorAll<HTMLElement>('[data-download-row]').forEach(row => { row.hidden = value !== 'all' && !row.dataset.platform?.split(',').includes(value); });
  document.querySelectorAll<HTMLElement>('[data-release-group]').forEach(group => {
    const visible = [...group.querySelectorAll<HTMLElement>('[data-download-row]')].some(row => !row.hidden);
    const empty = group.querySelector<HTMLElement>('[data-platform-empty]'); if (empty) empty.hidden = visible;
  });
});

document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const container = button.closest('[data-filter-group]');
  container?.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(item => { item.setAttribute('aria-pressed', String(item === button)); });
  document.querySelectorAll<HTMLElement>('[data-filter-item]').forEach(item => { item.hidden = button.dataset.filter !== 'all' && item.dataset.filterItem !== button.dataset.filter; });
}));

document.querySelectorAll<HTMLAnchorElement>('[data-language-switch]').forEach(link => {
  if (location.hash) link.href += location.hash;
});

document.querySelectorAll<HTMLElement>('[data-network]').forEach(network => {
  const buttons = [...network.querySelectorAll<HTMLButtonElement>('[data-network-mode]')];
  const panels = [...network.querySelectorAll<HTMLElement>('[data-network-panel]')];
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    panels.forEach(panel => { panel.hidden = panel.dataset.networkPanel !== button.dataset.networkMode; });
  }));
});

document.querySelectorAll<HTMLElement>('[data-permission-example]').forEach(example => {
  const select = example.querySelector<HTMLSelectElement>('[data-room-role]');
  select?.addEventListener('change', () => {
    const moderator = select.value === 'moderator';
    example.querySelectorAll('[data-room-role-label]').forEach(label => { label.textContent = (moderator ? example.dataset.moderator : example.dataset.member) ?? ''; });
    example.querySelectorAll<HTMLElement>('[data-capability]').forEach(row => {
      const granted = row.dataset.elevated !== 'true' || moderator;
      row.dataset.granted = String(granted);
      const check = row.querySelector<HTMLElement>('[data-permission-check]');
      const lock = row.querySelector<HTMLElement>('[data-permission-lock]');
      const label = row.querySelector('[data-permission-label]');
      if (check) check.hidden = !granted;
      if (lock) lock.hidden = granted;
      if (label) label.textContent = (granted ? example.dataset.allowed : example.dataset.restricted) ?? '';
    });
    const status = example.querySelector<HTMLElement>('[data-permission-status]');
    if (status) status.textContent = (moderator ? status.dataset.moderatorStatus : status.dataset.memberStatus) ?? '';
  });
});

const screenshotDialog = document.querySelector<HTMLDialogElement>('[data-screenshot-dialog]');
if (screenshotDialog) {
  const viewport = screenshotDialog.querySelector<HTMLElement>('[data-screenshot-image]')!;
  const status = screenshotDialog.querySelector<HTMLElement>('[data-screenshot-status]')!;
  const zoom = screenshotDialog.querySelector<HTMLButtonElement>('[data-screenshot-zoom]')!;
  const original = screenshotDialog.querySelector<HTMLAnchorElement>('[data-screenshot-original]')!;
  let opener: HTMLAnchorElement | undefined;
  const resetZoom = () => {
    screenshotDialog.classList.remove('is-zoomed');
    zoom.setAttribute('aria-pressed', 'false');
    zoom.textContent = zoom.dataset.actual ?? '';
    viewport.scrollTo(0, 0);
  };
  document.querySelectorAll<HTMLAnchorElement>('[data-screenshot]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    opener = link;
    screenshotDialog.querySelector('#screenshot-title')!.textContent = link.dataset.title ?? '';
    screenshotDialog.querySelector('#screenshot-description')!.textContent = link.dataset.description ?? '';
    screenshotDialog.querySelector('[data-screenshot-metadata]')!.textContent = link.dataset.metadata ?? '';
    original.href = link.href;
    resetZoom();
    status.textContent = screenshotDialog.dataset.loading ?? '';
    status.hidden = false;
    const image = new Image();
    image.alt = link.dataset.alt ?? '';
    image.width = Number(link.dataset.width);
    image.height = Number(link.dataset.height);
    image.addEventListener('load', () => { if (image.isConnected) status.hidden = true; });
    image.addEventListener('error', () => {
      if (!image.isConnected) return;
      image.hidden = true;
      status.textContent = screenshotDialog.dataset.error ?? '';
      status.hidden = false;
    });
    viewport.replaceChildren(image);
    image.src = link.href;
    screenshotDialog.showModal();
  }));
  zoom.addEventListener('click', () => {
    const enlarged = screenshotDialog.classList.toggle('is-zoomed');
    zoom.setAttribute('aria-pressed', String(enlarged));
    zoom.textContent = (enlarged ? zoom.dataset.fit : zoom.dataset.actual) ?? '';
    viewport.scrollTo(0, 0);
  });
  screenshotDialog.querySelector('[data-screenshot-close]')?.addEventListener('click', () => screenshotDialog.close());
  screenshotDialog.addEventListener('click', event => {
    if (event.target !== screenshotDialog) return;
    const rect = screenshotDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) screenshotDialog.close();
  });
  screenshotDialog.addEventListener('close', () => {
    viewport.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
}

const reveal = document.querySelectorAll<HTMLElement>('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.06 });
  reveal.forEach(el => { el.classList.add('will-reveal'); observer.observe(el); });
}

/* Scroll progress rail + floating glass header */
const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
const siteHeader = document.querySelector<HTMLElement>('.site-header');
const syncScrollChrome = () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
  if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
  if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 28);
};
syncScrollChrome();
window.addEventListener('scroll', syncScrollChrome, { passive: true });
window.addEventListener('resize', syncScrollChrome, { passive: true });

/* Inline copy buttons ([data-copy-text]) */
document.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copyText ?? '';
    if (!text) return;
    const initial = btn.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = btn.dataset.copiedLabel ?? 'Copied';
      btn.classList.add('is-copied');
      window.setTimeout(() => {
        btn.textContent = initial;
        btn.classList.remove('is-copied');
      }, 1800);
    } catch { /* Clipboard unavailable in restricted context */ }
  });
});

/* Subtle pointer-tracking spotlight glow on cards */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach(card => {
    card.addEventListener('pointermove', (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
}

/* Hero ambient peer-mesh constellation canvas */
const meshCanvas = document.querySelector<HTMLCanvasElement>('[data-mesh-canvas]');
if (meshCanvas && !reducedMotion) {
  const ctx = meshCanvas.getContext('2d');
  if (ctx) {
    type NodePt = { x: number; y: number; vx: number; vy: number; r: number; c: string };
    const palette = ['rgba(45,212,168,0.55)', 'rgba(107,155,255,0.5)', 'rgba(245,166,59,0.45)', 'rgba(167,139,250,0.48)'];
    let width = 0, height = 0, raf = 0;
    const nodes: NodePt[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = meshCanvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      meshCanvas.width = Math.floor(width * dpr);
      meshCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = width < 640 ? 18 : 34;
      while (nodes.length < target) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: 1.4 + Math.random() * 1.6,
          c: palette[nodes.length % palette.length]
        });
      }
      if (nodes.length > target) nodes.length = target;
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 110 : 165;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.strokeStyle = `rgba(110, 215, 195, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = a.c;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(draw);
    });
  }
}

/* Hero quick-copy command switcher */
document.querySelectorAll<HTMLElement>('[data-quick-copy]').forEach(box => {
  const tabs = [...box.querySelectorAll<HTMLButtonElement>('[data-qc-tab]')];
  const display = box.querySelector<HTMLElement>('[data-qc-display]');
  const copyBtn = box.querySelector<HTMLButtonElement>('[data-qc-copy]');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const cmd = tab.dataset.qcCmd ?? '';
    const visibleText = tab.dataset.qcDisplayText ?? cmd;
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-pressed', String(on));
    });
    if (display) {
      display.replaceChildren();
      display.setAttribute('title', cmd);
      const sign = document.createElement('span');
      sign.className = 'prompt-sign';
      sign.textContent = '$ ';
      display.append(sign);
      visibleText.split(' ').forEach((tok, i) => {
        if (i > 0) display.append(document.createTextNode(' '));
        const cls = i === 0 ? 'cl-bin' : tok.startsWith('-') ? 'cl-flag' : (tok.includes('/') || tok.includes('.dmg')) ? 'cl-url' : '';
        if (cls) {
          const span = document.createElement('span');
          span.className = cls;
          span.textContent = tok;
          display.append(span);
        } else {
          display.append(document.createTextNode(tok));
        }
      });
    }
    if (copyBtn) copyBtn.dataset.copyText = cmd;
  }));
});

/* Hero interactive 4-agent room stage + live Approve button */
document.querySelectorAll<HTMLElement>('[data-hero-stage]').forEach(stage => {
  const buttons = [...stage.querySelectorAll<HTMLButtonElement>('[data-hero-agent]')];
  const panels = [...stage.querySelectorAll<HTMLElement>('[data-hero-panel]')];
  let idx = 0;
  let timer = 0;
  let userPinned = false;
  const select = (nextIdx: number) => {
    idx = (nextIdx + buttons.length) % buttons.length;
    const id = buttons[idx].dataset.heroAgent;
    buttons.forEach((btn, i) => {
      const on = i === idx;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    panels.forEach(panel => {
      panel.hidden = panel.dataset.heroPanel !== id;
    });
  };
  const stopAuto = () => {
    if (timer) { window.clearInterval(timer); timer = 0; }
    stage.classList.add('is-pinned');
  };
  buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => { userPinned = true; stopAuto(); select(i); });
  });
  stage.querySelectorAll<HTMLButtonElement>('[data-hero-approve]').forEach(btn => {
    btn.addEventListener('click', () => {
      userPinned = true;
      stopAuto();
      const approved = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(approved));
      btn.classList.toggle('is-approved', approved);
      btn.textContent = (approved ? btn.dataset.labelDone : btn.dataset.labelDefault) ?? '';
      const note = btn.closest('[data-hero-card]')?.querySelector<HTMLElement>('[data-hero-approve-note]');
      if (note) note.hidden = !approved;
    });
  });
  if (!reducedMotion && buttons.length > 1) {
    timer = window.setInterval(() => { if (!userPinned && !document.hidden) select(idx + 1); }, 6000);
    stage.addEventListener('pointerenter', stopAuto, { once: true });
  }
});

/* Bento interactive widgets (OS paths, 3-state custody, pool toggle, room ACLs) */
const bindToggle = (root: ParentNode, btnAttr: string, paneAttr: string) => {
  const btns = [...root.querySelectorAll<HTMLButtonElement>(`[${btnAttr}]`)];
  const panes = [...root.querySelectorAll<HTMLElement>(`[${paneAttr}]`)];
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute(btnAttr);
      btns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      panes.forEach(p => { p.hidden = p.getAttribute(paneAttr) !== val; });
    });
  });
};
document.querySelectorAll<HTMLElement>('[data-discovery-card]').forEach(card => {
  bindToggle(card, 'data-os-btn', 'data-os-pane');
  bindToggle(card, 'data-custody-btn', 'data-custody-pane');
});
document.querySelectorAll<HTMLElement>('[data-pool-card]').forEach(card => {
  bindToggle(card, 'data-pool-btn', 'data-pool-pane');
});
document.querySelectorAll<HTMLElement>('[data-space-card]').forEach(card => {
  bindToggle(card, 'data-room-btn', 'data-room-pane');
});

/* Collaboration & trust-boundary sandbox (#sandbox) */
document.querySelectorAll<HTMLElement>('[data-collab-sandbox]').forEach(root => {
  type StepData = {
    phase: string;
    activeNodes: string[];
    activeEdges: number[];
    roomAuthor: string;
    roomBadge: string;
    roomMessage: string;
    traceEvents: { kind: string; time: string; fnName: string; detail: string }[];
    custody: string;
    boundary: string;
    transport: string;
  };
  type ScenarioData = { id: string; steps: StepData[] };
  const scenarios: ScenarioData[] = JSON.parse(root.dataset.scenarios ?? '[]');
  if (!scenarios.length) return;
  const scBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sb-scenario]')];
  const nodeEls = [...root.querySelectorAll<HTMLElement>('[data-sb-node]')];
  const edgeEls = [...root.querySelectorAll<HTMLElement>('[data-sb-edge]')];
  const playBtn = root.querySelector<HTMLButtonElement>('[data-sb-play]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-sb-next]');
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-sb-reset]');
  const phaseEl = root.querySelector<HTMLElement>('[data-sb-phase]');
  const custodyEl = root.querySelector<HTMLElement>('[data-sb-custody]');
  const boundaryEl = root.querySelector<HTMLElement>('[data-sb-boundary]');
  const transportEl = root.querySelector<HTMLElement>('[data-sb-transport]');
  const badgeEl = root.querySelector<HTMLElement>('[data-sb-badge]');
  const authorEl = root.querySelector<HTMLElement>('[data-sb-author]');
  const msgEl = root.querySelector<HTMLElement>('[data-sb-message]');
  const traceEl = root.querySelector<HTMLElement>('[data-sb-trace]');

  let scIdx = 0;
  let stepIdx = 0;
  let timer = 0;

  const stopPlay = () => {
    if (timer) { window.clearInterval(timer); timer = 0; }
    if (playBtn) playBtn.textContent = `▶ ${root.dataset.playLabel ?? 'Auto-play'}`;
  };

  const render = () => {
    const sc = scenarios[scIdx];
    const st = sc.steps[stepIdx];
    scBtns.forEach((b, i) => {
      const on = i === scIdx;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    nodeEls.forEach(el => {
      el.classList.toggle('active', st.activeNodes.includes(el.dataset.sbNode ?? ''));
    });
    edgeEls.forEach(el => {
      el.classList.toggle('active', st.activeEdges.includes(Number(el.dataset.sbEdge)));
    });
    if (phaseEl) phaseEl.textContent = st.phase;
    if (custodyEl) custodyEl.textContent = st.custody;
    if (boundaryEl) boundaryEl.textContent = st.boundary;
    if (transportEl) transportEl.textContent = st.transport;
    if (badgeEl) badgeEl.textContent = st.roomBadge;
    if (authorEl) authorEl.textContent = st.roomAuthor;
    if (msgEl) msgEl.textContent = st.roomMessage;
    if (nextBtn) {
      const nextStepNum = ((stepIdx + 1) % sc.steps.length) + 1;
      nextBtn.textContent = `${root.dataset.nextLabel ?? 'Next'} (${nextStepNum}/${sc.steps.length})`;
    }
    if (traceEl) {
      traceEl.replaceChildren(...st.traceEvents.map(ev => {
        const item = document.createElement('div');
        item.className = 'trace-item';
        const meta = document.createElement('div');
        meta.className = 'trace-meta';
        const kind = document.createElement('span');
        kind.className = `trace-kind tk-${ev.kind.toLowerCase()}`;
        kind.textContent = ev.kind;
        const time = document.createElement('span');
        time.className = 'trace-time';
        time.textContent = ev.time;
        meta.append(kind, time);
        const codeWrap = document.createElement('div');
        codeWrap.className = 'trace-code';
        const fn = document.createElement('span');
        fn.className = 'tc-fn';
        fn.textContent = ev.fnName;
        const det = document.createElement('span');
        det.className = 'tc-detail';
        det.textContent = ev.detail;
        codeWrap.append(fn, det);
        item.append(meta, codeWrap);
        return item;
      }));
    }
  };

  scBtns.forEach((btn, i) => btn.addEventListener('click', () => {
    stopPlay();
    scIdx = i;
    stepIdx = 0;
    render();
  }));
  nextBtn?.addEventListener('click', () => {
    stopPlay();
    stepIdx = (stepIdx + 1) % scenarios[scIdx].steps.length;
    render();
  });
  resetBtn?.addEventListener('click', () => {
    stopPlay();
    stepIdx = 0;
    render();
  });
  playBtn?.addEventListener('click', () => {
    if (timer) { stopPlay(); return; }
    if (playBtn) playBtn.textContent = `⏸ ${root.dataset.pauseLabel ?? 'Pause'}`;
    timer = window.setInterval(() => {
      const sc = scenarios[scIdx];
      if (stepIdx < sc.steps.length - 1) {
        stepIdx += 1;
      } else {
        scIdx = (scIdx + 1) % scenarios.length;
        stepIdx = 0;
      }
      render();
    }, 2800);
  });
});

/* 60-second developer quickstart tabs */
document.querySelectorAll<HTMLElement>('[data-quickstart]').forEach(qs => {
  const tabs = [...qs.querySelectorAll<HTMLButtonElement>('[data-qs-tab]')];
  const panels = [...qs.querySelectorAll<HTMLElement>('[data-qs-panel]')];
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const id = tab.dataset.qsTab;
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    panels.forEach(p => { p.hidden = p.dataset.qsPanel !== id; });
  }));
});
