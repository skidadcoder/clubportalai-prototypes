// Each button controls one native popover. The browser handles outside clicks.
function wireActionMenu(trigger) {
  const menu = trigger.popoverTargetElement;
  const items = [...menu.querySelectorAll('[role="menuitem"]:not(:disabled)')];
  let startAt = 0;

  function position() {
    const rect = trigger.getBoundingClientRect();
    const gap = 4;
    const edge = 16;
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    if (rect.bottom <= 0 || rect.top >= height) {
      menu.hidePopover();
      return;
    }
    const below = rect.bottom + gap;
    const above = rect.top - gap - menu.offsetHeight;
    const top = below + menu.offsetHeight + edge <= height || above < edge ? below : above;
    menu.style.left = Math.max(edge, Math.min(rect.right - menu.offsetWidth, width - edge - menu.offsetWidth)) + 'px';
    menu.style.top = Math.max(edge, Math.min(top, height - edge - menu.offsetHeight)) + 'px';
  }

  function close() {
    menu.hidePopover();
    trigger.focus({ preventScroll: true });
  }

  menu.addEventListener('beforetoggle', event => {
    const open = event.newState === 'open';
    trigger.setAttribute('aria-expanded', String(open));
    if (!open) return;
    const events = new AbortController();
    const options = { signal: events.signal };
    menu.addEventListener('beforetoggle', () => events.abort(), { once: true, ...options });
    window.addEventListener('hashchange', () => events.abort(), options);
    window.addEventListener('resize', position, options);
    window.addEventListener('scroll', position, { capture: true, ...options });
    requestAnimationFrame(() => {
      if (!menu.matches(':popover-open')) return;
      position();
      if (menu.matches(':popover-open')) items.at(startAt)?.focus({ preventScroll: true });
      startAt = 0;
    });
  });

  trigger.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    startAt = event.key === 'ArrowUp' ? -1 : 0;
    trigger.click();
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Tab' || event.key === 'Escape') {
      if (event.key === 'Escape') event.preventDefault();
      close();
      return;
    }
    const current = items.indexOf(document.activeElement);
    const next = {
      ArrowDown: (current + 1) % items.length,
      ArrowUp: (current + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    items[next].focus();
  });
  menu.addEventListener('click', event => {
    // Return to the trigger before opening a dialog so closing it restores focus.
    if (event.target.closest('[role="menuitem"]')) close();
  });
}
