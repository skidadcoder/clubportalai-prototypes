// Use stable, distinct IDs for each instance, including the Foundations sample.
function viewSwitch(id, label, views) {
  const tabs = views.map(([key, name], index) => {
    const panel = id + '-' + key;
    return `    <button type="button" role="tab" id="${panel}-tab" aria-selected="${index === 0}" aria-controls="${panel}" data-tab="${panel}"${index ? ' tabindex="-1"' : ''}>${name}</button>`;
  });
  const panels = views.map(([key, , detail, value], index) => {
    const panel = id + '-' + key;
    return `  <div role="tabpanel" id="${panel}" aria-labelledby="${panel}-tab" tabindex="0"${index ? ' hidden' : ''}>
    <span>${detail}</span><strong>${value}</strong>
  </div>`;
  });
  return `<div class="view-example">
  <div class="view-switch" role="tablist" aria-label="${label}">
${tabs.join('\n')}
  </div>
${panels.join('\n')}
</div>`;
}

function billingViewSwitch(id) {
  return viewSwitch(id, 'Billing view', [
    ['statement', 'Statement', 'Season tuition', '$260.00 due'],
    ['transactions', 'Transactions', 'Skills clinic payment', '$35.00 paid'],
  ]);
}

// The same button is used in the team and player examples.
function rowActionButton(id, label) {
  return `<button class="btn btn--icon menu-trigger" type="button" aria-label="${label}"
    aria-haspopup="menu" aria-expanded="false" aria-controls="${id}-menu" popovertarget="${id}-menu" id="${id}-actions">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="8" cy="2.5" r="1.7"/><circle cx="8" cy="8" r="1.7"/><circle cx="8" cy="13.5" r="1.7"/>
    </svg>
  </button>`;
}

window.referenceControls = [
  {
    id: "buttons",
    title: "Buttons",
    group: "Actions",
    description: "Give each task one filled orange action. Name the result, such as Save team.",
    rules: [
      ["Primary", "46 px minimum height, 8 px corners, 16 px horizontal padding. Use 16 px Barlow 600 and dark text on orange."],
      ["Supporting", "Outline an alternative action. Use a quiet text button for Cancel. Use a 46 × 46 px icon button only when space is tight and label it for screen readers."],
      ["Removal", "Use a red outline to start a destructive action. Reserve solid red for the final confirmation."],
      ["Saving", "Keep the label clear and prevent duplicate submissions until the outcome is known."],
    ],
    covers: ["Primary","Secondary outline","Quiet","Destructive","Disabled","Pending","Icon","Cancel","Save","Delete","Remembered choice"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <button type="button" class="btn btn--primary" data-demo="Sample team saved.">Save team</button>
    <button type="button" class="btn btn--outline" data-demo="Sample draft saved.">Save draft</button>
    <button type="button" class="btn btn--quiet" data-demo="Sample edit canceled.">Cancel</button>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--outline" disabled>Unavailable</button>
    <button type="button" class="btn btn--primary" disabled aria-busy="true">Saving…</button>
    <button type="button" class="btn btn--icon" aria-label="Add a player" data-demo="An add player form would open.">+</button>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--danger-outline" data-dialog="remove-draft">Remove draft</button>
  </div>
  <dialog class="demo-dialog" id="remove-draft" aria-labelledby="remove-title" role="alertdialog">
    <form class="demo-stack" method="dialog">
      <h3 id="remove-title">Remove this draft?</h3>
      <p>You’ll lose the changes in this sample draft.</p>
      <div class="demo-row">
        <button class="btn btn--outline" autofocus>Keep draft</button>
        <button class="btn btn--danger" data-demo="Sample draft removed.">Remove draft</button>
      </div>
    </form>
  </dialog>
</div>`,
    source: [
      { label: "Button variants and sizes", path: "src/components/ui/button.tsx" },
      { label: "Portal treatment", path: "src/components/ui/portal-presentation.ts" }
    ]
  },
  {
    id: "links",
    title: "Links",
    group: "Actions",
    description: "Use a link for navigation and a button for an action.",
    rules: [
      ["Record access", "Use the record name as the link. If access is denied, show its name as plain text when permitted."],
      ["Destination", "Name downloads, announce new tabs and keep shareable URLs selectable."],
    ],
    covers: ["Internal record link", "Plain text for missing permission", "External destination", "Shareable link", "Download affordance"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <a href="#link-sample-record">Harbor 14 Navy</a>
    <span>Harbor 15 White <small class="muted">· no viewing access</small></span>
    <a href="https://skidadcoder.github.io/clubportalai-prototypes/weekbook-connected/" target="_blank" rel="noopener">Open Weekbook example <span class="muted">(new tab)</span></a>
    <a href="data:text/plain;charset=utf-8,Harbor%2014%20Navy%20practice%20schedule%20example" download="harbor-practice-example.txt">Download sample schedule</a>
  </div>
  <div class="field" id="link-sample-record">
    <label for="controls-share-url">Shareable team link</label>
    <input class="input" id="controls-share-url" value="https://club.example/teams/harbor-14-navy" readonly>
    <small class="muted">Read-only sample URL. For a restricted view, send the link only to people who have access.</small>
  </div>
</div>`,
    source: [
      { label: "Internal link", path: "src/components/common/InternalLink.tsx" },
      { label: "Shareable link", path: "src/components/common/ShareableLink.tsx" }
    ]
  },
  {
    id: "vertical-ellipsis",
    title: "Vertical ellipsis menu",
    group: "Actions",
    description: "Use the three dots for secondary actions on one row or card. Keep the main action visible.",
    rules: [
      ["Placement", "Pin the button 8 px from the card’s top and right inner edges, even when the title wraps. Leave at least 12 px between the title and button. In a table, use the rightmost column."],
      ["Access", "Show only permitted actions. Hide the button when none are available."],
      ["Button", "Center a 16 px vertical ellipsis in a 46 × 46 px button with 8 px corners. Name the record in the accessible label, such as “Team actions for 14U Silver”."],
      ["Menu", "Align the right edges with a 4 px gap. Use a 208 px panel with 14 px corners, 8 px padding and 46 px rows. Open above when space below is tight."],
      ["Order", "Use short verb labels. Separate Archive or Delete at the bottom, color it red and ask for confirmation in a centered dialog."],
      ["Keyboard", "Enter or Space opens the menu. Use ↑ and ↓ to move, then Enter to choose. Escape closes the menu and returns focus to the button."],
    ],
    covers: ["Vertical ellipsis menu", "⋮", "Kebab menu", "More actions", "MoreVertical", "EllipsisVertical", "Three dots", "Three-dot menu", "3 dots", "Overflow menu", "Row actions", "Card actions", "Team actions", "Dropdown menu", "Edit team", "Archive team"],
    preview: String.raw`
<section class="panel action-card team-example" aria-labelledby="sample-team-name">
  <div class="team-heading">
    <div class="demo-row">
      <h3 id="sample-team-name">14U Silver</h3>
      <span class="badge badge--success" data-team-status>Active</span>
    </div>
    <p class="muted">Spring 2027 · Coach Sam Rivera</p>
  </div>
  ${rowActionButton('team', 'Team actions for 14U Silver')}
  <div class="action-menu" id="team-menu" popover role="menu" aria-labelledby="team-actions">
    <button type="button" role="menuitem" tabindex="-1" data-dialog="edit-sample-team">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 14l1-4L11.5 1.5l3 3L6 13zM9.5 3.5l3 3"/>
      </svg>
      Edit team
    </button>
    <div role="separator"></div>
    <button type="button" role="menuitem" tabindex="-1" data-dialog="archive-sample-team" class="menu-danger">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
        <path d="M1 2h14v3H1zM2.5 5v9h11V5M6 8h4"/>
      </svg>
      Archive team
    </button>
  </div>
  <button type="button" class="btn btn--quiet" data-reset-team hidden>Reset example</button>
  <dialog class="demo-dialog" id="edit-sample-team" aria-labelledby="edit-team-title">
    <form method="dialog" class="demo-stack">
      <h3 id="edit-team-title">Edit team</h3>
      <label class="field">Team name (required)
        <input class="input" name="team" maxlength="60" required pattern=".*\S.*" value="14U Silver" autofocus>
      </label>
      <div class="demo-row">
        <button class="btn btn--quiet" type="button" data-cancel-edit>Cancel</button>
        <button class="btn btn--primary" value="save">Save changes</button>
      </div>
    </form>
  </dialog>
  <dialog class="demo-dialog" id="archive-sample-team" role="alertdialog" aria-labelledby="archive-team-title" aria-describedby="archive-team-note">
    <form method="dialog" class="demo-stack">
      <h3 id="archive-team-title">Archive <span data-team-name>14U Silver</span>?</h3>
      <p id="archive-team-note">Archiving hides this team from active season views. Its roster, staff assignments and schedule stay intact.</p>
      <div class="demo-row">
        <button class="btn btn--outline" value="cancel" autofocus>Keep team</button>
        <button class="btn btn--danger" value="archive">Archive team</button>
      </div>
    </form>
  </dialog>
</section>`,
    source: [
      { label: "Team card", path: "src/components/teams/TeamCard.tsx" },
      { label: "Player registration actions", path: "src/components/players/PlayerOverviewRegistrations.tsx" },
      { label: "Shared dropdown menu", path: "src/components/ui/dropdown-menu.tsx" },
    ]
  },
  {
    id: "text-fields",
    title: "Text fields",
    group: "Inputs",
    description: "Put a visible label above every field. Place help or an error directly below it.",
    rules: [
      ["Dimensions", "Use a 46 px minimum height, 8 px corners and 12 px horizontal padding. Leave 8 px between label, input and hint."],
      ["Field states", "Keep read-only fills unchanged. Use a red outline for an invalid field. Skip disabled fields when tabbing."],
      ["Validation", "Mark required fields. Preserve entered values, summarize errors above the form and focus the first blocking field."],
      ["Read-only", "Allow selection and copying. Disable a field only when the choice is unavailable."],
    ],
    covers: ["Text", "Email", "Number", "Textarea", "Required", "Optional", "Help text", "Invalid", "Read-only", "Disabled", "Error summary", "Text field focus", "Highlight"],
    preview: String.raw`
<div class="demo-stack">
  <div class="notice notice--danger" role="status">Check the team name before saving. <a href="#controls-team-name">Go to team name</a>.</div>
  <div class="demo-grid">
    <div class="field">
      <label for="controls-team-name">Team name (required)</label>
      <input class="input" id="controls-team-name" required aria-invalid="true" aria-describedby="controls-name-error" value="Harbor">
      <small id="controls-name-error" class="field-error">Choose a unique team name. Harbor is already used.</small>
    </div>
    <div class="field">
      <label for="controls-coach-email">Coach email</label>
      <input class="input" id="controls-coach-email" type="email" autocomplete="off" aria-describedby="controls-coach-help" placeholder="coach@example.test">
      <small id="controls-coach-help" class="muted">The club uses this for schedule updates.</small>
    </div>
    <div class="field">
      <label for="controls-player-limit">Player limit</label>
      <input class="input" id="controls-player-limit" type="number" min="1" max="30" value="14">
    </div>
    <div class="field">
      <label for="controls-registered-club">Registered club (read-only)</label>
      <input class="input" id="controls-registered-club" value="Harbor Volleyball" readonly>
    </div>
    <div class="field">
      <label for="controls-team-notes">Notes (optional)</label>
      <textarea class="input" id="controls-team-notes" rows="3" placeholder="Add context for staff"></textarea>
    </div>
    <div class="field">
      <label for="controls-unavailable-code">Import code</label>
      <input class="input" id="controls-unavailable-code" value="Available after approval" disabled>
    </div>
  </div>
</div>`,
    source: [
      { label: "Text input", path: "src/components/ui/input.tsx" },
      { label: "Textarea", path: "src/components/ui/textarea.tsx" },
      { label: "Label", path: "src/components/ui/label.tsx" },
      { label: "Form field helpers", path: "src/components/ui/form.tsx" },
      { label: "Form error summary", path: "src/components/common/FormErrorSummary.tsx" }
    ]
  },
  {
    id: "choices",
    title: "Choices and toggles",
    group: "Inputs",
    description: "Use checkboxes for independent form choices and radio buttons for one choice within a group.",
    rules: [
      ["Selection", "Use a 20 px control in a labeled row at least 46 px tall. Show a mixed state when only part of a group is selected."],
      ["Focus target", "Highlight the whole checkbox or radio label, the slider area or the individual filter button. Keep the current value visible."],
      ["Filters", "Use separate pressed buttons when people can combine filters. Use a segmented switch to show one view at a time."],
      ["Range", "Show the current numeric value and its unit beside the slider."],
    ],
    covers: ["Checkbox","Radio group","Mixed","Toggle group","Slider","Multiple selection"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-grid">
    <fieldset class="demo-inset">
      <legend>Invite families</legend>
      <label class="demo-row"><input type="checkbox" data-indeterminate> Select all eligible families</label>
      <label class="demo-row"><input type="checkbox" checked> North group</label>
      <label class="demo-row"><input type="checkbox"> South group</label>
      <label class="demo-row"><input type="checkbox" disabled> Archived group</label>
    </fieldset>
    <fieldset class="demo-inset">
      <legend>Practice format</legend>
      <label class="demo-row"><input type="radio" name="controls-format" checked> Team practice</label>
      <label class="demo-row"><input type="radio" name="controls-format"> Open gym</label>
      <label class="demo-row"><input type="radio" name="controls-format" disabled> Private lesson (unavailable)</label>
    </fieldset>
  </div>
  <div class="demo-row" role="group" aria-label="Calendar overlays">
    <button type="button" class="btn btn--outline" aria-pressed="true" data-toggle>Practices</button>
    <button type="button" class="btn btn--outline" aria-pressed="false" data-toggle>Matches</button>
    <button type="button" class="btn btn--outline" aria-pressed="false" data-toggle>Reminders</button>
  </div>
  <div class="field">
    <label for="controls-radius">Search radius · <output for="controls-radius">25</output> miles</label>
    <div class="range-control">
      <input type="range" id="controls-radius" min="5" max="50" step="5" value="25">
    </div>
  </div>
</div>`,
    source: [
      { label: "Checkbox", path: "src/components/ui/checkbox.tsx" },
      { label: "Radio group", path: "src/components/ui/radio-group.tsx" },
      { label: "Toggle", path: "src/components/ui/toggle.tsx" },
      { label: "Toggle group", path: "src/components/ui/toggle-group.tsx" },
      { label: "Slider", path: "src/components/ui/slider.tsx" }
    ]
  },
  {
    id: "segmented-switch",
    title: "Segmented switch",
    group: "Inputs",
    description: "Choose one view at a time. Only the content below the switch changes.",
    rules: [
      ["When to use", "Switch between two or more views inside a section. Use underlined tabs for the main sections of a record. Use an on/off switch for one setting."],
      ["Track", "Use the segmented track color (#EBEBE8 in light mode, #151619 in dark mode) with a 1 px border, 14 px corners, 4 px padding and 4 px between options."],
      ["Options", "Use equal widths, 48 px height, 8 px corners and 16 px Barlow. Mark the selection with a checkmark, 600 weight and a raised surface (#FFFFFF in light mode, #373940 in dark mode). Use 400 for the other labels."],
      ["More options", "Add one tab and matching panel per view. Always keep one selected. If the longest label and checkmark cannot fit on one line, use a labeled select."],
      ["Keyboard", "Tab highlights the selected option. Keep its checkmark visible. Left and Right switch views. Home and End select the first and last options."],
    ],
    covers: ["Segmented controls", "Segmented buttons", "View switcher", "Toggle group", "Billing", "Statement", "Transactions", "Two options", "Multiple options", "Schedule", "Day week month"],
    preview: `<div class="demo-grid view-examples">
  <section class="demo-stack">
    <h3>Billing</h3>
${billingViewSwitch('billing').replace(/^/gm, '    ')}
  </section>
  <section class="demo-stack">
    <h3>Schedule</h3>
${viewSwitch('schedule', 'Schedule view', [
  ['day', 'Day', 'Thursday, March 12', '1 practice'],
  ['week', 'Week', 'March 8–14', '3 events'],
  ['month', 'Month', 'March', '12 events'],
]).replace(/^/gm, '    ')}
  </section>
</div>`,
    source: [
      { label: "Player billing views", path: "src/pages/org/PlayerBillingStatement.tsx" },
      { label: "Billing styles", path: "src/components/finance/player-billing.css" },
      { label: "App Tabs component", path: "src/components/ui/tabs.tsx" },
    ]
  },
  {
    id: "billing-switch",
    title: "On/off switch",
    group: "Inputs",
    description: "Turn one reversible setting on or off immediately. Try showing or hiding the paid clinic charge below.",
    rules: [
      ["Size", "Use a 44 × 24 px track with fully rounded ends and a 20 px thumb. Make the entire label row clickable and at least 46 px tall."],
      ["State", "Move the thumb to the right and use #FF9655 when on. Use the muted color when off (#62636A in light mode, #B8BAC2 in dark mode). Keep the label fixed and show On or Off."],
      ["Keyboard", "Tab highlights the whole label row. Keep the track color and thumb position unchanged until Space switches the setting."],
      ["Commitment", "Use a checkbox for consent submitted with a form. For payment authorization, show a separate review and confirmation."],
    ],
    covers: ["Billing","Switch","Immediate preference","On off","Disabled switch","Paid charges","Keyboard focus"],
    preview: String.raw`
<section class="charges demo-stack" aria-label="Sample billing">
  <div class="demo-heading">
    <h3>Charges</h3>
    <label class="setting">
      <span id="billing-paid-label">Show paid charges</span>
      <input class="switch" type="checkbox" role="switch" aria-labelledby="billing-paid-label" data-billing-display checked>
      <span class="switch-state" aria-hidden="true"><span>Off</span><span>On</span></span>
    </label>
  </div>
  <ul class="demo-list" aria-label="Charges for Avery Lane">
    <li class="demo-row-item"><span>Season tuition</span><strong class="amount">$260.00</strong><span class="badge badge--attention">Due</span></li>
    <li class="demo-row-item" data-settled><span>Skills clinic</span><strong class="amount">$35.00</strong><span class="badge badge--success">Paid</span></li>
  </ul>
  <details>
    <summary>Read-only state</summary>
    <label class="setting">
      <span><strong id="locked-label">Show paid charges</strong><small class="muted" id="locked-help">This sample view always includes paid charges.</small></span>
      <input class="switch" type="checkbox" role="switch" aria-labelledby="locked-label" aria-describedby="locked-help" checked disabled>
      <span class="switch-state" aria-hidden="true"><span>Off</span><span>On</span></span>
    </label>
  </details>
</section>`,
    source: [
      { label: "App Switch component", path: "src/components/ui/switch.tsx" },
      { label: "Interaction standards", path: "docs/domain/product.md#interaction-standards" }
    ]
  },
  {
    id: "selects",
    title: "Selects and search",
    group: "Inputs",
    description: "Use a select for a short, fixed set. Use a searchable picker when users need to find an item by name.",
    rules: [
      ["Value", "Display the current choice. Name the reason for a disabled option. Highlight the focused field and let the browser style the open list."],
      ["Commands", "Filter available actions as the user types and show a clear message for zero matches."],
    ],
    covers: ["Select", "Dropdown", "Placeholder option", "Disabled option", "Datalist autocomplete", "Command search", "Commands menu"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-grid">
    <div class="field">
      <label for="controls-season">Season</label>
      <select class="input" id="controls-season">
        <option value="">Choose a season</option>
        <option selected>2026–27</option>
        <option>2025–26</option>
        <option disabled>2024–25 (archived)</option>
      </select>
    </div>
    <div class="field">
      <label for="controls-venue">Search or enter a venue</label>
      <input class="input" id="controls-venue" list="controls-venues" placeholder="Start typing">
      <datalist id="controls-venues">
        <option value="Harbor Fieldhouse"></option>
        <option value="Riverside Sports Centre"></option>
        <option value="West Court"></option>
      </datalist>
    </div>
  </div>
  <details class="demo-inset">
    <summary>Find a command</summary>
    <div class="field">
      <label for="controls-command-search">Search commands</label>
      <input class="input" id="controls-command-search" type="search" placeholder="e.g. schedule" data-filter="#controls-command-results">
    </div>
    <div id="controls-command-results" class="demo-row">
      <button class="btn btn--quiet" type="button" data-filter-item data-demo="The schedule would open.">Open schedule</button>
      <button class="btn btn--quiet" type="button" data-filter-item data-demo="A team form would open.">Add a team</button>
      <button class="btn btn--quiet" type="button" data-filter-item data-demo="An invite form would open.">Invite a coach</button>
      <small class="muted" data-filter-empty hidden>No commands match.</small>
    </div>
  </details>
</div>`,
    source: [
      { label: "Select", path: "src/components/ui/select.tsx" },
      { label: "Command", path: "src/components/ui/command.tsx" },
      { label: "Popover", path: "src/components/ui/popover.tsx" },
      { label: "Search with results and feedback", path: "src/components/common/DirectorySearchPanel.tsx" }
    ]
  },
  {
    id: "calendar-otp",
    title: "Date and time",
    group: "Inputs",
    description: "Keep date and time together. Include the time zone in the label when people may be in different locations.",
    rules: [
      ["Day selection", "Keep the displayed date and chosen day synchronized. Explain why a date is unavailable."],
      ["Pickers", "Highlight the date or time field as a whole. Let the device style the native picker."],
      ["Mobile", "Stack the fields and keep their labels visible. Use a native date or time input for direct entry."],
    ],
    covers: ["Date picker","Time picker","Calendar","Day","Unavailable dates"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-grid">
    <div class="field">
      <label for="controls-practice-date">Practice date</label>
      <input class="input" id="controls-practice-date" type="date" value="2027-03-11" min="2027-03-08" max="2027-03-12" aria-describedby="practice-day-status">
    </div>
    <div class="field">
      <label for="controls-practice-time">Start time (Eastern)</label>
      <input class="input" id="controls-practice-time" type="time" value="18:00">
    </div>
  </div>
  <fieldset class="demo-inset">
    <legend>Available days · March 8–12</legend>
    <div class="demo-row">
      <label><input type="radio" name="controls-calendar-day"> Mon 8</label>
      <label><input type="radio" name="controls-calendar-day"> Tue 9</label>
      <label><input type="radio" name="controls-calendar-day" disabled> Wed 10 (full)</label>
      <label><input type="radio" name="controls-calendar-day" checked> Thu 11</label>
      <label><input type="radio" name="controls-calendar-day"> Fri 12</label>
    </div>
    <small id="practice-day-status" role="status"></small>
  </fieldset>
</div>`,
    source: [
      { label: "Calendar", path: "src/components/ui/calendar.tsx" },
      { label: "Input", path: "src/components/ui/input.tsx" }
    ]
  },
  {
    id: "one-time-code",
    title: "One-time code",
    group: "Inputs",
    description: "Use one labeled input so the entire code can be pasted at once.",
    rules: [
      ["Entry", "Keep leading zeros. Show a numeric keyboard and allow pasting the full code."],
      ["Recovery", "Explain invalid or expired codes inline. Keep the request for a new code next to the field."]
    ],
    covers: ["OTP", "Verification", "Login", "Sign-in", "Resend"],
    preview: String.raw`
<div class="demo-stack">
  <div class="field">
    <label for="controls-otp">Six-digit example code</label>
    <input class="input" id="controls-otp" type="text" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="off" aria-describedby="controls-otp-help" placeholder="000000">
    <small id="controls-otp-help" class="muted">Use any six digits in this example.</small>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--quiet" data-demo="A fresh example code would be requested.">Request a new code</button>
  </div>
</div>`,
    source: [
      { label: "One-time code input", path: "src/components/ui/input-otp.tsx" }
    ]
  },
  {
    id: "amounts",
    title: "Money and totals",
    group: "Inputs",
    description: "Show currency with every amount. Keep the payable total beside the action it affects.",
    rules: [
      ["Entry", "Place the currency symbol inside the field and label the currency in words. Accept decimals and keep invalid input available to correct."],
      ["Display", "Use two decimal places and line up the digits at the right. Label credits explicitly and distinguish previous payments from the balance due."]
    ],
    covers: ["Finance", "Amount", "Currency", "USD", "Payment field", "Credit", "Balance", "Price"],
    preview: String.raw`
<div class="demo-grid">
  <label class="field">Payment amount (USD)
    <span class="amount-field"><span aria-hidden="true">$</span>
      <input type="text" inputmode="decimal" class="input amount" value="35.00">
    </span>
  </label>
  <dl class="amount">
    <div class="demo-row-item"><dt>Clinic fee</dt><dd>$50.00</dd></div>
    <div class="demo-row-item"><dt>Credit applied</dt><dd>−$15.00</dd></div>
    <div class="demo-row-item"><dt><strong>Due today</strong></dt><dd><strong>$35.00</strong></dd></div>
  </dl>
</div>`,
    source: [{ label: "Payment fields", path: "src/components/finance/ObligationPaymentFields.tsx" }]
  },
  {
    id: "file-input",
    title: "Files and imports",
    group: "Inputs",
    description: "Name the expected format before selection. Confirm the chosen file before importing.",
    rules: [
      ["Selection", "Keep a labeled file picker available to keyboard users. Show the chosen filename and a way to clear it."],
      ["Import", "Show the affected rows and validation issues before committing. Keep failed rows available for correction."]
    ],
    covers: ["Upload", "File picker", "CSV", "Attachments", "Documents", "Import"],
    preview: String.raw`
<div class="demo-stack">
  <label class="field">Roster CSV
    <input type="file" class="input" accept=".csv,text/csv" aria-describedby="file-hint" id="sample-csv">
    <small class="muted" id="file-hint">Use a sample CSV. This preview only displays the file name.</small>
  </label>
  <button type="button" class="btn btn--outline" data-clear-file="sample-csv">Clear file</button>
</div>`,
    source: [
      { label: "CSV uploader", path: "src/components/staff/CsvUploader.tsx" },
      { label: "Documents", path: "src/pages/org/DocumentsPage.tsx" }
    ]
  },
  {
    id: "directory-controls",
    title: "Directory search",
    group: "Inputs",
    description: "Keep search and a single filter visible above the results. Update the count and list together.",
    rules: [
      ["Reset", "Clear all removes the query and the active filter. Keep both available when there are no matches."],
      ["Results", "Apply filters to the full directory. Separate an empty result from a failed search or a list that has never had any records."],
    ],
    covers: ["Search","Filters","Clear all","Results","Directory","No matches"],
    preview: String.raw`
<section class="demo-stack" data-directory>
  <div class="demo-row">
    <label class="field">Search players
      <input class="input" type="search" placeholder="Name or team">
    </label>
    <label class="field">Team
      <select class="input">
        <option value="">All teams</option>
        <option>Harbor 14 Navy</option>
        <option>Harbor 15 White</option>
      </select>
    </label>
  </div>
  <div class="demo-heading">
    <span role="status" data-count>3 players</span>
    <button type="button" class="btn btn--quiet" data-clear>Clear all</button>
  </div>
  <ul class="demo-list">
    <li class="demo-row-item" data-team="Harbor 14 Navy">Morgan Reed <span class="muted">Harbor 14 Navy</span></li>
    <li class="demo-row-item" data-team="Harbor 15 White">Casey Hale <span class="muted">Harbor 15 White</span></li>
    <li class="demo-row-item" data-team="Harbor 14 Navy">Jordan Kim <span class="muted">Harbor 14 Navy</span></li>
  </ul>
  <p data-empty hidden>No players match these filters. Clear all to see the full directory.</p>
</section>`,
    source: [
      { label: "Directory search panel", path: "src/components/common/DirectorySearchPanel.tsx" },
      { label: "Result avatar", path: "src/components/common/DirectoryResultAvatar.tsx" },
      { label: "Search and filters contract", path: "docs/domain/product.md#interaction-standards" }
    ]
  },
  {
    id: "tabs",
    title: "Tabs",
    group: "Navigation",
    description: "Use underlined tabs for the main sections of a record. Use a segmented switch for views inside one section.",
    rules: [
      ["Active tab", "Use a 3 px underline in the link color. Keep the selected text visible when the tab list scrolls."],
      ["Keyboard", "Use Left and Right to change tabs. Home and End select the first and last available tabs."],
    ],
    covers: ["Active tab", "Tab panel", "Disabled tab", "Page versus tab hierarchy"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row" role="tablist" aria-label="Athlete record sections">
    <button id="controls-tab-overview" type="button" class="btn btn--outline" role="tab" aria-selected="true" aria-controls="controls-panel-overview" data-tab="controls-panel-overview">Overview</button>
    <button id="controls-tab-participation" type="button" class="btn btn--outline" role="tab" aria-selected="false" aria-controls="controls-panel-participation" data-tab="controls-panel-participation" tabindex="-1">Participation</button>
    <button id="controls-tab-notes" type="button" class="btn btn--outline" role="tab" aria-selected="false" aria-controls="controls-panel-notes" data-tab="controls-panel-notes" tabindex="-1">Notes</button>
    <button id="controls-tab-activity" type="button" class="btn btn--outline" role="tab" aria-selected="false" aria-controls="controls-panel-activity" tabindex="-1" disabled>Activity</button>
  </div>
  <div class="panel" id="controls-panel-overview" role="tabpanel" aria-labelledby="controls-tab-overview">Morgan Reed · Harbor 14 Navy</div>
  <div class="panel" id="controls-panel-participation" role="tabpanel" aria-labelledby="controls-tab-participation" hidden>Next practice · Thursday at 6:00 PM</div>
  <div class="panel" id="controls-panel-notes" role="tabpanel" aria-labelledby="controls-tab-notes" hidden>No staff notes yet.</div>
  <div class="panel" id="controls-panel-activity" role="tabpanel" aria-labelledby="controls-tab-activity" hidden>Activity history is unavailable.</div>
</div>`,
    source: [
      { label: "Tabs", path: "src/components/ui/tabs.tsx" },
    ]
  },
  {
    id: "breadcrumbs-pagination",
    title: "Breadcrumbs and pages",
    group: "Navigation",
    description: "Use breadcrumbs for location. Show the current result range beside page controls.",
    rules: [
      ["Location", "Link each available ancestor. Mark the current destination with plain text."],
      ["Paging", "Keep the count accurate after filtering and reset the page when the filter changes. Disable unavailable directions."],
    ],
    covers: ["Breadcrumb ancestry", "Current page", "Previous/next", "Disabled previous", "Result count", "Pagination overflow"],
    preview: String.raw`
<div class="demo-stack">
  <nav class="demo-row" aria-label="Breadcrumb">
    <a href="#staff-workspace">Club admin</a><span aria-hidden="true">/</span>
    <a href="#search-and-lists">Teams</a><span aria-hidden="true">/</span>
    <span aria-current="page">Harbor 14 Navy</span>
  </nav>
  <nav class="demo-row" aria-label="Team directory pages" data-paging>
    <button type="button" class="btn btn--outline" data-step="-1" disabled>Previous</button>
    <span role="status">1–10 of 26 teams · Page 1 of 3</span>
    <button type="button" class="btn btn--outline" data-step="1">Next</button>
  </nav>
</div>`,
    source: [
      { label: "Breadcrumb", path: "src/components/ui/breadcrumb.tsx" },
      { label: "Page breadcrumb", path: "src/components/common/PageBreadcrumb.tsx" },
      { label: "Pagination", path: "src/components/ui/pagination.tsx" }
    ]
  },
  {
    id: "navigation-menus",
    title: "Navigation",
    group: "Navigation",
    description: "Keep destinations in a consistent order. Use persistent navigation on wide screens and an inline menu on phones.",
    rules: [
      ["Current location", "Mark the active destination in text and with aria-current. Keep account controls separate from page actions."],
      ["Commands", "Keep page tools together. Collapse secondary actions behind a labeled menu."],
    ],
    covers: ["Main navigation", "Current destination", "Sidebar", "Navigation menu", "Menu bar", "Narrow navigation disclosure", "Theme control reference"],
    preview: String.raw`
<div class="demo-stack">
  <nav class="demo-row" aria-label="Workspace">
    <strong aria-current="page">Overview</strong>
    <a href="#search-and-lists">Teams</a>
    <a href="#schedule-and-calendar">Schedule</a>
    <a href="#inbox-and-thread">Messages</a>
  </nav>
  <details class="demo-inset">
    <summary>Schedule tools</summary>
    <div class="demo-row">
      <button type="button" class="btn btn--outline" data-demo="Sample schedule refreshed.">Refresh schedule</button>
      <button type="button" class="btn btn--quiet" data-demo="An export would be prepared.">Export schedule</button>
    </div>
  </details>
</div>`,
    source: [
      { label: "Navigation menu", path: "src/components/ui/navigation-menu.tsx" },
      { label: "Sidebar", path: "src/components/ui/sidebar.tsx" },
      { label: "Menu bar", path: "src/components/ui/menubar.tsx" },
      { label: "Theme toggle", path: "src/components/common/ThemeToggle.tsx" }
    ]
  },
  {
    id: "identity-and-next-steps",
    title: "Identity and next steps",
    group: "Navigation",
    description: "Anchor the page with the club mark and keep the next available action visible.",
    rules: [
      ["Identity", "Use a 40 px high club mark with its natural proportions and the club name as alternative text. Fall back to the club name."],
      ["Availability", "Explain when an unavailable feature opens. List the actions people can take now."],
    ],
    covers: ["Logo","Brand","Availability","Coming soon","Next steps"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row" aria-label="Club identity">
    <img src="https://skidadcoder.github.io/clubportalai-prototypes/weekbook-registration/assets/wpvc.png" alt="Winter Park Volleyball Club" width="142" height="40">
    <strong>Family portal</strong>
  </div>
  <div class="demo-stack">
    <section class="panel" aria-labelledby="controls-planned-title">
      <span class="badge">Planned feature</span>
      <h3 id="controls-planned-title" class="demo-title">Volunteer shifts</h3>
      <p>Shift sign-up will open when the club posts its tournament schedule.</p>
      <a href="#controls-related-next-steps">See what you can do now</a>
    </section>
    <section class="panel" id="controls-related-next-steps" aria-labelledby="controls-next-steps-title">
      <h3 id="controls-next-steps-title" class="demo-title">What happens next?</h3>
      <ol>
        <li>Check practice times in your family schedule.</li>
        <li>Watch for an announcement when volunteer sign-up opens.</li>
      </ol>
    </section>
  </div>
</div>`,
    source: [
      { label: "Brand logo", path: "src/components/common/BrandLogo.tsx" },
      { label: "Coming soon page", path: "src/components/common/ComingSoonPage.tsx" },
      { label: "What happens next panel", path: "src/components/common/WhatHappensNextPanel.tsx" },
      { label: "Public brand shell", path: "src/layouts/PublicThemeLayout.tsx" }
    ]
  }
];
