'use strict';

const $ = (query) => document.querySelector(query);
const root = document.documentElement;
const icon = (name, cls = '') => `<svg aria-hidden="true" class="icon ${cls}"><use href="assets/icons/ui.svg?v=3#${name}"/></svg>`;
const external = 'target="_blank" rel="noopener noreferrer"';

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
}

const skillGroups = [
  ['panels-top-left', 'Odoo development', 'Odoo ORM, OWL, QWeb PDF, XML, Wizards, Controllers, Access rules'],
  ['network', 'Automation & integration', 'REST APIs, n8n, Webhooks, Telegram bots, JSON-RPC'],
  ['code-xml', 'Programming', 'Python, SQL, Java, R, OOP, Data structures'],
  ['database', 'Databases', 'PostgreSQL, MySQL, Database design, Reporting views'],
  ['brain-circuit', 'Data science & AI', 'Machine learning, Power BI, Excel, Matplotlib, Seaborn, Statistics'],
  ['terminal', 'Development tools', 'Git, GitHub, Docker, Linux, WSL, Postman, Jupyter']
];

const experience = [
  [
    'Freelance Odoo & Data Developer',
    'Mostaql & Khamsat', '2025 – Present',
    'I build custom Odoo modules around client workflows and connect them to external tools through APIs.'
  ],
  [
    'Data Science Trainee',
    'Digital Egypt Pioneers Initiative (DEPI)', 'Jun – Dec 2025',
    'I analyzed datasets with Python and SQL, trained scikit-learn models and tracked over 50 experiments using MLflow and Hugging Face.'
  ],
  [
    'Data Analytics Trainee',
    'National Telecommunication Institute (NTI)', 'Summer 2025',
    'I worked on five data projects using SQL, Python, Excel and Power BI, from preparing source data to designing interactive reports.'
  ],
  [
    'IT Trainee',
    'Ezz Dekheila Steel Company', 'Summer 2025',
    'I supported plant staff with hardware, software and network issues in an industrial environment.'
  ]
];

const certifications = [
  ['Python for Data Science', 'IBM / Coursera', 'https://www.linkedin.com/posts/ahmed-sameh-906278313_coursera-certificate-activity-7271969931863158784-QQsY'],
  ['Advanced Data Analysis', 'NTI'],
  ['Data Scientist', 'DEPI'],
  ['Machine Learning L1', 'Future Skills Academy']
];

function renderProfile() {
  $('#skills-list').innerHTML = skillGroups.map(([symbol, title, skills]) =>
    `<article><h3>${icon(symbol)}${title}</h3>
      <div class="tags">${skills.split(', ').map(skill => `<span dir="ltr">${skill}</span>`).join('')}</div>
    </article>`).join('');
  $('#jobs').innerHTML = experience.map(([role, organization, dates, detail]) =>
    `<article><div><h3>${role}</h3><span>${dates}</span></div>
      <strong>${organization}</strong><p>${detail}</p></article>`).join('');
  $('#credentials').innerHTML = certifications.map(([name, issuer, link]) => {
    const label = `${icon('award')}<span dir="ltr"><strong>${name}</strong><small>${issuer}</small></span>`;
    return link ? `<a href="${link}" ${external}>${label}${icon('arrow-up-right','diagonal')}</a>` : `<div>${label}</div>`;
  }).join('');
}

const grid = $('#project-grid');
const modal = $('#project-dialog');
const viewer = $('#viewer');
const galleryImage = $('.image-view img');
let category = 'featured';
let currentProject;
let imageIndex = 0;

function projectCover(project) {
  const file = project.cover || project.gallery[0][0];
  const index = project.gallery.findIndex(image => image[0] === file);
  const link = '#tour/' + project.id + (index ? '/' + (index + 1) : '');
  return `<a href="${link}" class="cover" style="--tint-color:${project.tint}" aria-haspopup="dialog"
      aria-label="Enlarge preview · ${project.title} · ${project.gallery[index][1]}">
    <img loading="lazy" decoding="async" src="assets/covers/${file}.webp" alt="">
    <span>${icon('zoom-in')}</span>
  </a>`;
}

function galleryButton(project) {
  const count = project.gallery?.length;
  if (!count) return '';
  const label = count === 1 ? 'View screenshot' : `View ${count} screenshots`;
  return `<button class="gallery-link" data-gallery="${project.id}" aria-haspopup="dialog"
      title="${label}" aria-label="${label} · ${project.title}">${icon('images')}${count}</button>`;
}

function renderProjects() {
  const list = projects.filter(p => category === 'all' || (category === 'featured' ? p.featured : p.group === category));
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.filter === category);
  });
  grid.innerHTML = list.map(p => `
    <article class="card group-${p.group}">
      ${projectCover(p)}
      <div class="card-body">
        <h3><button data-id="${p.id}" aria-haspopup="dialog"><bdi>${p.title}</bdi>${icon('arrow-up-right','diagonal')}</button></h3>
        <p>${p.summary}</p>
        <div class="card-meta">
          <div class="tags">${p.tags.slice(0,3).map(tag => `<span>${tag}</span>`).join('')}</div>
          ${galleryButton(p)}
        </div>
        ${p.group === 'odoo' && p.featured ? `<div class="product-links">${productLinks(p)}</div>` : ''}
      </div>
    </article>`).join('');
  $('#more').innerHTML = category === 'all'
    ? 'Show featured projects' + icon('minus')
    : 'View all projects' + ` (${projects.length})` + icon('plus');
  $('#result').textContent = `${list.length} projects shown`;
}

$('.filters').addEventListener('click', event => {
  const filter = event.target.closest('[data-filter]');
  if (filter) {
    category = filter.dataset.filter;
    history.replaceState(null, '', category === 'data' ? '#data' : '#projects');
    renderProjects();
  }
});
$('#more').addEventListener('click', () => {
  category = category === 'all' ? 'featured' : 'all';
  history.replaceState(null, '', '#projects');
  renderProjects();
  const firstNew = category === 'all' ? projects.findIndex(p => !p.featured) : 0;
  const next = grid.querySelectorAll('[data-id]')[firstNew];
  next.focus({preventScroll:true});
  if (category === 'featured') $('#projects').scrollIntoView();
  else next.closest('article').scrollIntoView({block:'nearest'});
});

function productLinks(p, inDialog = false) {
  if (!p.featured || p.group !== 'odoo') return '';
  const store = p.store
    ? `<a class="button primary" href="${p.store}" ${external}>${icon('store')}${p.storeLabel}${icon('arrow-up-right')}</a>`
    : '';
  const tour = p.video
    ? `<a class="button outline" href="${p.video}" ${external} aria-label="Watch tour · ${p.title}">${icon('play')}Watch tour</a>`
    : `<a class="button outline" href="#tour/${p.id}" aria-haspopup="dialog">${icon('images')}Dashboard tour</a>`;
  const github = !inDialog && !p.store
    ? `<a class="button primary" href="${p.url}" ${external}>${icon('github')}GitHub${icon('arrow-up-right')}</a>`
    : '';
  return store + github + tour;
}

function renderGallery(start = 0) {
  const {gallery, sections} = currentProject;
  const end = Object.values(sections || {}).find(index => index > start) ?? gallery.length;
  modal.querySelectorAll('[data-section]').forEach(button => {
    button.setAttribute('aria-pressed', Number(button.dataset.section) === start);
  });
  $('.gallery').innerHTML = gallery.slice(start, end).map(([file, caption], i) =>
    `<button class="thumb" data-index="${start + i}" aria-label="Enlarge · ${caption}">
      <img loading="lazy" alt="" src="assets/projects/${file}.png">
      <span>${caption}${icon('zoom-in')}</span></button>`).join('');
}

function showProject(p) {
  currentProject = p;
  const email = p.url?.startsWith('mailto:');
  const cta = p.label || 'View on GitHub';
  $('#project-title').textContent = p.title;
  const chapters = p.sections ? `<div class="chapters" role="group" aria-label="Screenshot categories">
    ${Object.entries(p.sections).map(([name, start]) =>
      `<button data-section="${start}">${name}</button>`).join('')}
    </div>` : '';
  $('.dialog-body').innerHTML = `
    ${p.status ? `<strong class="status">${p.status}</strong>` : ''}
    <p>${p.summary}</p>
    ${p.detail ? `<p>${p.detail}</p>` : ''}
    <div class="tags">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    <div class="actions">
      ${productLinks(p, true)}
      ${p.url ? `<a class="button ${p.store ? 'outline' : 'primary'}" href="${p.url}" ${email ? '' : external}>${icon(email ? 'mail':'github')}${cta}</a>` : ''}
      ${p.demo ? `<a class="button outline" href="${p.demo}" ${external}>Open app${icon('arrow-up-right','diagonal')}</a>` : ''}
      ${!p.url && !p.gallery ? `<a class="button primary" href="mailto:Ahmedsameh90908@gmail.com?subject=${encodeURIComponent(p.title)}">${icon('mail')}Ask about this project</a>` : ''}
    </div>
    ${chapters}
    ${p.gallery ? '<div class="gallery"></div>' : ''}`;
  if (p.gallery) renderGallery();
  modal.showModal();
  modal.scrollTop = 0;
}

function openTour(p, index) {
  currentProject = p;
  const select = $('#jump');
  select.hidden = !p.sections;
  select.innerHTML = Object.entries(p.sections || {}).map(([name, start]) =>
    `<option value="${start}">${name}</option>`).join('');
  viewer.showModal();
  showImage(index);
}

function startTour(event, p, index = 0) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState({fromPortfolio:true}, '', '#tour/' + p.id);
  openTour(p, index);
}

grid.addEventListener('click', event => {
  const gallery = event.target.closest('[data-gallery], a[href^="#tour/"]');
  if (gallery) {
    const id = gallery.dataset.gallery || gallery.hash.split('/')[1];
    const slide = gallery.hash?.split('/')[2];
    startTour(event, projects.find(p => p.id === id), slide ? Number(slide) - 1 : 0);
    return;
  }
  const card = event.target.closest('[data-id]');
  if (!card) return;
  history.pushState({fromGrid:true}, '', '#project/' + card.dataset.id);
  showProject(projects.find(p => p.id === card.dataset.id));
});

// A shared screenshot URL also works when opened directly on GitHub Pages.
function followProjectLink() {
  const [, id, slide] = location.hash.split('/');
  const tour = location.hash.startsWith('#tour/') && projects.find(p => p.id === id && p.gallery);
  if (tour) {
    if (modal.open && currentProject !== tour) modal.close();
    const index = Number(slide) - 1;
    openTour(tour, tour.gallery[index] ? index : 0);
    return;
  }
  const project = projects.find(p => location.hash === '#project/' + p.id);
  if (viewer.open) viewer.close();
  if (location.hash === '#data' || (project?.group === 'data' && !history.state?.fromGrid)) {
    if (category !== 'data') {
      category = 'data';
      renderProjects();
    }
    if (location.hash === '#data' && !modal.open) $('#projects').scrollIntoView({behavior:'instant'});
  }
  if (project) {
    if (!modal.open || project !== currentProject) showProject(project);
  } else if (modal.open) {
    modal.close();
  }
}
window.addEventListener('hashchange', followProjectLink);
modal.addEventListener('close', () => {
  if (modal.open || location.hash !== '#project/' + currentProject.id) return;
  if (history.state?.fromGrid) {
    history.back();
  } else {
    history.replaceState(null, '', currentProject.group === 'data' ? '#data' : '#projects');
    $('#projects').scrollIntoView({ behavior:'instant' });
  }
});
viewer.addEventListener('close', () => {
  if (viewer.open || !location.hash.startsWith('#tour/')) return;
  if (history.state?.fromPortfolio) {
    history.back();
  } else {
    history.replaceState(null, '', '#project/' + currentProject.id);
    followProjectLink();
  }
});

function showImage(index) {
  const {gallery, sections, id} = currentProject;
  imageIndex = (index + gallery.length) % gallery.length;
  const [name, caption, description] = gallery[imageIndex];
  const hash = '#tour/' + id + (imageIndex ? '/' + (imageIndex + 1) : '');
  history.replaceState(history.state, '', hash);
  if (sections) $('#jump').value = Object.values(sections).findLast(start => start <= imageIndex);
  galleryImage.classList.remove('zoom');
  galleryImage.src = `assets/projects/${name}.png`;
  galleryImage.alt = caption;
  $('#caption').textContent = `${caption}  (${imageIndex + 1} / ${gallery.length})`;
  $('#description').textContent = description || '';
  $('#zoom').innerHTML = icon('zoom-in');
  $('#zoom').setAttribute('aria-pressed', 'false');
  viewer.querySelectorAll('[data-step]').forEach(button => button.hidden = gallery.length === 1);
  $('.image-view').scrollTo(0,0);
}

$('#jump').onchange = event => showImage(Number(event.target.value));
modal.addEventListener('click', event => {
  const section = event.target.closest('[data-section]');
  if (section) renderGallery(Number(section.dataset.section));
  const thumb = event.target.closest('[data-index]');
  if (thumb || event.target.closest('a[href^="#tour/"]')) {
    startTour(event, currentProject, Number(thumb?.dataset.index || 0));
  }
});
viewer.addEventListener('click', event => {
  const step = event.target.closest('[data-step]')?.dataset.step;
  if (step) {
    showImage(imageIndex + Number(step));
  }
  if (event.target === galleryImage || event.target.closest('#zoom')) {
    const zoomed = galleryImage.classList.toggle('zoom');
    $('#zoom').innerHTML = icon(zoomed ? 'zoom-out':'zoom-in');
    $('#zoom').setAttribute('aria-pressed', zoomed);
  }
});
let swipe;
const imageView = $('.image-view');
imageView.addEventListener('touchstart', event => {
  swipe = event.touches.length === 1 ? event.touches[0] : null;
}, { passive:true });
imageView.addEventListener('touchend', event => {
  if (!swipe || galleryImage.classList.contains('zoom')) return;
  const dx = event.changedTouches[0].clientX - swipe.clientX;
  const dy = event.changedTouches[0].clientY - swipe.clientY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) showImage(dx < 0 ? imageIndex + 1 : imageIndex - 1);
}, { passive:true });
viewer.addEventListener('keydown', event => {
  const step = {ArrowLeft:-1, ArrowRight:1}[event.key];
  if (!step || event.target === $('#jump')) return;
  event.preventDefault();
  showImage(imageIndex + step);
});
const cvDialog = $('#cv-dialog');
$('#choose-cv').hidden = false;
$('#choose-cv').onclick = () => cvDialog.showModal();
for (const dialog of [viewer,modal,cvDialog]) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const {left,right,top,bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
}

const menu = $('#menu');
const nav = $('#navigation');
const mobile = matchMedia('(max-width: 950px)');
function toggleMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.innerHTML = icon(open ? 'x':'menu');
}
menu.onclick = () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus({preventScroll:true});
};
mobile.addEventListener('change', () => toggleMenu(false));
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !event.composedPath().includes(menu)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && !event.target.closest('header')) toggleMenu(false);
});

const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => $(a.hash));
function markCurrentSection() {
  const active = sections.findLastIndex(section => section.getBoundingClientRect().top < 140);
  links.forEach((link,i) => {
    if (i === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',markCurrentSection,{passive:true});
function updateTheme() {
  const dark = root.dataset.theme === 'dark';
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('#theme').setAttribute('aria-label',dark ? 'Light mode' : 'Dark mode');
  $('meta[name="theme-color"]').content = dark ? '#14141d' : '#ffffff';
}
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  remember('theme',root.dataset.theme);
  updateTheme();
};

const copy = $('#copy');
let timeout;
copy.onclick = async () => {
  clearTimeout(timeout);
  try {
    await navigator.clipboard.writeText('Ahmedsameh90908@gmail.com');
    copy.innerHTML = icon('check');
    $('#copy-status').textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('.contact-links bdi'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('#copy-status').textContent = 'Email selected';
  }
  timeout = setTimeout(() => {copy.innerHTML = icon('copy'); $('#copy-status').textContent = '';}, 2400);
};

$('#year').textContent = new Date().getFullYear();
updateTheme();
renderProjects();
renderProfile();
markCurrentSection();
followProjectLink();
