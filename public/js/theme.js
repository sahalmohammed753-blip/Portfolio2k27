(function initThemeModule() {
  const STORAGE_KEY = 'sahal_portfolio_theme';
  const root = document.documentElement;

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', resolved);

    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');
    if (sunIcon && moonIcon) {
      sunIcon.removeAttribute('hidden');
      moonIcon.removeAttribute('hidden');
      sunIcon.setAttribute('aria-hidden', String(resolved !== 'dark'));
      moonIcon.setAttribute('aria-hidden', String(resolved !== 'light'));
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const initialTheme = savedTheme || 'dark';
  applyTheme(initialTheme);

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(root.getAttribute('data-theme') || 'dark');
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  });
})();
