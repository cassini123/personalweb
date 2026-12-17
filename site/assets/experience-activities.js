const activityOrgs = [
  {
    id: 'tjvc',
    name: 'TJVC — Tongji Venture Club',
    role: 'Founder',
    logo: 'assets/logos/tjvc.jpg',
    logoClass: 'tjvc',
    blurb: 'Entrepreneurship community at Tongji — connecting founders, mentors, and venture-minded students across disciplines.',
    photos: [
      { src: 'assets/activities/placeholder-1.webp', cap: 'Community event · replace with your photo' },
      { src: 'assets/activities/placeholder-2.webp', cap: 'Workshop / pitch · placeholder' },
      { src: 'assets/activities/placeholder-3.webp', cap: 'Club gathering · placeholder' },
    ],
  },
  {
    id: 'tedx',
    name: 'TEDxTongjiU',
    role: 'Founder',
    logo: 'assets/logos/tedx-tongji.jpg',
    logoClass: 'tedx',
    blurb: 'Independently organized TED event at Tongji — curating speakers, stage experience, and ideas worth spreading on campus.',
    photos: [
      { src: 'assets/activities/placeholder-2.webp', cap: 'Stage / rehearsal · placeholder' },
      { src: 'assets/activities/placeholder-3.webp', cap: 'Team · placeholder' },
      { src: 'assets/activities/placeholder-1.webp', cap: 'Salon · placeholder' },
    ],
  },
  {
    id: 'tjai',
    name: 'TJAI',
    role: 'Co-founder',
    logo: 'assets/logos/tjai.jpg',
    logoClass: 'tjai',
    blurb: 'Student AI initiative at Tongji — talks, builds, and bridges between design students and emerging intelligent tools.',
    photos: [
      { src: 'assets/activities/placeholder-3.webp', cap: 'AI salon · placeholder' },
      { src: 'assets/activities/placeholder-1.webp', cap: 'Hack / demo · placeholder' },
      { src: 'assets/activities/placeholder-2.webp', cap: 'Community · placeholder' },
    ],
  },
];

const experienceEntries = [
  {
    id: 'bmw',
    name: 'BMW · XAI Lab',
    period: '2025',
    logo: 'assets/logos/bmw.svg',
    tags: ['Embodied AI', 'Lead'],
    summary: 'Sales companion robot and multimodal interaction — hardware–software integration in an automotive R&D context.',
    thumbs: ['assets/cover6.webp', 'assets/page6.webp', 'assets/page5.webp'],
    portfolio: [
      { src: 'assets/page6.webp', alt: 'BMW project board 1' },
      { src: 'assets/page5.webp', alt: 'BMW project board 2' },
    ],
  },
  {
    id: 'xuxu',
    name: '栩栩华生 · Media',
    period: 'Branding',
    logo: 'assets/logos/xuxu.svg',
    tags: ['AHKAH', 'Bonpoint', 'Diesel'],
    summary: 'Brand film and visual identity work for luxury and fashion clients — narrative, art direction, and cross-media delivery.',
    thumbs: ['assets/page2.webp', 'assets/page3.webp', 'assets/page4.webp'],
    portfolio: [
      { src: 'assets/page2.webp', alt: '栩栩华生 — branding still 1' },
      { src: 'assets/page3.webp', alt: '栩栩华生 — branding still 2' },
      { src: 'assets/page4.webp', alt: '栩栩华生 — branding still 3' },
    ],
  },
  {
    id: 'fablab',
    name: 'Tongji · FabLab O',
    period: 'Fab / making',
    logo: 'assets/logos/tongji.svg',
    tags: ['CNC', 'Prototyping'],
    summary: 'Digital fabrication, laser cutting, and physical prototyping for coursework and installation builds.',
    thumbs: ['assets/cover1.webp', 'assets/page1.webp'],
    portfolio: [
      { src: 'assets/page1.webp', alt: 'FabLab work 1' },
      { src: 'assets/cover1-outline.webp', alt: 'Fabrication study' },
    ],
  },
  {
    id: 'upm',
    name: 'UPM · CSDMM Lab',
    period: 'Madrid',
    logo: 'assets/logos/upm.svg',
    tags: ['Media lab', 'Research'],
    summary: 'Creative systems and media production research at Universidad Politécnica de Madrid — CSDMM Lab.',
    thumbs: ['assets/page7.webp', 'assets/vision-spatial.webp'],
    portfolio: [{ src: 'assets/page7.webp', alt: 'UPM CSDMM documentation' }],
  },
];

function renderActivities() {
  const pivot = document.getElementById('activity-pivot');
  const stage = document.getElementById('activity-stage');
  if (!pivot || !stage) return;

  pivot.innerHTML = activityOrgs
    .map(
      (o, i) => `<button type="button" data-activity="${o.id}" aria-pressed="${i === 0}">
      <span class="logo-wrap ${o.logoClass}"><img src="${o.logo}" alt=""></span>
      <span><h3>${o.name}</h3><p>${o.role}</p></span>
    </button>`
    )
    .join('');

  function paint(id) {
    const o = activityOrgs.find((x) => x.id === id) || activityOrgs[0];
    pivot.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.activity === o.id));
    stage.innerHTML = `<div class="activity-stage-head">
      <div class="eyebrow">${o.role}</div>
      <h3>${o.name}</h3>
      <p>${o.blurb}</p>
    </div>
    <div class="activity-strip" tabindex="0" aria-label="Activity photos for ${o.name}">
      ${o.photos.map((p) => `<figure class="activity-card"><img src="${p.src}" alt=""><figcaption>${p.cap}</figcaption></figure>`).join('')}
    </div>`;
  }

  pivot.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-activity]');
    if (btn) paint(btn.dataset.activity);
  });
  paint(activityOrgs[0].id);
}

function openExperiencePortfolio(entry) {
  const dlg = document.getElementById('detail');
  const body = document.getElementById('detailbody');
  if (!dlg || !body) return;
  body.innerHTML = `<div class="eyebrow">Experience / ${entry.period}</div>
    <h2>${entry.name}</h2>
    <div class="exp-tags">${entry.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
    <p>${entry.summary}</p>
    <p class="mono">Selected documentation · click to zoom</p>
    ${entry.portfolio.map((im) => `<img src="${im.src}" alt="${im.alt}" onclick="this.classList.toggle('zoom')">`).join('')}
    <a class="cta" href="assets/portfolio.pdf" target="_blank">Full portfolio PDF ↗</a>`;
  dlg.showModal();
  dlg.scrollTop = 0;
}

function renderExperience() {
  const rail = document.getElementById('experience-rail');
  const hint = document.getElementById('experience-hint');
  if (!rail) return;

  rail.innerHTML = experienceEntries
    .map(
      (e, i) => `<article class="exp-item" data-exp="${e.id}" aria-expanded="${i === 0}">
      <button type="button" class="exp-trigger" aria-controls="exp-panel-${e.id}">
        <img src="${e.logo}" alt="">
        <span class="exp-meta"><h3>${e.name}</h3><span>${e.period}</span></span>
        <span class="exp-chevron" aria-hidden="true">›</span>
      </button>
      <div class="exp-drawer" id="exp-panel-${e.id}">
        <div class="exp-tags">${e.tags.map((t) => `<span>${t}</span>`).join('')}</div>
        <p>${e.summary}</p>
        <div class="exp-thumbs">${e.thumbs.map((src, ti) => `<button type="button" data-exp-thumb="${e.id}" data-index="${ti}"><img src="${src}" alt=""></button>`).join('')}</div>
        <button type="button" class="exp-open" data-exp-open="${e.id}">Open work folder ↗</button>
      </div>
    </article>`
    )
    .join('');

  const stageTitle = document.getElementById('experience-stage-title');
  const stageBody = document.getElementById('experience-stage-body');

  function focusEntry(entry, scrollDrawer) {
    rail.querySelectorAll('.exp-item').forEach((el) => el.setAttribute('aria-expanded', el.dataset.exp === entry.id));
    if (stageTitle) stageTitle.textContent = entry.name;
    if (stageBody) stageBody.textContent = entry.summary;
    if (hint) hint.textContent = `0${experienceEntries.findIndex((x) => x.id === entry.id) + 1} / ${experienceEntries.length} · Accordion expands in place; folder opens archive view`;
    if (scrollDrawer) {
      const open = rail.querySelector(`[data-exp="${entry.id}"]`);
      open?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  rail.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-exp-open]');
    if (openBtn) {
      const entry = experienceEntries.find((x) => x.id === openBtn.dataset.expOpen);
      if (entry) openExperiencePortfolio(entry);
      return;
    }
    const trig = e.target.closest('.exp-trigger');
    if (trig) {
      const item = trig.closest('.exp-item');
      const entry = experienceEntries.find((x) => x.id === item.dataset.exp);
      const wasOpen = item.getAttribute('aria-expanded') === 'true';
      rail.querySelectorAll('.exp-item').forEach((el) => el.setAttribute('aria-expanded', 'false'));
      if (!wasOpen && entry) {
        item.setAttribute('aria-expanded', 'true');
        focusEntry(entry, false);
      }
      return;
    }
  });

  focusEntry(experienceEntries[0], false);
}

document.addEventListener('DOMContentLoaded', () => {
  renderActivities();
  renderExperience();
});