import { PROJECTS, PROJECT_ORDER } from './projects-data.js';

const params = new URLSearchParams(window.location.search);
const requestedId = params.get('id') || 'rawi';
const project = PROJECTS[requestedId] || PROJECTS.rawi;

document.title = `${project.title} | Projects — Ikzaaz Bakhtar Abdurrahman`;

const arrowIcon = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>`;

// Hero
const heroEl = document.getElementById('pd-hero');
const iconHtml = project.icon
  ? `<img class="pd-icon" src="${project.icon}" alt="${project.title} icon" width="76" height="76">`
  : `<span class="pd-icon pd-icon--letter" style="background:${project.accentBg};color:${project.accentInk}" aria-hidden="true">${project.letter || project.title[0]}</span>`;

const linksHtml = project.links
  .map(
    (link) =>
      `<a class="pd-btn ${link.primary ? 'pd-btn--primary' : 'pd-btn--secondary'}" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} ${arrowIcon}</a>`
  )
  .join('');

heroEl.innerHTML = `
  ${iconHtml}
  <div class="pd-hero-copy">
    <h1>${project.title}</h1>
    <p class="pd-subtitle">${project.subtitle}</p>
    <p class="pd-meta">${project.metaLine}</p>
    <div class="pd-actions">${linksHtml}</div>
  </div>
`;

// Metrics strip
const metricsEl = document.getElementById('pd-metrics');
metricsEl.innerHTML = project.metrics
  .map(
    (m) => `
    <div class="pd-metric">
      <span class="pd-metric-label">${m.label}</span>
      <strong class="pd-metric-value">${m.value}</strong>
      <span class="pd-metric-sub">${m.sub}</span>
    </div>`
  )
  .join('');

// Preview 3-card row (Sam Dickie style: main screen, palette, multi-screen collage)
const previewEl = document.getElementById('pd-preview');
const collageScreens = project.preview.collageScreens || [
  project.preview.secondaryScreen || project.preview.screen,
  project.preview.screen
];
const collageHtml = collageScreens
  .map((src, idx) => `<img class="pd-collage-img pd-collage-img--${idx}" src="${src}" alt="${project.title} screen ${idx + 1}" loading="lazy">`)
  .join('');

previewEl.innerHTML = `
  <div class="pd-preview-card pd-preview-card--media" style="background:${project.accentBg}">
    <img src="${project.preview.screen}" alt="${project.preview.screenAlt}">
  </div>
  <div class="pd-preview-card pd-preview-card--palette" style="background:${project.accentBg};color:${project.accentInk}">
    <span class="pd-preview-kicker">THE PALETTE</span>
    <div>
      <strong class="pd-palette-hex">${project.accentHex}</strong>
      <p class="pd-palette-note">${project.paletteNote}</p>
    </div>
  </div>
  <div class="pd-preview-card pd-preview-card--collage" style="background:${project.accentBg}">
    ${collageHtml}
  </div>
`;

// Case study sections
const caseStudyEl = document.getElementById('pd-case-study');
caseStudyEl.innerHTML = project.caseStudy
  .map(
    (sec) => `
    <div class="pd-case-block">
      <h3>${sec.heading}</h3>
      <p>${sec.body}</p>
    </div>`
  )
  .join('');

// History
const historyEl = document.getElementById('pd-history');
historyEl.innerHTML = project.history
  .map(
    (item) => `
    <div class="pd-history-item">
      <div>
        <strong>${item.title}</strong>
        <p>${item.desc}</p>
      </div>
      <span class="pd-history-date">${item.date}</span>
    </div>`
  )
  .join('');

// Notes from the maker
document.getElementById('pd-notes-count').textContent = `${project.notes.length} notes`;
document.getElementById('pd-notes').innerHTML = project.notes
  .map(
    (note) => `
    <article class="pd-note-card">
      <div class="pd-note-head">
        <strong>${note.title}</strong>
        <span>${note.author}</span>
      </div>
      <p>${note.body}</p>
    </article>`
  )
  .join('');

// Related projects (3 others)
const relatedIds = PROJECT_ORDER.filter((id) => id !== project.id).slice(0, 3);
document.getElementById('pd-related').innerHTML = relatedIds
  .map((id) => {
    const rel = PROJECTS[id];
    const relIcon = rel.icon
      ? `<img src="${rel.icon}" alt="" width="40" height="40" loading="lazy">`
      : `<span class="pd-rel-letter" style="background:${rel.accentBg};color:${rel.accentInk}" aria-hidden="true">${rel.letter || rel.title[0]}</span>`;
    return `
      <a class="pd-related-card" href="./project.html?id=${rel.id}">
        ${relIcon}
        <div class="pd-related-copy">
          <strong>${rel.title}</strong>
          <span>${rel.subtitle}</span>
        </div>
        <span class="pd-related-btn">VIEW</span>
      </a>`;
  })
  .join('');
