(() => {
  'use strict';
  const content = window.portfolioContent;
  const greeting = document.querySelector('.hero-copy .eyebrow');
  greeting.firstChild.textContent = `Halo, saya ${content.profile.name} `;
  if (content.profile.role) document.querySelector('.hero-role').textContent = content.profile.role;
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  function closeMenu(restoreFocus = true) {
    const focusWasInMenu = navigation.contains(document.activeElement);
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    if (restoreFocus && focusWasInMenu) menuButton.focus();
  }
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) navigation.querySelector('a').focus();
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', event => {
    if (event.matches) closeMenu(false);
  });

  const themeButton = document.querySelector('.theme-toggle');
  const motionButton = document.querySelector('.motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncMotionPreference() {
    motionButton.disabled = reducedMotion.matches;
    motionButton.setAttribute('aria-label', reducedMotion.matches
      ? 'Animasi dinonaktifkan sesuai pengaturan perangkat'
      : document.body.classList.contains('motion-paused') ? 'Lanjutkan animasi' : 'Jeda animasi');
  }
  reducedMotion.addEventListener('change', syncMotionPreference);
  syncMotionPreference();
  motionButton.addEventListener('click', () => {
    const paused = document.body.classList.toggle('motion-paused');
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.setAttribute('aria-label', paused ? 'Lanjutkan animasi' : 'Jeda animasi');
    motionButton.querySelector('span').textContent = paused ? '▷' : 'Ⅱ';
  });
  // Only animate visible sections; avoid scroll handlers and offscreen rendering work.
  if ('IntersectionObserver' in window) {
    const motionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting));
    });
    document.querySelectorAll('.hero-art, .ticker, .contact').forEach(element => motionObserver.observe(element));
  }
  function setTheme(theme) {
    document.body.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
    themeButton.setAttribute('aria-label', theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#282620' : '#f7f0e4';
  }
  try { if (localStorage.getItem('portfolio-theme') === 'dark') setTheme('dark'); } catch { /* Storage can be disabled. */ }
  themeButton.addEventListener('click', () => {
    const theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works without storage. */ }
  });

  const filters = document.querySelectorAll('.filter');
  const projects = document.querySelectorAll('.project');
  projects.forEach(card => {
    const button = card.querySelector('[data-project]');
    const project = content.projects[button.dataset.project];
    if (!project) return;
    card.dataset.category = project.category;
    card.querySelector('h3').textContent = project.title;
    card.querySelector('.project-info p').textContent = project.tagline;
    card.querySelector('.project-info > span').textContent = `${content.categories[project.category] || project.category} / ${project.year}`;
    button.setAttribute('aria-label', `Buka studi konsep ${project.title}, ${content.categories[project.category] || project.category}`);
  });
  filters.forEach(filter => filter.addEventListener('click', () => {
    filters.forEach(button => {
      const selected = button === filter;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    let visible = 0;
    projects.forEach(project => {
      project.hidden = filter.dataset.filter !== 'all' && project.dataset.category !== filter.dataset.filter;
      if (!project.hidden) visible++;
    });
    document.querySelector('#filter-status').textContent = `Menampilkan ${visible} karya.`;
  }));

  const projectDialog = document.querySelector('#project-dialog');
  const contactDialog = document.querySelector('#contact-dialog');
  let lastTrigger = null;
  function showDialog(dialog, trigger) {
    lastTrigger = trigger;
    dialog.showModal();
    document.body.classList.add('modal-open');
    dialog.scrollTop = 0;
  }
  [projectDialog, contactDialog].forEach(dialog => {
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      lastTrigger?.focus({ preventScroll: true });
    });
  });
  projectDialog.setAttribute('aria-labelledby', 'project-title');
  contactDialog.setAttribute('aria-labelledby', 'contact-dialog-title');
  contactDialog.querySelector('h2').id = 'contact-dialog-title';
  projectDialog.querySelector('.dialog-done').addEventListener('click', () => projectDialog.close());
  function addText(parent, tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    parent.append(element);
    return element;
  }
  function projectIdFromURL() {
    const id = location.hash.startsWith('#project/') ? location.hash.slice(9) : '';
    return Object.hasOwn(content.projects, id) ? id : null;
  }
  function renderProject(id) {
    const project = content.projects[id];
    if (!project) return;
    document.querySelector('#project-title').textContent = project.title;
    document.querySelector('#project-summary').textContent = project.summary;
    const facts = document.querySelector('#project-facts');
    facts.replaceChildren();
    [['BIDANG', content.categories[project.category] || project.category], ['TAHUN', project.year], ['STATUS', 'Eksplorasi konsep — bukan proyek klien']].forEach(([label, value]) => {
      const fact = document.createElement('div');
      addText(fact, 'span', label);
      addText(fact, 'p', value);
      facts.append(fact);
    });
    const body = document.querySelector('#case-content');
    body.replaceChildren();
    addText(body, 'h3', 'Pertanyaan awal');
    addText(body, 'p', project.challenge);
    addText(body, 'h3', 'Arah eksplorasi');
    addText(body, 'p', project.direction);
    addText(body, 'h3', 'Lingkup konsep');
    const list = document.createElement('ul');
    project.deliverables.forEach(item => addText(list, 'li', item));
    body.append(list);
    addText(body, 'p', project.note, 'case-note');
    if (!projectDialog.open) showDialog(projectDialog, document.querySelector(`[data-project="${id}"]`));
  }
  function syncProjectRoute() {
    const id = projectIdFromURL();
    if (id) renderProject(id);
    else if (projectDialog.open) projectDialog.close();
  }
  document.querySelectorAll('[data-project]').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState({ portfolioProject: true }, '', link.hash);
    syncProjectRoute();
  }));
  projectDialog.addEventListener('close', () => {
    if (!projectIdFromURL()) return;
    if (history.state?.portfolioProject) history.back();
    else {
      history.replaceState(null, '', '#work');
      document.querySelector('#work').scrollIntoView({ behavior: 'instant' });
    }
  });
  window.addEventListener('popstate', syncProjectRoute);
  window.addEventListener('hashchange', syncProjectRoute);
  syncProjectRoute();

  const contactOpen = document.querySelector('#contact-open');
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#contact-status');
  const hasEmail = typeof content.profile.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.profile.email);
  if (hasEmail) {
    contactOpen.firstChild.textContent = 'Sapa saya ';
    const contactAvailability = document.querySelector('#contact-availability');
    contactAvailability.replaceChildren();
    const emailLink = addText(contactAvailability, 'a', content.profile.email);
    emailLink.href = `mailto:${encodeURIComponent(content.profile.email).replace('%40', '@')}`;
    document.querySelector('#contact-help').textContent = 'Tulis ceritamu. Tombol di bawah akan membuka aplikasi email kamu; tidak mengirim otomatis.';
    document.querySelector('#contact-submit').firstChild.textContent = 'Buka aplikasi email ';
  }
  contactOpen.addEventListener('click', () => {
    status.textContent = '';
    showDialog(contactDialog, contactOpen);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    if (!String(data.get('name')).trim() || !String(data.get('message')).trim()) {
      status.textContent = 'Isi nama dan cerita kamu terlebih dahulu, bukan hanya spasi.';
      return;
    }
    if (!hasEmail) {
      status.textContent = 'Demo berhasil dicoba. Pesan tidak dikirim atau disimpan karena email pemilik belum diatur.';
      return;
    }
    const subject = encodeURIComponent(`Halo ${content.profile.name} — dari ${data.get('name')}`);
    const bodyText = `${data.get('message')}\n\nDari: ${data.get('name')}\nEmail: ${data.get('email')}`;
    const body = encodeURIComponent(bodyText.replace(/\r\n|\r|\n/g, '\r\n'));
    const recipient = encodeURIComponent(content.profile.email).replace('%40', '@');
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    status.textContent = 'Aplikasi email diminta terbuka. Periksa dan kirim pesannya dari sana; situs ini tidak mengirim otomatis.';
  });
  document.querySelector('.preview-note button').addEventListener('click', () => {
    document.querySelector('.preview-note').hidden = true;
  });
})();
