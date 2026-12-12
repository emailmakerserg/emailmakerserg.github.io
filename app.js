const GITHUB_USER = 'emailmakerserg';

const PROJECTS = [
  {
    repo: 'region-selector-3d',
    title: 'Region Selector 3D',
    category: '3d',
    categoryLabel: '3D & Web',
    image: 'assets/region-selector-3d.png',
    demo: `https://${GITHUB_USER}.github.io/region-selector-3d/`,
    description:
      'Interactive zone labeling on floor plans and 360° panoramas with real-time 3D room generation, hand-rolled geometry & triangulation, and GLB/JSON/PNG export.',
    tags: ['three.js', 'Vite', 'ES Modules', 'Custom Geometry'],
    meta: '34 automated tests · On-demand WebGL rendering',
  },
  {
    repo: 'mech-arena-playable',
    title: 'Mech Arena Playable',
    category: 'playable',
    categoryLabel: 'Playable Ad',
    image: 'assets/mech-arena-playable.png',
    demo: `https://${GITHUB_USER}.github.io/mech-arena-playable/`,
    description:
      '25-second 3D playable ad built with three.js. Procedural mechs, instanced projectiles, WebAudio SFX, zero frame-loop allocations, packaged into single-HTML builds for Meta, Google, and MRAID.',
    tags: ['three.js', 'Playable Ad', 'WebAudio', 'MRAID'],
    meta: 'Single HTML ~142 KB gzip · 7 unit tests',
  },
  {
    repo: 'bastion-td-playable',
    title: 'Bastion TD Playable',
    category: 'playable',
    categoryLabel: 'Playable Ad',
    image: 'assets/bastion-td-playable.png',
    demo: `https://${GITHUB_USER}.github.io/bastion-td-playable/`,
    description:
      '30-second tower defense playable built with PixiJS. Pure-JS simulation core decoupled from rendering, procedural art & audio, and network adapters for Meta, Google, and MRAID.',
    tags: ['PixiJS', 'Playable Ad', 'Procedural Art', 'MRAID'],
    meta: 'Single HTML ~163 KB gzip · 16 simulation tests',
  },
  {
    repo: 'merge-guard-playable',
    title: 'Merge Guard Playable',
    category: 'playable',
    categoryLabel: 'Playable Ad',
    image: 'assets/merge-guard-playable.png',
    demo: `https://${GITHUB_USER}.github.io/merge-guard-playable/`,
    description:
      '30-second merge-defense playable on a 5×3 board built with PixiJS. Baked vector textures, fixed-size typed-array object pools, and single-file ad-network builds.',
    tags: ['PixiJS', 'Playable Ad', 'Object Pools', 'MRAID'],
    meta: 'Single HTML ~160 KB gzip · 14 unit tests',
  },
  {
    repo: 'md2pdf',
    title: 'md2pdf',
    category: 'tools',
    categoryLabel: 'CLI & Service',
    image: 'assets/md2pdf.png',
    demo: 'https://md2pdf.vesha.pro/',
    description:
      'Zero-dependency Markdown to PDF converter and HTTP service with built-in web UI. Custom GFM parser, layout engine, TrueType font subsetting, PDF 1.7 writer, and Prometheus metrics.',
    tags: ['Node.js 20+', 'Zero Deps', 'PDF 1.7', 'CLI & HTTP'],
    meta: '92 automated tests · No headless browser required',
  },
  {
    repo: 'insight-telegram-bot',
    title: 'Web Studio Telegram Bot',
    category: 'tools',
    categoryLabel: 'Telegram Bot',
    image: 'assets/insight-telegram-bot.png',
    demo: null,
    description:
      'Data-driven Telegram lead-qualification bot (59 steps, 264 buttons) with a no-code Google Sheets CMS, automatic project estimation, lead scoring, and durable outbox delivery.',
    tags: ['TypeScript', 'grammY', 'Google Sheets CMS', 'Outbox'],
    meta: '114 automated tests · Node.js 22+',
  },
  {
    repo: 'pulsewatch',
    title: 'PulseWatch',
    category: 'self-hosted',
    categoryLabel: 'Self-Hosted',
    image: 'assets/pulsewatch.png',
    demo: 'https://pulsewatch.vesha.pro/',
    description:
      'Lightweight cron & heartbeat monitoring service with explicit state-machine lifecycle, alert deduplication, retryable outbox queue, and live SSE dashboard.',
    tags: ['Node.js 20+', 'Zero Deps', 'SSE', 'PostgreSQL'],
    meta: '29 tests · ~64–128 MB RAM footprint',
  },
  {
    repo: 'feedlite',
    title: 'FeedLite',
    category: 'self-hosted',
    categoryLabel: 'Self-Hosted',
    image: 'assets/feedlite.png',
    demo: 'https://feedlite.vesha.pro/',
    description:
      'Minimalist self-hosted RSS/Atom feed reader with bounded-concurrency polling, fault-tolerant fan-out refresh, live SSE web UI, and optional PostgreSQL persistence.',
    tags: ['Node.js 20+', 'Zero Deps', 'RSS/Atom', 'SSE'],
    meta: '29 tests · ~128 MB RAM footprint',
  },
  {
    repo: 'pingbus',
    title: 'PingBus',
    category: 'self-hosted',
    categoryLabel: 'Self-Hosted',
    image: 'assets/pingbus.png',
    demo: null,
    description:
      'Lightweight HTTP pub-sub push notification server with topic access policies, rate limits, retryable delivery queue, and real-time SSE dashboard.',
    tags: ['Node.js 20+', 'Zero Deps', 'Pub-Sub', 'SSE'],
    meta: '29 tests · ~128 MB RAM footprint',
  },
  {
    repo: 'slotpoll',
    title: 'SlotPoll',
    category: 'self-hosted',
    categoryLabel: 'Self-Hosted',
    image: 'assets/slotpoll.png',
    demo: null,
    description:
      'Self-hosted group meeting & date polling app with quorum evaluation, deadline watchdog, notification outbox, and real-time SSE interface.',
    tags: ['Node.js 20+', 'Zero Deps', 'Scheduling', 'SSE'],
    meta: '28 tests · ~128 MB RAM footprint',
  },
];

const grid = document.getElementById('projects-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxClose = document.getElementById('lightbox-close');

function render(filter = 'all') {
  const items = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  grid.innerHTML = '';

  for (const p of items) {
    const repoUrl = `https://github.com/${GITHUB_USER}/${p.repo}`;
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="thumb-wrap" data-img="${p.image}" data-title="${p.title}">
        <img src="${p.image}" alt="${p.title} screenshot" loading="lazy" />
        <span class="cat-pill">${p.categoryLabel}</span>
        ${p.demo ? '<span class="live-pill">Live Demo</span>' : ''}
      </div>
      <div class="card-body">
        <h2 class="card-title">${p.title}</h2>
        <p class="card-desc">${p.description}</p>
        <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="card-meta">${p.meta}</div>
        <div class="card-actions">
          ${p.demo ? `<a class="btn btn-primary" href="${p.demo}" target="_blank" rel="noopener">Live Demo ↗</a>` : ''}
          <a class="btn ${p.demo ? 'btn-ghost' : 'btn-primary'}" href="${repoUrl}" target="_blank" rel="noopener">Source Code ↗</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  }

  for (const thumb of grid.querySelectorAll('.thumb-wrap')) {
    thumb.addEventListener('click', () => {
      lightboxImg.src = thumb.dataset.img;
      lightboxImg.alt = `${thumb.dataset.title} screenshot`;
      lightboxTitle.textContent = thumb.dataset.title;
      lightbox.showModal();
    });
  }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render(btn.dataset.filter);
  });
});

lightboxClose.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.close();
});

document.getElementById('year').textContent = new Date().getFullYear();
render('all');
