window.PortfolioAnimations = (function () {
  function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    window.setTimeout(() => {
      preloader.classList.add('is-hidden');
    }, 240);
  }

  function initTypingEffect(phrases) {
    const target = document.getElementById('typing-text');
    if (!target || !Array.isArray(phrases) || phrases.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    function tick() {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        charIndex -= 1;
        target.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 34);
      } else {
        charIndex += 1;
        target.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex >= currentPhrase.length) {
          isDeleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 62);
      }
    }

    window.setTimeout(tick, 1800);
  }

  function observeReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initScrollEffects() {
    const progressBar = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollTop > 420);
      }

      let activeId = '';
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140) {
          activeId = `#${section.id}`;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === activeId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  return {
    hidePreloader,
    initTypingEffect,
    observeReveals,
    initScrollEffects,
  };
})();
