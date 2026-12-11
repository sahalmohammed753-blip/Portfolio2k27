window.PortfolioProjects = (function () {
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function buildTagList(items) {
    const wrap = createEl('div', 'tag-list');
    items.forEach((item) => {
      wrap.appendChild(createEl('span', 'tag', item));
    });
    return wrap;
  }

  function createProjectCard(project) {
    const card = createEl('article', 'card project-card reveal is-visible');

    const thumb = createEl('div', 'project-thumb');
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = `${project.title} preview`;
    img.loading = 'lazy';
    thumb.appendChild(img);
    card.appendChild(thumb);

    const body = createEl('div', 'project-body');
    const topMeta = createEl('div', 'timeline-meta');
    topMeta.appendChild(createEl('span', 'badge', project.categoryLabel));
    body.appendChild(topMeta);

    body.appendChild(createEl('h3', 'project-title', project.title));
    body.appendChild(createEl('p', 'project-desc', project.shortDescription));
    body.appendChild(buildTagList(project.technologies));

    const actions = createEl('div', 'project-actions');

    const detailLink = createEl('a', 'btn btn-primary btn-sm', 'Project Details');
    detailLink.href = `/projects/${encodeURIComponent(project.id)}`;
    actions.appendChild(detailLink);

    const quickBtn = createEl('button', 'btn btn-secondary btn-sm', 'Quick View');
    quickBtn.type = 'button';
    quickBtn.addEventListener('click', () => openProjectModal(project));
    actions.appendChild(quickBtn);

    if (project.githubUrl) {
      const githubLink = createEl('a', 'btn btn-ghost btn-sm', 'GitHub');
      githubLink.href = project.githubUrl;
      githubLink.target = '_blank';
      githubLink.rel = 'noopener noreferrer';
      actions.appendChild(githubLink);
    }

    if (project.liveUrl) {
      const demoLink = createEl('a', 'btn btn-ghost btn-sm', 'Live Demo');
      demoLink.href = project.liveUrl;
      if (project.liveUrl !== '/') {
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
      }
      actions.appendChild(demoLink);
    }

    body.appendChild(actions);
    card.appendChild(body);
    return card;
  }

  function renderProjectGrid(filterKey) {
    const grid = document.getElementById('projects-grid');
    if (!grid || !window.PORTFOLIO_DATA) return;

    const projects = window.PORTFOLIO_DATA.projects.filter(
      (item) => filterKey === 'all' || item.category === filterKey
    );

    grid.innerHTML = '';
    projects.forEach((project) => {
      grid.appendChild(createProjectCard(project));
    });
  }

  function initProjectFilters() {
    const filterBar = document.getElementById('project-filters');
    if (!filterBar) return;

    renderProjectGrid('all');

    filterBar.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (!btn) return;
      const filterKey = btn.getAttribute('data-filter') || 'all';

      filterBar.querySelectorAll('.filter-btn').forEach((item) => {
        item.classList.toggle('is-active', item === btn);
      });
      renderProjectGrid(filterKey);
    });
  }

  function buildProjectDetailContent(project) {
    const container = createEl('div', '');

    const imgWrap = createEl('div', 'project-thumb');
    imgWrap.style.borderRadius = '12px';
    imgWrap.style.marginBottom = '1.25rem';
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = `${project.title} screenshot`;
    imgWrap.appendChild(img);
    container.appendChild(imgWrap);

    const meta = createEl('div', 'timeline-meta');
    meta.appendChild(createEl('span', 'badge', project.categoryLabel));
    container.appendChild(meta);

    const title = createEl('h2', '', project.title);
    title.id = 'modal-project-title';
    title.style.marginBottom = '0.7rem';
    container.appendChild(title);

    const overview = createEl('p', 'section-subtitle', project.overview);
    overview.style.marginBottom = '1.2rem';
    container.appendChild(overview);

    const highlightsTitle = createEl('h3', '', 'Key Highlights');
    highlightsTitle.style.fontSize = '1.05rem';
    highlightsTitle.style.marginBottom = '0.6rem';
    container.appendChild(highlightsTitle);

    const ul = createEl('ul', 'bullet-list');
    project.highlights.forEach((point) => {
      ul.appendChild(createEl('li', '', point));
    });
    container.appendChild(ul);

    const techTitle = createEl('h3', '', 'Technology Stack');
    techTitle.style.fontSize = '1.05rem';
    techTitle.style.marginBottom = '0.6rem';
    container.appendChild(techTitle);
    container.appendChild(buildTagList(project.technologies));

    const actions = createEl('div', 'hero-cta-group');
    actions.style.marginTop = '1.5rem';
    actions.style.marginBottom = '0';

    if (project.githubUrl) {
      const ghBtn = createEl('a', 'btn btn-primary btn-sm', 'View GitHub Repo');
      ghBtn.href = project.githubUrl;
      ghBtn.target = '_blank';
      ghBtn.rel = 'noopener noreferrer';
      actions.appendChild(ghBtn);
    }

    if (project.liveUrl) {
      const demoBtn = createEl('a', 'btn btn-secondary btn-sm', 'Open Live Demo');
      demoBtn.href = project.liveUrl;
      if (project.liveUrl !== '/') {
        demoBtn.target = '_blank';
        demoBtn.rel = 'noopener noreferrer';
      }
      actions.appendChild(demoBtn);
    }

    const pageBtn = createEl('a', 'btn btn-ghost btn-sm', 'Dedicated Detail Page');
    pageBtn.href = `/projects/${encodeURIComponent(project.id)}`;
    actions.appendChild(pageBtn);

    container.appendChild(actions);
    return container;
  }

  function openProjectModal(project) {
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('modal-project-body');
    if (!modal || !body) return;

    body.innerHTML = '';
    body.appendChild(buildProjectDetailContent(project));
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initModalListeners() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    if (!modal) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeProjectModal);
    }

    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeProjectModal();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeProjectModal();
      }
    });
  }

  function renderDedicatedProjectPage() {
    const root = document.getElementById('project-detail-root');
    if (!root || !window.PORTFOLIO_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const slug = params.get('id') || (pathParts[0] === 'projects' ? pathParts[1] : '');

    const project = window.PORTFOLIO_DATA.projects.find((item) => item.id === slug);

    if (!project) {
      const wrap = createEl('section', 'error-page');
      const box = createEl('div', 'container');
      box.style.maxWidth = '580px';
      box.appendChild(createEl('h1', 'section-title', 'Project Not Found'));
      const msg = createEl('p', 'section-subtitle', 'The requested project detail view does not exist.');
      msg.style.marginBottom = '1.5rem';
      box.appendChild(msg);
      const back = createEl('a', 'btn btn-primary', 'Browse All Projects');
      back.href = '/#projects';
      box.appendChild(back);
      wrap.appendChild(box);
      root.appendChild(wrap);
      return;
    }

    document.title = `${project.title} | Mohammed Sahal K`;

    const hero = createEl('section', 'page-hero');
    const heroInner = createEl('div', 'container');
    const eyebrow = createEl('span', 'section-eyebrow', project.categoryLabel);
    heroInner.appendChild(eyebrow);
    heroInner.appendChild(createEl('h1', 'section-title', project.title));
    heroInner.appendChild(createEl('p', 'section-subtitle', project.shortDescription));
    hero.appendChild(heroInner);
    root.appendChild(hero);

    const section = createEl('section', 'section');
    const container = createEl('div', 'container project-detail-grid');

    const leftCol = createEl('div', 'card');
    const imgWrap = createEl('div', 'project-thumb');
    imgWrap.style.borderRadius = '12px';
    imgWrap.style.marginBottom = '1.25rem';
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = `${project.title} screenshot`;
    imgWrap.appendChild(img);
    leftCol.appendChild(imgWrap);

    leftCol.appendChild(createEl('h2', '', 'Project Overview'));
    const overviewP = createEl('p', 'section-subtitle', project.overview);
    overviewP.style.margin = '0.6rem 0 1.25rem';
    leftCol.appendChild(overviewP);

    leftCol.appendChild(createEl('h3', '', 'Key Features & Architecture'));
    const ul = createEl('ul', 'bullet-list');
    ul.style.marginTop = '0.65rem';
    project.highlights.forEach((h) => ul.appendChild(createEl('li', '', h)));
    leftCol.appendChild(ul);

    const rightCol = createEl('aside', 'card');
    rightCol.appendChild(createEl('h3', '', 'Project Metadata'));

    const techHeading = createEl('h4', '', 'Technologies Used');
    techHeading.style.margin = '1.25rem 0 0.6rem';
    rightCol.appendChild(techHeading);
    rightCol.appendChild(buildTagList(project.technologies));

    if (project.githubUrl || project.liveUrl) {
      const linksWrap = createEl('div', 'hero-cta-group');
      linksWrap.style.marginTop = '1.5rem';
      linksWrap.style.marginBottom = '0';

      if (project.githubUrl) {
        const gh = createEl('a', 'btn btn-primary btn-sm', 'GitHub Repository');
        gh.href = project.githubUrl;
        gh.target = '_blank';
        gh.rel = 'noopener noreferrer';
        linksWrap.appendChild(gh);
      }

      if (project.liveUrl) {
        const demo = createEl('a', 'btn btn-secondary btn-sm', 'Live Demo');
        demo.href = project.liveUrl;
        if (project.liveUrl !== '/') {
          demo.target = '_blank';
          demo.rel = 'noopener noreferrer';
        }
        linksWrap.appendChild(demo);
      }

      rightCol.appendChild(linksWrap);
    }

    container.appendChild(leftCol);
    container.appendChild(rightCol);
    section.appendChild(container);
    root.appendChild(section);
  }

  return {
    initProjectFilters,
    initModalListeners,
    renderDedicatedProjectPage,
  };
})();
