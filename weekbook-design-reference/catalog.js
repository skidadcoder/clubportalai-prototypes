const repository = 'https://github.com/clubportalai/club-ops/blob/main/';
const entries = [...window.referenceControls, ...window.referenceFeedback, ...window.referencePatterns];
const foundations = document.getElementById('foundations');
const examples = document.getElementById('examples');
const topic = document.getElementById('topic');
const navigation = document.getElementById('catalog-nav');
const index = document.querySelector('.index');
const browse = document.getElementById('all-topics');
const layout = document.querySelector('.workspace');
for (const el of document.querySelectorAll('[data-icon]')) {
  el.insertAdjacentHTML('afterbegin', connected.icon(el.dataset.icon));
}
const isPage = entry => ['Page patterns', 'Workflows'].includes(entry?.group);
const search = document.getElementById('find-pattern');
const searchState = document.getElementById('search-state');
const main = document.getElementById('main');
const narrow = matchMedia('(max-width: 860px)');
const message = document.getElementById('demo-status');
let messageTimer;

function element(tag, className, label) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (label) result.textContent = label;
  return result;
}

function link(href, label) {
  const result = element('a', '', label);
  result.href = href;
  return result;
}

function showMessage(text) {
  clearTimeout(messageTimer);
  message.hidden = false;
  message.textContent = text;
  messageTimer = setTimeout(() => { message.hidden = true; }, 3000);
}

async function copy(text, confirmation) {
  try {
    await navigator.clipboard.writeText(text);
    showMessage(confirmation);
  } catch {
    const area = element('textarea');
    area.value = text;
    area.readOnly = true;
    const dialog = element('dialog', 'demo-dialog');
    const close = element('button', 'btn btn--outline', 'Done');
    dialog.setAttribute('aria-label', 'Copy selection');
    area.setAttribute('aria-label', 'Text to copy');
    area.className = 'input';
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove());
    dialog.append(element('p', '', 'Use your copy shortcut.'), area, close);
    document.body.append(dialog);
    dialog.showModal();
    area.select();
  }
}

const colorRoles = [
  ['paper', 'Page'], ['card', 'Panel'], ['ink', 'Text'], ['muted', 'Supporting text'],
  ['featured', 'Featured panel'], ['orange', 'Primary action'], ['orange-ink', 'On orange'],
  ['action', 'Links and action focus'], ['field-focus', 'Input focus'], ['field-focus-bg', 'Focused input fill'],
  ['line', 'Divider'], ['trim', 'Control border'],
  ['segment-track', 'Segmented track'], ['segment-fill', 'Selected segment']
];
const badgeColors = [];
for (const role of ['Success', 'Attention', 'Information', 'Neutral', 'Danger']) {
  const name = 'badge-' + role.toLowerCase();
  badgeColors.push([name, role + ' text'], [name + '-bg', role + ' fill']);
}
badgeColors.push(['orange-ink', 'Unread text'], ['orange', 'Unread fill']);
const theme = getComputedStyle(document.documentElement);
function makeSwatches(roles, palette) {
  return roles.map(([name, label]) => {
    const swatch = element('button', 'swatch', label);
    swatch.type = 'button';
    const code = element('code');
    swatch.style.setProperty('--sample', 'var(--' + name + ')');
    swatch.append(code);
    swatch.addEventListener('click', () => copy(code.textContent, code.textContent + ' copied'));
    document.getElementById(palette).append(swatch);
    return { name, label, swatch, code };
  });
}
const swatches = [...makeSwatches(colorRoles, 'palette'), ...makeSwatches(badgeColors, 'badge-palette')];
function updatePalette() {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.getElementById('palette-mode').textContent = dark ? '· Dark' : '· Light';
  document.getElementById('badge-mode').textContent = dark ? '· Dark' : '· Light';
  for (const { name, label, swatch, code } of swatches) {
    const value = theme.getPropertyValue('--' + name).trim().toUpperCase();
    swatch.setAttribute('aria-label', 'Copy ' + label + ' ' + value);
    code.textContent = value;
  }
}
document.addEventListener('themechange', updatePalette);
updatePalette();
for (const step of [1, 2, 3, 4, 5, 6, 8, 12]) {
  const spacing = theme.getPropertyValue('--space-' + step).trim();
  const sample = element('span', '', spacing);
  sample.style.setProperty('--measure', spacing);
  document.querySelector('.space-scale').append(sample);
}
document.getElementById('copy-tokens').addEventListener('click', () => {
  const styles = document.querySelector('link[href="styles.css"]').sheet;
  function variables(rule, indent = '') {
    const declarations = [...rule.style].map(name =>
      indent + '  ' + name + ': ' + rule.style.getPropertyValue(name).trim() + ';'
    );
    return [indent + rule.selectorText + ' {', ...declarations, indent + '}'].join('\n');
  }
  const rules = [];
  for (const rule of styles.cssRules) {
    if (rule.selectorText?.startsWith(':root')) rules.push(variables(rule));
    if (rule instanceof CSSMediaRule && rule.cssRules[0]?.selectorText === ':root') {
      rules.push('@media ' + rule.conditionText + ' {\n' + variables(rule.cssRules[0], '  ') + '\n}');
    }
  }
  copy(rules.join('\n\n'), 'Light and dark CSS variables copied for desktop and mobile.');
});
const billingViews = document.getElementById('billing-views');
billingViews.innerHTML = billingViewSwitch('summary-billing');
const summarySwitch = document.querySelector('.sample-billing .switch');
function updateSummary() {
  document.getElementById('summary-state').textContent = summarySwitch.checked ? '2 charges' : '1 charge';
}
summarySwitch.addEventListener('change', updateSummary);
updateSummary();

const basics = [
  { id: 'foundations', title: 'Foundations', covers: ['Typography fonts page size color spacing radius input focus width CSS variables system light dark mode theme appearance contrast'] },
  { id: 'decisions', title: 'Choosing a pattern', covers: ['Usage rules'] },
  { id: 'examples', title: 'Weekbook screens', covers: ['Connected Registration annotations screenshots'] }
];
const groups = ['Start here', 'Actions', 'Inputs', 'Navigation', 'Content', 'Overlays', 'Feedback', 'Page patterns', 'Workflows'];
const destinations = [ ...basics, ...entries ];
const menu = groups.map(group => {
  const heading = element('h2', '', group);
  const section = element('div','topic-group');
  navigation.append(section);
  section.append(heading);
  const items = destinations.filter(item => (item.group ?? 'Start here') === group).map(item => {
    const anchor = link('#' + item.id, item.title);
    const sources = (item.source || []).flatMap(source => [source.label, source.path.split('/').at(-1)]);
    const text = [item.title, group, item.description, ...item.covers, ...sources].join(' ').toLowerCase();
    section.append(anchor);
    return { anchor, text, id: item.id };
  });
  return { section, heading, items };
});
const resetSearch = element('button', 'btn btn--quiet', 'Clear search');
resetSearch.type = 'button';
const noResults = element('p', 'muted', 'No matching patterns.');
navigation.append(noResults, resetSearch);
function filterNavigation() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { section, items } of menu) {
    let matches = 0;
    for (const { anchor, text } of items) {
      anchor.hidden = !words.every(word => text.includes(word));
      if (!anchor.hidden) matches++;
    }
    section.hidden = !matches;
    count += matches;
  }
  noResults.hidden = count > 0;
  resetSearch.hidden = !words.length;
  searchState.textContent = words.length ? count + ' matching topics' : '';
}

function inlineIndex() {
  return layout.classList.contains('page-mode') || narrow.matches;
}
function toggleIndex(open) {
  const expanded = open && inlineIndex();
  if (expanded !== index.classList.contains('open')) {
    const pages = menu.filter(group => ['Page patterns','Workflows'].includes(group.heading.textContent));
    const last = expanded ? menu[0] : menu.find(group => group.heading.textContent === 'Feedback');
    last.section.after(...pages.map(group => group.section));
  }
  index.classList.toggle('open', expanded);
  browse.setAttribute('aria-expanded', String(open || !inlineIndex()));
}
function closeIndex() {
  clearSearch();
  toggleIndex(false);
  browse.focus();
}
function showIndex() {
  toggleIndex(true);
  search.focus();
  search.select();
  navigation.scrollTop = 0;
}
narrow.addEventListener('change', () => toggleIndex(index.contains(document.activeElement)));
browse.addEventListener('click', () => index.classList.contains('open') ? closeIndex() : showIndex());
index.querySelector('.browse').addEventListener('click', closeIndex);
index.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeIndex();
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
      event.target.closest('input, textarea, select, dialog, [contenteditable]')) return;
  event.preventDefault();
  showIndex();
});
search.addEventListener('input', () => {
  filterNavigation();
  toggleIndex(true);
  navigation.scrollTop = 0;
});
function clearSearch() {
  search.value = '';
  filterNavigation();
}
resetSearch.addEventListener('click', () => {
  clearSearch();
  search.focus();
});
search.addEventListener('keydown', event => {
  const first = navigation.querySelector('.topic-group:not([hidden]) a:not([hidden])');
  if (event.key === 'Enter' && first) first.click();
  if (event.key === 'ArrowDown' && first) {
    event.preventDefault();
    toggleIndex(true);
    first.focus();
  }
});

function renderEntry(entry) {
  const article = element('article', 'entry');
  article.id = entry.id;
  const page = isPage(entry);
  if (page) article.classList.add('page-example');
  const header = element('header');
  header.append(element('h1', '', entry.title), element('p', 'lede', entry.description));
  const bar = element('div', 'entry-bar');
  const title = element('h2', '', 'Preview');
  const tools = element('div', 'entry-tools');
  const toggle = element('button', 'btn btn--quiet', 'View HTML');
  const copyButton = element('button', 'btn btn--outline', 'Copy HTML');
  const preview = element('div', 'entry-preview');
  preview.innerHTML = entry.preview.trim();
  const code = element('pre', 'entry-code');
  code.tabIndex = 0;
  code.id = 'example-code';
  code.hidden = true;
  code.append(element('code', '', entry.preview.trim()));
  toggle.setAttribute('aria-controls', code.id);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    if (!page) preview.hidden = !preview.hidden;
    code.hidden = !code.hidden;
    toggle.setAttribute('aria-expanded', String(!code.hidden));
    if (!page) title.textContent = code.hidden ? 'Preview' : 'Example HTML';
    toggle.textContent = code.hidden ? 'View HTML' : page ? 'Hide HTML' : 'View preview';
  });
  copyButton.addEventListener('click', () => copy(code.textContent, 'Example HTML copied.'));
  tools.append(toggle, copyButton);
  bar.append(title, tools);

  const rules = element('dl', 'specs');
  const inputFocus = ['Input focus', 'Use one 3 px soft orange outline (#C77949) with a −1 px offset. Tint the focused control #FFF7F1 in light mode and #322A29 in dark mode.'];
  const instructions = entry.group === 'Inputs' ? [...entry.rules, inputFocus] : entry.rules;
  for (const [label, instruction] of instructions) {
    const row = element('div');
    row.append(element('dt', '', label), element('dd', '', instruction));
    rules.append(row);
  }
  const sources = element('details', 'detail-block');
  sources.append(element('summary', '', 'Implementation and app sources'));
  const common = element('div', 'source-list');
  common.append(link('styles.css', 'Shared CSS'), link('catalog.js', 'Preview behavior'));
  if (page) common.append(link('connected.js', 'Connected pages'), link('patterns.js', 'Page patterns'), link('../weekbook-connected/', 'Original Connected'));
  if (entry.id === 'alerts-and-status') common.append(link('feedback.js', 'Badge examples'), link('connected.js', 'Unread behavior'), link('#badge-colors', 'Copy color values'));
  if (entry.id === 'segmented-switch') common.append(link('controls.js', 'Switch examples'));
  if (preview.querySelector('.action-menu')) common.append(link('action-menu.js', 'Menu behavior'));
  const app = element('div', 'source-list');
  for (const source of entry.source) app.append(link(repository + source.path, source.label));
  sources.append(element('p', 'muted', 'Copy the preview HTML with its shared styles. The app links point to existing React components and behavior.'), common, app);
  if (page) {
    title.textContent = entry.title + ' · Design notes';
    const pages = element('nav', 'page-links');
    pages.setAttribute('aria-label', 'All page examples');
    for (const item of entries.filter(isPage)) {
      const anchor = link('#' + item.id, item.title);
      if (entry === item) anchor.setAttribute('aria-current','page');
      pages.append(anchor);
    }
    article.append(preview, bar, element('p','lede',entry.description), code, rules, sources, pages);
  } else article.append(header, bar, preview, code, rules, sources);
  topic.replaceChildren(article);
  wirePreview(preview);
}

function openTopic() {
  const key = location.hash.slice(1).split('?')[0];
  if (key === 'main') return;
  const legacy = menu.find(group => 'group-' + group.heading.textContent.toLowerCase().replaceAll(' ', '-') === key);
  const id = key === 'catalog' ? 'buttons' : legacy?.items[0]?.id || key || 'dashboard-priority';
  const entry = entries.find(item => item.id === id);
  const subheading = ['decisions', 'typography', 'color', 'badge-colors', 'spacing'].includes(id) && document.getElementById(id);
  if (!entry && topic.contains(document.getElementById(id))) return;
  const active = entry ? entry.id : id === 'examples' || id === 'decisions' ? id : 'foundations';
  const section = entry ? (isPage(entry) ? 'dashboard-priority' : 'buttons') :
    (id === 'examples' ? 'examples' : 'foundations');
  layout.classList.toggle('page-mode', isPage(entry));
  foundations.hidden = !!entry || id === 'examples';
  examples.hidden = id !== 'examples';
  if (entry) renderEntry(entry);
  else topic.replaceChildren();

  for (const anchor of document.querySelectorAll('.masthead nav a, #catalog-nav a')) {
    const inIndex = anchor.closest('#catalog-nav');
    if (anchor.hash === '#' + (inIndex ? active : section)) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  }
  document.title = (entry?.title || (id === 'examples' ? 'Weekbook screens' : 'Foundations')) + ' · ClubPortalAI design reference';
  clearSearch();
  toggleIndex(false);
  if (!inlineIndex()) {
    const selected = navigation.querySelector('[aria-current]');
    if (selected) {
      const top = selected.getBoundingClientRect().top - navigation.getBoundingClientRect().top;
      if (top < 0 || top + selected.offsetHeight > navigation.clientHeight) navigation.scrollTop += top - navigation.clientHeight / 2;
    }
  }
  window.scrollTo(0, 0);
  if (location.hash) main.focus({ preventScroll: true });
  if (id === 'badge-colors') subheading.open = true;
  if (subheading) subheading.scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', openTopic);
window.addEventListener('load', () => {
  if (document.querySelector('#catalog-nav a[aria-current]')?.hash === location.hash && location.hash !== '#decisions') {
    window.scrollTo(0, 0);
  }
});
navigation.addEventListener('click', event => {
  const anchor = event.target.closest('a');
  if (anchor && anchor.hash === (location.hash || '#dashboard-priority')) {
    event.preventDefault();
    clearSearch();
    toggleIndex(false);
    main.focus({ preventScroll: true });
    if (anchor.hash === '#decisions') document.getElementById('decisions').scrollIntoView();
    else window.scrollTo(0, 0);
  }
});

function wireTeamList(preview) {
  const list = preview.querySelector('[data-teams]');
  const dialog = list.querySelector('dialog');
  const form = dialog.querySelector('form');
  const searchBox = list.querySelector('input[type="search"]');
  const chips = [...list.querySelectorAll('[data-chip]')];
  const applied = { season: '', status: '' };
  const body = list.querySelector('tbody');
  const rows = [...body.rows];
  const sort = list.querySelector('[data-sort]');
  const clear = list.querySelector('[data-clear]');

  function refresh() {
    const term = searchBox.value.trim().toLowerCase();
    let count = 0;
    for (const row of rows) {
      const match = [row.cells[0], row.cells[1]].some(cell => cell.textContent.toLowerCase().includes(term));
      row.hidden = !match || Object.keys(applied).some(key => applied[key] && applied[key] !== row.dataset[key]);
      if (!row.hidden) count++;
    }
    for (const chip of chips) {
      const value = applied[chip.dataset.chip];
      chip.hidden = !value;
      chip.textContent = value + ' ×';
      chip.setAttribute('aria-label', 'Remove filter ' + value);
    }
    list.querySelector('[data-count]').textContent = count + (count === 1 ? ' team' : ' teams');
    clear.hidden = !term && !applied.season && !applied.status;
    list.querySelector('[data-empty]').hidden = count !== 0;
  }
  searchBox.addEventListener('input', refresh);
  list.querySelector('[data-dialog]').addEventListener('click', () => {
    for (const name of Object.keys(applied)) form.elements.namedItem(name).value = applied[name];
  });
  form.addEventListener('submit', event => {
    if (event.submitter?.value === 'apply') {
      for (const name of Object.keys(applied)) applied[name] = form.elements.namedItem(name).value;
      refresh();
    }
  });
  for (const chip of chips) chip.addEventListener('click', () => {
    applied[chip.dataset.chip] = '';
    refresh();
    searchBox.focus();
  });
  clear.addEventListener('click', () => {
    searchBox.value = applied.season = applied.status = '';
    refresh();
    searchBox.focus();
  });
  sort.addEventListener('click', () => {
    const header = sort.closest('th');
    const descending = header.getAttribute('aria-sort') === 'ascending';
    header.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
    sort.textContent = descending ? 'Team ↓' : 'Team ↑';
    body.replaceChildren(...rows.sort((a, b) => a.cells[0].textContent.localeCompare(b.cells[0].textContent) * (descending ? -1 : 1)));
  });
}

function wireDirectory(list) {
  const box = list.querySelector('input');
  const team = list.querySelector('select');
  const clear = list.querySelector('[data-clear]');
  function refresh() {
    let count = 0;
    for (const row of list.querySelectorAll('[data-team]')) {
      const match = row.textContent.toLowerCase().includes(box.value.trim().toLowerCase());
      row.hidden = !match || Boolean(team.value && team.value !== row.dataset.team);
      if (!row.hidden) count++;
    }
    clear.disabled = !team.value && !box.value;
    list.querySelector('[data-count]').textContent = count + (count === 1 ? ' player' : ' players');
    list.querySelector('[data-empty]').hidden = count > 0;
  }
  box.addEventListener('input', refresh);
  team.addEventListener('change', refresh);
  clear.addEventListener('click', () => {
    box.value = team.value = '';
    refresh();
    box.focus();
  });
  refresh();
}

function wireTeamExample(example) {
  const trigger = example.querySelector('#team-actions');
  const title = example.querySelector('#sample-team-name');
  const original = title.textContent;
  const status = example.querySelector('[data-team-status]');
  const reset = example.querySelector('[data-reset-team]');
  const edit = example.querySelector('#edit-sample-team');
  const archive = example.querySelector('#archive-sample-team');
  const input = edit.querySelector('input');

  function rename(name) {
    title.textContent = name;
    input.value = name;
    trigger.setAttribute('aria-label', 'Team actions for ' + name);
    archive.querySelector('[data-team-name]').textContent = name;
  }
  function setArchived(archived) {
    status.textContent = archived ? 'Archived' : 'Active';
    status.classList.toggle('badge--success', !archived);
    trigger.hidden = archived;
    reset.hidden = !archived;
    (archived ? reset : trigger).focus();
  }
  edit.querySelector('[data-cancel-edit]').addEventListener('click', () => edit.close('cancel'));
  edit.addEventListener('close', () => {
    if (edit.returnValue === 'save') {
      rename(input.value.trim());
      showMessage('Sample team updated.');
    } else {
      input.value = title.textContent;
    }
    edit.returnValue = '';
  });
  archive.addEventListener('close', () => {
    if (archive.returnValue === 'archive') {
      setArchived(true);
      showMessage('Sample team archived.');
    }
    archive.returnValue = '';
  });
  reset.addEventListener('click', () => {
    rename(original);
    setArchived(false);
  });
}

function wirePreview(preview) {
  if (preview.closest('.page-example')) connected.wire(preview);
  preview.querySelectorAll('[aria-haspopup="menu"][popovertarget]').forEach(wireActionMenu);
  const readExample = preview.querySelector('[data-read-example]');
  if (readExample) {
    const count = preview.querySelector('.message-sample .unread-count');
    readExample.addEventListener('click', () => {
      count.hidden = !count.hidden;
      preview.querySelector('[data-read-state]').textContent = count.hidden ? 'Read' : '';
      readExample.textContent = count.hidden ? 'Reset example' : 'Mark as read';
    });
  }
  const teamExample = preview.querySelector('.team-example');
  if (teamExample) wireTeamExample(teamExample);
  if (preview.querySelector('.view-switch')) {
    const active = billingViews.querySelector('[aria-selected="true"]');
    const matchingTab = preview.querySelector('#' + active.id.replace('summary-', ''));
    if (matchingTab) setActiveTab(matchingTab);
  }
  const paidSwitch = preview.querySelector('[data-billing-display]');
  if (paidSwitch) {
    paidSwitch.checked = summarySwitch.checked;
    paidSwitch.addEventListener('change', () => {
      summarySwitch.checked = paidSwitch.checked;
      updateSummary();
    });
  }
  const name = preview.querySelector('#controls-team-name');
  if (name) {
    const error = preview.querySelector('#controls-name-error');
    name.addEventListener('input', () => {
      const value = name.value.trim();
      const invalid = !value || value.toLowerCase() === 'harbor';
      name.setAttribute('aria-invalid', String(invalid));
      error.textContent = value ? 'Choose a unique team name. Harbor is already used.' : 'Enter the team name.';
      error.hidden = preview.querySelector('.notice').hidden = !invalid;
    });
  }
  if (preview.querySelector('[data-teams]')) wireTeamList(preview);
  const directory = preview.querySelector('[data-directory]');
  if (directory) wireDirectory(directory);

  const all = preview.querySelector('[data-indeterminate]');
  if (all) {
    const checks = [...all.closest('fieldset').querySelectorAll('input:not(:disabled, [data-indeterminate])')];
    function refreshChecks() {
      all.checked = checks.every(check => check.checked);
      all.indeterminate = !all.checked && checks.some(check => check.checked);
    }
    all.addEventListener('change', () => {
      for (const check of checks) check.checked = all.checked;
    });
    for (const check of checks) check.addEventListener('change', refreshChecks);
    refreshChecks();
    const range = preview.querySelector('input[type="range"]');
    range.addEventListener('input', () => { preview.querySelector('output').value = range.value; });
  }
  const practiceDate = preview.querySelector('#controls-practice-date');
  if (practiceDate) {
    const days = [...preview.querySelectorAll('[name="controls-calendar-day"]')];
    const updateDay = () => {
      const index = Number(practiceDate.value.slice(-2)) - 8;
      const valid = practiceDate.value && practiceDate.validity.valid && !days[index]?.disabled;
      days.forEach((day, i) => { day.checked = Boolean(valid && i === index); });
      practiceDate.setAttribute('aria-invalid', String(!valid));
      preview.querySelector('#practice-day-status').textContent = valid ? '' : 'Choose an available day from March 8 to 12.';
    };
    days.forEach((day, i) => day.addEventListener('change', () => {
      practiceDate.value = '2027-03-' + String(8 + i).padStart(2, '0');
      updateDay();
    }));
    practiceDate.addEventListener('change', updateDay);
  }

  const paging = preview.querySelector('[data-paging]');
  if (paging) {
    let page = 1;
    const [previous, next] = paging.querySelectorAll('button');
    paging.addEventListener('click', event => {
      const trigger = event.target.closest('[data-step]');
      if (!trigger) return;
      page = Math.max(1, Math.min(3, page + Number(trigger.dataset.step)));
      previous.disabled = page === 1;
      next.disabled = page === 3;
      paging.querySelector('[role=status]').textContent = (page * 10 - 9) + '–' + Math.min(26, page * 10) + ' of 26 teams · Page ' + page + ' of 3';
    });
  }
  const contact = preview.querySelector('#contact-dialog');
  if (contact) {
    const email = contact.querySelector('input');
    const current = preview.querySelector('#reference-contact');
    contact.addEventListener('close', () => {
      if (contact.returnValue === 'save') current.textContent = email.value;
      contact.returnValue = '';
      email.value = current.textContent;
    });
  }
  const clearFile = preview.querySelector('[data-clear-file]');
  if (clearFile) clearFile.addEventListener('click', () => {
    const input = document.getElementById(clearFile.dataset.clearFile);
    input.value = '';
    input.focus();
  });
}

function setActiveTab(tab) {
  const tablist = tab.closest('[role="tablist"]');
  if (!tablist) return;
  for (const item of tablist.querySelectorAll('[data-tab]')) {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    const panel = document.getElementById(item.dataset.tab);
    if (panel) panel.hidden = !active;
  }
}

function selectTab(tab) {
  setActiveTab(tab);
  const summary = document.getElementById('summary-' + tab.id);
  if (summary) setActiveTab(summary);
}

main.addEventListener('click', event => {
  const control = event.target.closest('[data-dialog], [data-demo], [data-toggle], [data-tab]');
  if (!control) return;
  if (control.dataset.dialog) document.getElementById(control.dataset.dialog)?.showModal();
  if (control.hasAttribute('data-toggle')) control.setAttribute('aria-pressed', String(control.getAttribute('aria-pressed') !== 'true'));
  if (control.hasAttribute('data-tab')) selectTab(control);
  if (control.dataset.demo) {
    if (!control.closest('form[method="dialog"]')) event.preventDefault();
    showMessage(control.dataset.demo);
  }
});
main.addEventListener('keydown', event => {
  const tab = event.target.closest('[role="tab"][data-tab]');
  if (!tab || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
  const tablist = tab.closest('[role="tablist"]');
  if (!tablist) return;
  const options = [...tablist.querySelectorAll('[role="tab"][data-tab]')];
  const position = options.indexOf(tab);
  const next = event.key === 'Home' ? options[0] : event.key === 'End' ? options.at(-1)
    : options[(position + (event.key === 'ArrowLeft' ? -1 : 1) + options.length) % options.length];
  if (!next) return;
  event.preventDefault();
  selectTab(next);
  next.focus();
});
topic.addEventListener('input', event => {
  const input = event.target.closest('[data-filter]');
  if (!input) return;
  const target = document.querySelector(input.dataset.filter);
  if (!target) return;
  let matches = 0;
  for (const item of target.querySelectorAll('[data-filter-item]')) {
    const label = item.dataset.filterItem || item.textContent;
    item.hidden = !label.toLowerCase().includes(input.value.trim().toLowerCase());
    matches += Number(!item.hidden);
  }
  const noMatches = target.querySelector('[data-filter-empty]') || input.closest('.entry-preview')?.querySelector('[data-filter-empty]');
  if (noMatches) noMatches.hidden = !!matches;
});
topic.addEventListener('submit', event => {
  if (event.target.method === 'dialog' || event.submitter?.formMethod === 'dialog') return;
  event.preventDefault();
  showMessage('Preview complete. No data was saved.');
});
const screens = [
  {
    title: 'Weekbook Connected',
    url: '../weekbook-connected/',
    screenshot: 'home',
    alt: 'Weekbook Home with a task requiring attention, the weekly schedule, and the featured tournament card.',
    notes: [[2.1, 16, '38 px title and 16 px supporting text'], [3, 29.4, 'Tasks that need attention appear before the schedule'], [8, 63.7, 'Aligned activity rows and thin dividers'], [97, 72.5, '14 px card radius and 44 px action height']],
    more: [['schedule', 'Schedule · filters and list rows'], ['athlete', 'Athlete Details · record context and actions']],
  },
  {
    title: 'Weekbook Registration',
    url: '../weekbook-registration/',
    screenshot: 'review',
    alt: 'Weekbook Registration review with editable details, an event summary, registration steps, and an itemized payment.',
    notes: [[64, 19, 'Event summary with 14 px corners'], [62, 65.8, 'Current step marked in the progress list'], [17.5, 46.9, 'Edit link next to the details it changes'], [25.8, 84.9, '46 px orange action repeats the amount due']],
    more: [['mobile', '390 px mobile review · inline progress and stacked fields']],
  },
];

function screenshot(name, alt) {
  const img = element('img');
  img.src = `assets/${name}.jpg`;
  img.alt = alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  return img;
}

const screenSet = element('div', 'screen-set');
for (const screen of screens) {
  const figure = element('figure', 'screen-card');
  const heading = element('h2', '', screen.title);
  const referenceLink = link(screen.url, 'Open prototype');
  referenceLink.className = 'prototype-link';
  const shot = element('div', 'screen-shot');
  const view = link(`assets/${screen.screenshot}.jpg`, '');
  view.setAttribute('aria-label', `Open full image of ${screen.title}`);
  view.append(screenshot(screen.screenshot, screen.alt));
  shot.append(view);
  const notes = element('ol', 'screen-notes');
  screen.notes.forEach(([x, y, label], index) => {
    const marker = element('span', 'screen-number', String(index + 1));
    marker.setAttribute('aria-hidden', 'true');
    marker.style.setProperty('--x', `${x}%`);
    marker.style.setProperty('--y', `${y}%`);
    shot.append(marker);
    const row = element('li');
    const number = element('span', 'screen-number', String(index + 1));
    number.setAttribute('aria-hidden', 'true');
    row.append(number, element('span', '', label));
    notes.append(row);
  });
  const additional = element('details');
  additional.append(element('summary', '', screen.more.length === 1 ? 'Mobile example' : 'List and record examples'));
  for (const [name, title] of screen.more) {
    const image = link(`assets/${name}.jpg`, '');
    image.setAttribute('aria-label', `Open full image: ${title}`);
    image.append(screenshot(name, title));
    additional.append(element('p', 'muted', title), image);
  }
  const caption = element('figcaption');
  caption.append(notes, additional);
  figure.append(heading, referenceLink, shot, caption);
  screenSet.append(figure);
}
document.getElementById('screenshot-examples').append(screenSet);

openTopic();
