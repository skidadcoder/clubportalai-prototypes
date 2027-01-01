// Load before the stylesheets so the first frame uses the saved theme.
(() => {
  const key = 'weekbook-design-reference.theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let choice = 'system';

  function apply(value) {
    choice = value === 'light' || value === 'dark' ? value : 'system';
    const mode = choice === 'system' ? (system.matches ? 'dark' : 'light') : choice;
    const input = document.querySelector('input[name="appearance"][value="' + choice + '"]');
    if (input) input.checked = true;
    if (root.dataset.theme !== mode) {
      root.dataset.theme = mode;
      document.dispatchEvent(new Event('themechange'));
    }
  }

  function restore() {
    try {
      apply(localStorage.getItem(key));
    } catch {
      // Storage may be unavailable. Keep the in-page choice usable.
      apply(choice);
    }
  }

  restore();
  document.addEventListener('DOMContentLoaded', () => {
    apply(choice);
    document.querySelector('.appearance').addEventListener('change', event => {
      apply(event.target.value);
      try {
        if (choice === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, choice);
      } catch {
        // The theme still applies to this page.
      }
    });
  });
  system.addEventListener('change', () => {
    if (choice === 'system') apply(choice);
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
})();
