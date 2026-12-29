'use strict';

const $ = (query) => document.querySelector(query);
const root = document.documentElement;
const arabic = () => root.lang === 'ar';
const t = (en, ar) => arabic() ? ar : en;
const localize = pair => t(...pair);
const icon = (name, cls = '') => `<svg aria-hidden="true" class="icon ${cls}"><use href="assets/icons/ui.svg?v=2#${name}"/></svg>`;
const external = 'target="_blank" rel="noopener noreferrer"';

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
}

const skillGroups = [
  ['panels-top-left', ['Odoo development', 'تطوير أودو'], 'Odoo ORM, OWL, QWeb PDF, XML, Wizards, Controllers, Access rules'],
  ['network', ['Automation & integration', 'الأتمتة والتكامل'], 'REST APIs, n8n, Webhooks, Telegram bots, JSON-RPC'],
  ['code-xml', ['Programming', 'البرمجة'], 'Python, SQL, Java, R, OOP, Data structures'],
  ['database', ['Databases', 'قواعد البيانات'], 'PostgreSQL, MySQL, Database design, Reporting views'],
  ['brain-circuit', ['Data science & AI', 'علم البيانات والذكاء الاصطناعي'], 'Machine learning, Power BI, Excel, Matplotlib, Seaborn, Statistics'],
  ['terminal', ['Development tools', 'أدوات التطوير'], 'Git, GitHub, Docker, Linux, WSL, Postman, Jupyter']
];

const experience = [
  [
    ['Freelance Odoo & Data Developer', 'مطوّر أودو ومحلل بيانات مستقل'],
    ['Mostaql & Khamsat', 'مستقل وخمسات'], ['2025 – Present', 'من ٢٠٢٥ حتى الآن'],
    ['I build custom Odoo modules around client workflows and connect them to external tools through APIs.',
      'أطوّر إضافات أودو تناسب إجراءات عمل العملاء وأربطها بأدواتهم الخارجية عبر واجهات برمجية.']
  ],
  [
    ['Data Science Trainee', 'متدرب علم بيانات'],
    ['Digital Egypt Pioneers Initiative (DEPI)', 'مبادرة رواد مصر الرقمية (DEPI)'], ['Jun – Dec 2025', 'يونيو – ديسمبر ٢٠٢٥'],
    ['I analyzed datasets with Python and SQL, trained scikit-learn models and tracked over 50 experiments using MLflow and Hugging Face.',
      'حلّلت البيانات باستخدام Python وSQL، ودرّبت نماذج scikit-learn وتابعت أكثر من ٥٠ تجربة باستخدام MLflow وHugging Face.']
  ],
  [
    ['Data Analytics Trainee', 'متدرب تحليل بيانات'],
    ['National Telecommunication Institute (NTI)', 'المعهد القومي للاتصالات (NTI)'], ['Summer 2025', 'صيف ٢٠٢٥'],
    ['I worked on five data projects using SQL, Python, Excel and Power BI, from preparing source data to designing interactive reports.',
      'عملت على خمسة مشاريع باستخدام SQL وPython وExcel وPower BI، من تجهيز البيانات إلى تصميم التقارير التفاعلية.']
  ],
  [
    ['IT Trainee', 'متدرب تكنولوجيا المعلومات'],
    ['Ezz Dekheila Steel Company', 'شركة عز الدخيلة للصلب'], ['Summer 2025', 'صيف ٢٠٢٥'],
    ['I supported plant staff with hardware, software and network issues in an industrial environment.',
      'ساعدت فريق المصنع في حل مشكلات الأجهزة والبرامج والشبكات داخل بيئة صناعية.']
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
    `<article><h3>${icon(symbol)}${localize(title)}</h3>
      <div class="tags">${skills.split(', ').map(skill => `<span dir="ltr">${skill}</span>`).join('')}</div>
    </article>`).join('');
  $('#jobs').innerHTML = experience.map(([role, organization, dates, detail]) =>
    `<article><div><h3>${localize(role)}</h3><span>${localize(dates)}</span></div>
      <strong>${localize(organization)}</strong><p>${localize(detail)}</p></article>`).join('');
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

function cover(project) {
  if (project.featured && project.group === 'odoo') return `<img src="assets/covers/${project.id}.svg" width="720" height="412" alt="">`;
  if (project.gallery) return `<img loading="lazy" src="assets/projects/${project.gallery[0][0]}.png" alt="">`;
  return icon(project.icon);
}

function galleryButton(project) {
  const count = project.gallery?.length;
  if (!count) return '';
  const label = t(`View photos (${count})`, `عرض الصور (${count})`);
  return `<button class="gallery-link" data-gallery="${project.id}" aria-haspopup="dialog"
      aria-label="${label} · ${project.title}">${icon('images')}${label}</button>`;
}

function renderProjects() {
  const list = projects.filter(p => category === 'all' || (category === 'featured' ? p.featured : p.group === category));
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.filter === category);
  });
  grid.innerHTML = list.map(p => `
    <article class="card group-${p.group}">
      <div class="cover ${p.color}">${cover(p)}${p.group === 'data' ? '' : galleryButton(p)}</div>
      <div class="card-body">
        <h3><button data-id="${p.id}" aria-haspopup="dialog"><bdi>${p.title}</bdi>${icon('arrow-up-right','diagonal')}</button></h3>
        <p>${localize(p.summary)}</p>
        <div class="tags">${p.tags.slice(0,3).map(tag => `<span dir="ltr">${tag}</span>`).join('')}</div>
        ${p.group === 'data' ? galleryButton(p) : ''}
      </div>
    </article>`).join('');
  $('#more').innerHTML = category === 'all'
    ? t('Show featured projects','عرض المشاريع الأبرز') + icon('minus')
    : t('View all projects','عرض كل المشاريع') + ` (${projects.length})` + icon('plus');
  $('#result').textContent = t(`${list.length} projects shown`,`عدد المشاريع المعروضة ${list.length}`);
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

function showProject(p) {
  currentProject = p;
  const email = p.url?.startsWith('mailto:');
  const cta = p.label ? localize(p.label) : t('View on GitHub','عرض على GitHub');
  $('#project-title').textContent = p.title;
  const gallery = (p.gallery || []).map(([file, en, ar], i) =>
    `<button class="thumb" data-index="${i}" aria-label="${t('Enlarge','تكبير')} · ${t(en,ar)}">
      <img alt="" src="assets/projects/${file}.png">
      <span>${t(en,ar)}${icon('zoom-in')}</span></button>`).join('');
  $('.dialog-body').innerHTML = `
    ${p.status ? `<strong class="status">${localize(p.status)}</strong>` : ''}
    <p>${localize(p.summary)}</p>
    ${p.detail ? `<p>${localize(p.detail)}</p>` : ''}
    <div class="tags">${p.tags.map(tag => `<span dir="ltr">${tag}</span>`).join('')}</div>
    <div class="actions">
      ${p.url ? `<a class="button primary" href="${p.url}" ${email ? '' : external}>${icon(email ? 'mail':'github')}${cta}</a>` : ''}
      ${p.demo ? `<a class="button outline" href="${p.demo}" ${external}>${t('Open app','فتح التطبيق')}${icon('arrow-up-right','diagonal')}</a>` : ''}
      ${!p.url && !gallery ? `<a class="button primary" href="mailto:Ahmedsameh90908@gmail.com?subject=${encodeURIComponent(p.title)}">${icon('mail')}${t('Ask about this project','استفسر عن المشروع')}</a>` : ''}
    </div>
    ${gallery ? `<div class="gallery">${gallery}</div>` : ''}`;
  modal.showModal();
  modal.scrollTop = 0;
}

grid.addEventListener('click', event => {
  const gallery = event.target.closest('[data-gallery]');
  if (gallery) {
    currentProject = projects.find(p => p.id === gallery.dataset.gallery);
    viewer.showModal();
    showImage(0);
    return;
  }
  const card = event.target.closest('[data-id]');
  if (!card) return;
  history.pushState({fromGrid:true}, '', '#project/' + card.dataset.id);
  showProject(projects.find(p => p.id === card.dataset.id));
});

// Shared project links and the browser Back button work on a static Pages site.
function followProjectLink() {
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

function showImage(index) {
  const images = currentProject.gallery;
  imageIndex = (index + images.length) % images.length;
  const [name, en, ar] = images[imageIndex];
  galleryImage.classList.remove('zoom');
  galleryImage.src = `assets/projects/${name}.png`;
  galleryImage.alt = t(en,ar);
  $('#caption').textContent = t(en,ar) + `  (\u2066${imageIndex + 1} / ${images.length}\u2069)`;
  viewer.querySelector('.controls').innerHTML = `
    <button class="icon-button" data-step="-1" aria-label="${t('Previous image','الصورة السابقة')}" ${images.length === 1 ? 'hidden' : ''}>${icon('chevron-left')}</button>
    <button class="icon-button" id="zoom" aria-label="${t('Toggle zoom','تغيير التكبير')}" aria-pressed="false">${icon('zoom-in')}</button>
    <button class="icon-button" data-step="1" aria-label="${t('Next image','الصورة التالية')}" ${images.length === 1 ? 'hidden' : ''}>${icon('chevron-right')}</button>`;
  $('.image-view').scrollTo(0,0);
}

modal.addEventListener('click', event => {
  const thumb = event.target.closest('[data-index]');
  if (thumb) {
    viewer.showModal();
    showImage(Number(thumb.dataset.index));
  }
});
viewer.addEventListener('click', event => {
  const step = event.target.closest('[data-step]')?.dataset.step;
  if (step) {
    showImage(imageIndex + Number(step));
    viewer.querySelector(`[data-step="${step}"]`).focus();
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
  if (!step) return;
  event.preventDefault();
  showImage(imageIndex + step);
});
for (const dialog of [viewer,modal]) {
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
  $('#theme').setAttribute('aria-label',dark ? t('Light mode','المظهر الفاتح') : t('Dark mode','المظهر الداكن'));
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
    $('#copy-status').textContent = t('Copied','تم النسخ');
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('.contact-links bdi'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('#copy-status').textContent = t('Email selected','تم تحديد البريد');
  }
  timeout = setTimeout(() => {copy.innerHTML = icon('copy'); $('#copy-status').textContent = '';}, 2400);
};

function render() {
  document.querySelectorAll('[data-ar]').forEach(element => {
    element.dataset.en ??= element.textContent;
    element.textContent = t(element.dataset.en,element.dataset.ar);
  });
  $('#language').lang = t('ar','en');
  menu.setAttribute('aria-label', t('Menu','القائمة'));
  nav.setAttribute('aria-label', t('Main navigation','التنقل الرئيسي'));
  $('.filters').setAttribute('aria-label',t('Filter projects','تصفية المشاريع'));
  copy.setAttribute('aria-label',t('Copy email','نسخ البريد الإلكتروني'));
  document.querySelectorAll('.close').forEach(button => button.setAttribute('aria-label',t('Close','إغلاق')));
  updateTheme();
  renderProjects();
  renderProfile();
  markCurrentSection();
}
$('#language').onclick = () => {
  root.lang = t('ar','en');
  root.dir = t('ltr','rtl');
  remember('language',root.lang);
  render();
};
$('#year').textContent = new Date().getFullYear();
render();
followProjectLink();
