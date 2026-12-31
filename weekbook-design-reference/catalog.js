const repository = 'https://github.com/clubportalai/club-ops/blob/main/';
const groups = ['Actions', 'Inputs', 'Navigation', 'Content', 'Overlays', 'Feedback', 'Page patterns', 'Workflows'];
const entries = [...window.referenceControls, ...window.referenceFeedback, ...window.referencePatterns];
const catalog = document.getElementById('catalog-content');
const navigation = document.getElementById('catalog-nav');
const status = document.getElementById('catalog-status');
const search = document.getElementById('find-pattern');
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
  messageTimer = setTimeout(() => { message.hidden = true; }, 3300);
}

async function copyPreview(code) {
  try {
    await navigator.clipboard.writeText(code.textContent);
    showMessage('Example HTML copied.');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    showMessage('Example HTML selected. Use your copy shortcut.');
  }
}

function makeEntry(entry) {
  const article = element('article', 'entry');
  article.id = entry.id;
  const header = element('header', 'entry-heading');
  const heading = element('h4');
  heading.append(link(`#${entry.id}`, entry.title));
  header.append(heading, element('p', '', entry.description));

  const preview = element('div', 'entry-preview');
  preview.innerHTML = entry.preview.trim();
  const samples = element('details', 'entry-code');
  samples.append(element('summary', '', 'View example code'));
  const codeRow = element('div', 'entry-code-row');
  const copy = element('button', 'btn btn--outline', 'Copy HTML');
  copy.type = 'button';
  copy.setAttribute('aria-label', `Copy HTML for ${entry.title}`);
  codeRow.append(copy, link('styles.css', 'Example CSS'), link('catalog.js', 'Preview behavior'));
  const pre = element('pre');
  pre.tabIndex = 0;
  const code = element('code', '', entry.preview.trim());
  pre.append(code);
  samples.append(codeRow, pre);
  copy.addEventListener('click', () => copyPreview(code));

  const sources = element('div', 'entry-links');
  for (const source of entry.source) sources.append(link(repository + source.path, source.label));
  article.append(header, preview, samples, sources);
  return article;
}

const visibleGroups = groups.map(group => {
  const id = group.toLowerCase().replaceAll(' ', '-');
  const section = element('section', 'catalog-group');
  section.id = `group-${id}`;
  const heading = element('h3', '', group);
  const grid = element('div', 'entry-grid');
  const items = entries.filter(entry => entry.group === group).map(entry => {
    const card = makeEntry(entry);
    grid.append(card);
    const sourceNames = entry.source.flatMap(({ label, path }) => [label, path.split('/').at(-1)]);
    return { card, text: [entry.title, entry.description, group, ...entry.covers, ...sourceNames].join(' ').toLowerCase() };
  });
  section.append(heading, grid);
  const navItem = link(`#${section.id}`, group);
  navigation.append(navItem);
  catalog.append(section);
  return { section, navItem, items };
});

const empty = element('p', 'empty-result');
const reset = element('button', 'btn btn--outline', 'Clear search');
reset.type = 'button';
empty.append(document.createTextNode('No matching examples. '), reset);
catalog.append(empty);
function filterCatalog() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let total = 0;
  for (const { section, navItem, items } of visibleGroups) {
    let count = 0;
    for (const { card, text } of items) {
      const matched = terms.every(term => text.includes(term));
      card.hidden = !matched;
      count += Number(matched);
    }
    navItem.hidden = section.hidden = !count;
    total += count;
  }
  navigation.hidden = !total;
  empty.hidden = !!total;
  status.textContent = terms.length ? `${total} matching ${total === 1 ? 'example' : 'examples'}` : `${total} examples`;
}
search.addEventListener('input', filterCatalog);
document.getElementById('catalog-search').addEventListener('submit', event => {
  event.preventDefault();
  filterCatalog();
  document.getElementById('catalog-title').focus();
});
reset.addEventListener('click', () => {
  search.value = '';
  filterCatalog();
  search.focus();
});
filterCatalog();

function selectTab(tab) {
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

catalog.addEventListener('click', event => {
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
catalog.addEventListener('keydown', event => {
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
catalog.addEventListener('input', event => {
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
catalog.addEventListener('submit', event => {
  if (event.target.method === 'dialog' || event.submitter?.formMethod === 'dialog') return;
  event.preventDefault();
  showMessage('Preview complete. No data was saved.');
});
for (const input of catalog.querySelectorAll('input[data-indeterminate]')) input.indeterminate = true;

const screens = [
  {
    title: 'Weekbook Connected',
    url: '../weekbook-connected/',
    screenshot: 'home',
    alt: 'Weekbook Home with a task requiring attention, the weekly schedule, and the featured tournament card.',
    notes: [[2.1, 16, '38 px title and 16 px supporting text'], [3, 29.4, 'Action-needed row ahead of the schedule'], [8, 63.7, 'Aligned activity rows and thin dividers'], [97, 72.5, '14 px card radius and 44 px action height']],
    more: [['schedule', 'Schedule · filters and list rows'], ['athlete', 'Athlete Details · record context and actions']],
  },
  {
    title: 'Weekbook Registration',
    url: '../weekbook-registration/',
    screenshot: 'review',
    alt: 'Weekbook Registration review with editable details, an event summary, registration steps, and an itemized payment.',
    notes: [[64, 19, 'Event context in a 14 px panel'], [62, 65.8, 'Current step marked in the progress list'], [17.5, 46.9, 'Edit link next to the details it changes'], [25.8, 84.9, '46 px orange action repeats the amount due']],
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
  const heading = element('h3', '', screen.title);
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
