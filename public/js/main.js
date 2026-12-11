(function initPortfolioApp() {
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid || !window.PORTFOLIO_DATA) return;

    grid.innerHTML = '';
    window.PORTFOLIO_DATA.skills.forEach((group) => {
      const card = createEl('article', 'card reveal');
      const head = createEl('div', 'skill-card-head');
      head.appendChild(createEl('h3', 'skill-card-title', group.category));
      head.appendChild(createEl('span', 'badge', group.badge));
      card.appendChild(head);

      const chips = createEl('div', 'skill-chip-group');
      group.items.forEach((skill) => {
        chips.appendChild(createEl('span', 'skill-chip', skill));
      });
      card.appendChild(chips);
      grid.appendChild(card);
    });
  }

  function renderExperiences() {
    const list = document.getElementById('experience-list');
    if (!list || !window.PORTFOLIO_DATA) return;

    list.innerHTML = '';
    window.PORTFOLIO_DATA.experiences.forEach((exp) => {
      const card = createEl('article', 'card timeline-card reveal');
      const meta = createEl('div', 'timeline-meta');
      meta.appendChild(createEl('span', 'badge', exp.duration));
      meta.appendChild(createEl('span', 'badge', exp.location));
      card.appendChild(meta);

      card.appendChild(createEl('h3', '', exp.role));
      card.appendChild(createEl('p', 'timeline-org', exp.organization));

      const ul = createEl('ul', 'bullet-list');
      exp.responsibilities.forEach((item) => ul.appendChild(createEl('li', '', item)));
      if (exp.achievement) {
        ul.appendChild(createEl('li', '', exp.achievement));
      }
      card.appendChild(ul);

      const tags = createEl('div', 'tag-list');
      exp.technologies.forEach((tech) => tags.appendChild(createEl('span', 'tag', tech)));
      card.appendChild(tags);

      list.appendChild(card);
    });
  }

  function renderCertifications() {
    const grid = document.getElementById('certifications-grid');
    if (!grid || !window.PORTFOLIO_DATA) return;

    grid.innerHTML = '';
    window.PORTFOLIO_DATA.certifications.forEach((cert) => {
      const card = createEl('article', 'card reveal');
      const meta = createEl('div', 'timeline-meta');
      meta.appendChild(createEl('span', 'badge', cert.date));
      card.appendChild(meta);

      card.appendChild(createEl('h3', 'project-title', cert.title));
      const org = createEl('p', 'timeline-org', cert.issuer);
      org.style.marginTop = '0.35rem';
      card.appendChild(org);

      if (cert.notes) {
        const notes = createEl('p', 'section-subtitle', cert.notes);
        notes.style.fontSize = '0.92rem';
        notes.style.marginBottom = cert.verifyUrl ? '1rem' : '0';
        card.appendChild(notes);
      }

      if (cert.verifyUrl) {
        const link = createEl('a', 'btn btn-secondary btn-sm', 'Verify Certificate');
        link.href = cert.verifyUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        card.appendChild(link);
      }

      grid.appendChild(card);
    });
  }

  function renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    const section = document.getElementById('achievements');
    if (!grid || !window.PORTFOLIO_DATA) return;

    const items = window.PORTFOLIO_DATA.achievements || [];
    if (items.length === 0) {
      if (section) section.hidden = true;
      return;
    }

    grid.innerHTML = '';
    items.forEach((item) => {
      const card = createEl('article', 'card reveal');
      const meta = createEl('div', 'timeline-meta');
      meta.appendChild(createEl('span', 'badge', item.type));
      meta.appendChild(createEl('span', 'badge', item.date));
      card.appendChild(meta);

      card.appendChild(createEl('h3', 'project-title', item.title));
      const desc = createEl('p', 'section-subtitle', item.description);
      desc.style.fontSize = '0.93rem';
      desc.style.marginTop = '0.5rem';
      card.appendChild(desc);

      grid.appendChild(card);
    });
  }

  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid || !window.PORTFOLIO_DATA) return;

    grid.innerHTML = '';
    window.PORTFOLIO_DATA.services.forEach((service, index) => {
      const card = createEl('article', 'card reveal');
      const iconBox = createEl('div', 'service-icon mono', String(index + 1).padStart(2, '0'));
      card.appendChild(iconBox);
      card.appendChild(createEl('h3', 'project-title', service.title));
      const desc = createEl('p', 'section-subtitle', service.description);
      desc.style.fontSize = '0.92rem';
      desc.style.marginTop = '0.45rem';
      card.appendChild(desc);
      grid.appendChild(card);
    });
  }

  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initResumePrint() {
    const printBtn = document.getElementById('print-resume-btn');
    if (!printBtn) return;
    printBtn.addEventListener('click', () => window.print());
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initMobileNav();
    initResumePrint();

    if (document.getElementById('project-detail-root')) {
      window.PortfolioProjects.renderDedicatedProjectPage();
      return;
    }

    renderSkills();
    renderExperiences();
    renderCertifications();
    renderAchievements();
    renderServices();

    if (window.PortfolioProjects) {
      window.PortfolioProjects.initProjectFilters();
      window.PortfolioProjects.initModalListeners();
    }

    if (window.PortfolioAnimations) {
      window.PortfolioAnimations.hidePreloader();
      window.PortfolioAnimations.initTypingEffect(window.PORTFOLIO_DATA.typingTitles);
      window.PortfolioAnimations.observeReveals();
      window.PortfolioAnimations.initScrollEffects();
    }
  });
})();
