// Connected page examples. All names, activities and actions stay in this gallery.
const connected = (() => {
  const paths = {
    home: 'M3 10l9-7 9 7v11h-6v-7H9v7H3Z',
    book: 'M12 6Q6 2 2 5v15q4-3 10 0 6-3 10 0V5q-4-3-10 1v14',
    controls: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7ZM13 15h4v4h-4Z',
    screens: 'M2 4h20v13H2ZM8 21h8M12 17v4',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    moon: 'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
    calendar: 'M3 5h18v16H3ZM3 10h18M7 3v4m10-4v4',
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10v.5',
    right: 'M9 5l7 7-7 7',
    left: 'M15 5l-7 7 7 7',
    arrow: 'M4 12h16M13 5l7 7-7 7',
    people: 'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 21a7 7 0 0 1 14 0m0-17a4 4 0 0 1 0 8m2 3q3 1 3 6',
    megaphone: 'M4 9h5l10-5v15L9 14H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2ZM9 9v5m-4 0 1.5 6h3l-1.4-6M22 10v3',
    message: 'M3 4h18v13H8l-5 4ZM7 9h10m-10 4h6'
  };
  function icon(name) {
    return `<svg class="wb-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  }
  const athletes = [
    ['Benji', 'Boys 16 Armour Black', '#12 · Outside hitter'],
    ['Jordan', '14 Elite Black', '#4 · Setter'],
    ['Riley', 'Girls 12 Regional', '#9 · Libero']
  ];
  const events = [
    [10, '7:30', 'Sunshine Classic', 'Orange County Convention Center', 0, 'Team tournament'],
    [10, '8:00', 'Florida Challenge', 'Game Point Event Center', 1, 'Team tournament'],
    [11, '9:00', 'Fall Skills Clinic', 'WPVC Fieldhouse', 2, 'Skills clinic']
  ];
  const announcement = `<span class="badge badge--information">${icon('megaphone')}Announcement</span>`;
  function unreadCount(count, kind = 'announcement') {
    if (!Number.isInteger(count) || count < 1) return '';
    return `<span class="unread-count">${count}<span class="sr-only"> unread ${kind}${count === 1 ? '' : 's'}</span></span>`;
  }
  const messages = [
    {
      team: 'Boys 16 Armour Black', subject: 'Sunshine Classic arrival update', body: 'Check-in is now 7:30 AM.', date: 'Yesterday',
      detail: 'Please meet your team at the west entrance of the Orange County Convention Center.', kind: 'chat', count: 0
    },
    {
      team: 'Winter Park Volleyball Club', subject: 'A new season. A team behind you.', body: 'A few useful things before we get started.', date: 'Oct 3',
      detail: 'Check your family schedule for upcoming events. Contact your coach if a check-in time changes.', kind: 'announcement', count: 1
    },
    {
      team: '14 Elite Black', subject: 'Saturday carpool', body: 'We have room for two more.', date: 'Oct 2',
      detail: 'Meet at the fieldhouse at 7 AM if you need a ride.', kind: 'chat', count: 3
    }
  ];
  // The example shares read state across reference pages until reload.
  const unread = messages.map(message => message.count);
  function announcementTotal() {
    return unread.reduce((total, count, i) => messages[i].kind === 'announcement' ? total + count : total, 0);
  }
  const headerCount = `<span data-announcement-total>${unreadCount(announcementTotal())}</span>`;
  const portrait = i => `<img class="portrait" src="../parent-portal/portraits/${athletes[i][0].toLowerCase()}.png" width="48" height="48" alt="">`;
  const forward = (id, label) => `<a class="wb-forward" href="#${id}">${label}${icon('right')}</a>`;
  const row = (id, label) => `<a class="wb-row" href="#${id}">${label}${icon('right')}</a>`;
  const back = `<a class="wb-back" href="#dashboard-priority">${icon('left')}Back to Home</a>`;
  const heading = (title, detail) => `<header class="wb-title"><h1>${title}</h1><p>${detail}</p></header>`;
  const section = (title, action = '') => `<div class="wb-section"><h2>${title}</h2>${action}</div>`;
  const dayName = day => ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][day - 5];
  function eventDialog([day, time, title, place, person, kind], i) {
    return `<dialog class="demo-dialog" id="event-${i}" aria-labelledby="event-title-${i}">
  <form method="dialog" class="demo-stack">
    <h2 id="event-title-${i}">${title}</h2>
    <p>${dayName(day)}, October ${day} · Check-in ${time} AM</p>
    <p>${place}<br>${kind}</p>
    <p class="wb-person">${portrait(person)}${athletes[person][0]} · ${athletes[person][1]}</p>
    <div class="demo-row"><button class="btn btn--outline" autofocus>Done</button></div>
  </form>
</dialog>`;
  }
  function activity([day, time, title, place, person], i, byDate = false) {
    const stamp = byDate ? `<span class="wb-date">${dayName(day).slice(0,3)}<b>${day}</b></span>` : `<span class="wb-time">${time}<br>AM</span>`;
    return `<button type="button" class="wb-event" data-dialog="event-${i}" data-person="${person}">
  ${stamp}
  <span><strong>${title}</strong><span class="wb-detail">Check-in ${time} AM · ${place}</span>
    <span class="wb-person">${portrait(person)}${athletes[person][0]} · ${athletes[person][1]}</span>
  </span>${icon('right')}
</button>`;
  }
  function messageRow({ team, subject, body, date, kind, count }, i, inbox = false) {
    const sender = kind === 'announcement'
      ? `<span class="badge-line">${announcement}${unreadCount(count)}</span><span class="wb-detail">${team}</span>`
      : `<span class="badge-line">${team}${unreadCount(count, 'chat message')}</span>`;
    const label = `<span>${sender}<span class="message-subject">${subject}</span><span class="wb-detail">${body}</span></span><span class="wb-detail">${date}</span>`;
    return inbox ? `<button type="button" class="wb-message" data-message="${i}" aria-controls="thread-${i}">${label}</button>` :
      `<a href="#inbox-and-thread?message=${i}" data-message="${i}" class="wb-message">${label}</a>`;
  }
  function refreshCounts(root) {
    for (const header of root.querySelectorAll('[data-announcement-total]')) {
      header.innerHTML = unreadCount(announcementTotal());
    }
    for (const row of root.querySelectorAll('[data-message]')) {
      const number = row.querySelector('.unread-count');
      if (number) number.hidden = !unread[row.dataset.message];
    }
  }

  const dashboard = `<div class="wb-home">
  <div class="wb-greeting">
    ${heading('Your week, Alex.', 'Less searching. More time for the moments that matter.')}
    <time datetime="2026-10-06">Tuesday, October 6<span> · 2026</span></time>
  </div>
  <div class="wb-attention">
    ${icon('info')}<div><strong>1 thing needs you</strong><span>Continue season enrollment · Jordan</span></div>
    ${forward('forms-and-overlays', 'Review')}
  </div>
  <div class="wb-week">
    <div>
      <section>
        ${section('October 5–11', forward('schedule-and-calendar','Family schedule'))}
        <div class="wb-days" role="group" aria-label="Choose a day in October">
          ${Array.from({length: 7}, (_, i) => {
            const d = i + 5;
            const count = events.filter(e => e[0] === d).length;
            return `<button type="button" aria-pressed="${d===10}" aria-label="${dayName(d)}, October ${d}, ${count} ${count===1?'event':'events'}" data-day="${d}">${dayName(d).slice(0,3)}<b>${d}</b>${count ? '<i></i>' : ''}</button>`;
          }).join('\n          ')}
        </div>
        <div aria-live="polite">
          <p class="wb-empty" hidden></p>
          <div data-date="10">
            ${activity(events[0],0)}
            ${activity(events[1],1)}
            <p class="wb-conflict">Two athletes, two venues. Benji checks in at 7:30 AM and Jordan at 8:00 AM.</p>
          </div>
          <div data-date="11" hidden>${activity(events[2],2)}</div>
        </div>
      </section>
      <section>${section('Latest messages ' + headerCount,forward('inbox-and-thread','All messages'))}
        ${messages.map((m,i)=>messageRow(m,i)).join('\n        ')}
      </section>
    </div>
    <div>
      <section class="panel--featured wb-next">
        <div>Next up · Saturday ${icon('calendar')}</div>
        <h2>Sunshine Classic</h2>
        <p>Check-in 7:30 AM</p>
        <p class="wb-detail">Benji · Boys 16 Armour Black</p>
        <p class="wb-venue">${icon('pin')}<span>Orange County Convention Center<br>Team tournament</span></p>
        <button type="button" class="btn btn--primary" data-dialog="event-0">View tournament ${icon('arrow')}</button>
      </section>
      <section>${section('Your billing',forward('payment-exceptions','Payment help'))}
        ${row('billing-switch','Show paid charges')}
        ${row('segmented-switch','Statement and transactions')}
      </section>
    </div>
  </div>
  <div class="wb-lower">
    <section>${section('Your athletes',forward('family-workspace','All athletes'))}
      <div class="wb-roster">${athletes.map(([name,team],i)=>`<a href="#family-workspace?athlete=${i}" class="wb-person">${portrait(i)}<span><strong>${name} Carter</strong><span class="wb-detail">${team}</span></span></a>`).join('\n        ')}</div>
    </section>
    <section>${section('Around the club')}
      ${row('public-and-auth','Register for an event')}
      ${row('staff-workspace','Staff workspace')}
      ${row('search-and-lists','Club teams')}
    </section>
  </div>
  ${events.map(eventDialog).join('\n')}
</div>`;

  const family = `<div class="wb-reading">
  <div class="wb-account">${back}<button class="btn btn--quiet" type="button" data-dialog="account-options">Your account</button></div>
  <dialog class="demo-dialog" id="account-options" aria-labelledby="account-title">
    <form method="dialog" class="demo-stack">
      <h2 id="account-title">Alex Carter</h2><p>Family account · Winter Park Volleyball Club</p>
      ${row('forms-and-overlays','Family contact details')}
      <div class="demo-row"><button class="btn btn--outline" autofocus>Done</button></div>
    </form>
  </dialog>
  ${heading('Your athletes', 'Winter Park Volleyball Club · 2026–27')}
  <nav class="wb-nav" aria-label="Family workspace">
    <a href="#dashboard-priority">${icon('home')}Home</a>
    <a aria-current="page" href="#family-workspace">${icon('people')}Athletes</a>
    <a href="#schedule-and-calendar">${icon('calendar')}Schedule</a>
    <a href="#inbox-and-thread">${icon('message')}<span>Messages ${headerCount}</span></a>
  </nav>
  <div class="wb-family">
    <div aria-label="Choose an athlete" role="group">
      ${athletes.map(([name,team],i)=>`<button type="button" class="wb-choice" aria-pressed="${!i}" data-pick="${i}" aria-controls="athlete-${i}">${portrait(i)}<span><strong>${name} Carter</strong><span class="wb-detail">${team}</span></span>${icon('right')}</button>`).join('\n      ')}
    </div>
    <div aria-live="polite">${athletes.map(([name,team,jersey],i)=>`
      <section id="athlete-${i}" data-profile="${i}"${i?' hidden':''}>
        <div class="wb-identity">${portrait(i)}<div><h2>${name} Carter</h2><p class="muted">${team} · 2026–27</p></div></div>
        <dl class="panel record-summary demo-grid">
          <div><dt class="muted">Season status</dt><dd>${i===1?'Enrollment in progress':'Enrolled'}</dd></div>
          <div><dt class="muted">Jersey / position</dt><dd>${jersey}</dd></div>
        </dl>
        ${section('Your next step')}
        ${i===1?row('forms-and-overlays','Continue enrollment'):''}
        <a class="wb-row" href="#schedule-and-calendar?athlete=${i}">View schedule for ${name} ${icon('right')}</a>
        ${row('search-and-lists','View teams')}
        ${i===2?'<p class="muted">Billing is available to the assigned payer.</p>':row('segmented-switch','Billing views')}
      </section>`).join('')}
    </div>
  </div>
</div>`;

  const schedule = `<div class="wb-reading wb-narrow">
  ${back}
  ${heading('Your schedule', 'Team tournaments and confirmed event registrations.')}
  <div class="wb-filter">
    <label for="activity-scope">Show activities for</label>
    <select id="activity-scope" class="input">
      <option value="">All athletes</option>
      ${athletes.map(([name],i)=>`<option value="${i}">${name} Carter</option>`).join('\n      ')}
    </select>
  </div>
  <div class="wb-section"><h2>October 5–11</h2><span class="muted" data-total role="status">3 activities</span></div>
  <div class="panel wb-agenda">
    ${events.map((event, i)=>activity(event, i, true)).join('\n    ')}
  </div>
  ${row('public-and-auth', 'Register for an event')}
  ${events.map(eventDialog).join('\n')}
</div>`;

  const inbox = `<div class="wb-reading">
  ${back}
  ${heading('Messages ' + headerCount, 'Updates from your teams and club.')}
  <div class="wb-inbox">
    <section aria-label="Conversations" class="wb-list">
      ${messages.map((m,i)=>messageRow(m,i,true)).join('\n      ')}
    </section>
    ${messages.map(({team,subject,body,date,detail,kind},i)=>`<section class="wb-thread" id="thread-${i}" aria-labelledby="subject-${i}"${i?' hidden':''}>
      <button type="button" class="wb-back" data-inbox>${icon('left')}Back to messages</button>
      ${kind === 'announcement' ? announcement : ''}
      <h2 id="subject-${i}" tabindex="-1">${subject}</h2>
      <p class="muted">${team} · ${date}</p>
      <p>${body} ${detail}</p>
      <label class="field">Reply<textarea class="input" rows="3"></textarea></label>
      <button type="button" class="btn btn--primary" data-demo="Preview only. No message was sent.">Send reply</button>
    </section>`).join('\n    ')}
  </div>
</div>`;

  function showPerson(root, key) {
    for (const b of root.querySelectorAll('[data-pick]')) b.setAttribute('aria-pressed',String(b.dataset.pick === key));
    for (const panel of root.querySelectorAll('[data-profile]')) panel.hidden = panel.dataset.profile !== key;
  }
  function showThread(root, key, focus) {
    const box = root.querySelector('.wb-inbox');
    box.classList.add('reading');
    for (const thread of box.querySelectorAll('.wb-thread')) thread.hidden = thread.id !== 'thread-' + key;
    for (const button of box.querySelectorAll('[data-message]')) {
      const current = button.dataset.message === key;
      button.setAttribute('aria-current',String(current));
    }
    unread[key] = 0;
    refreshCounts(root);
    if (focus) box.querySelector('.wb-thread:not([hidden]) h2').focus();
  }
  function wire(root) {
    const filter = root.querySelector('#activity-scope');
    const value = new URLSearchParams(location.hash.split('?')[1]);
    if (filter) {
      function update() {
        let total = 0;
        for (const item of root.querySelectorAll('[data-person]')) {
          item.hidden = !!filter.value && item.dataset.person !== filter.value;
          if (!item.hidden) total++;
        }
        root.querySelector('[data-total]').textContent = total + (total === 1 ? ' activity' : ' activities');
      }
      if (/^[0-2]$/.test(value.get('athlete'))) filter.value = value.get('athlete');
      filter.addEventListener('change', update);
      update();
    }
    const key = value.get('athlete');
    if (root.querySelector('[data-pick]') && /^[0-2]$/.test(key)) showPerson(root,key);
    const thread = value.get('message');
    if (root.querySelector('.wb-inbox')) {
      if (messages.some((_, i) => String(i) === thread)) showThread(root,thread,false);
      else root.querySelector('[data-message="0"]').setAttribute('aria-current','true');
    }
    refreshCounts(root);
    root.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.day) {
        const date = b.dataset.day;
        for (const day of root.querySelectorAll('[data-day]')) day.setAttribute('aria-pressed', String(day === b));
        for (const list of root.querySelectorAll('[data-date]')) list.hidden = list.dataset.date !== date;
        const empty = root.querySelector('.wb-empty');
        empty.hidden = !!root.querySelector('[data-date]:not([hidden])');
        empty.textContent = empty.hidden ? '' : 'No events on ' + dayName(Number(date)) + ', October ' + date + '.';
      }
      if (b.dataset.pick) showPerson(root,b.dataset.pick);
      if (b.dataset.message) showThread(root,b.dataset.message,true);
      if (b.hasAttribute('data-inbox')) {
        root.querySelector('.wb-inbox').classList.remove('reading');
        root.querySelector('[data-message][aria-current=true]').focus();
      }
    });
  }
  return { icon, announcement, unreadCount, portrait, dashboard, family, schedule, inbox, wire };
})();
