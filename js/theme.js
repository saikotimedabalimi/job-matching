(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const label = document.querySelector('[data-theme-label]');
  const storageKey = 'jobmatch-theme';
  const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

  const applyTheme = (theme, save = false) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    toggle?.setAttribute('aria-pressed', String(theme === 'light'));
    toggle?.querySelector('.theme-toggle-icon').textContent = theme === 'light' ? '☀' : '☾';
    if (label) label.textContent = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    if (save) localStorage.setItem(storageKey, theme);
  };

  let savedTheme;
  try { savedTheme = localStorage.getItem(storageKey); } catch { /* Theme persistence is optional. */ }
  applyTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : preferredTheme);

  toggle?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.classList.add('is-theme-switching');
    applyTheme(nextTheme, true);
    window.setTimeout(() => root.classList.remove('is-theme-switching'), 320);
  });
})();
