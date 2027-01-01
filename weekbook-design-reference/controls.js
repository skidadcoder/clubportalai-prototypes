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
    id: "text-fields",
    title: "Text fields",
    group: "Inputs",
    description: "Put a visible label above every field. Place help or an error directly below it.",
    rules: [
      ["Dimensions", "Use a 46 px minimum height, 8 px corners and 12 px horizontal padding. Leave 8 px between label, input and hint."],
      ["Validation", "Mark required fields. Preserve entered values, summarize errors above the form and focus the first blocking field."],
      ["Read-only", "Allow selection and copying. Disable a field only when the choice is unavailable."],
    ],
    covers: ["Text", "Email", "Number", "Textarea", "Required", "Optional", "Help text", "Invalid", "Read-only", "Disabled", "Error summary"],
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
      ["Views", "Use pressed buttons for filters that can be combined. Use a switch for one immediate, reversible setting."],
      ["Range", "Show the current numeric value and its unit beside the slider."],
    ],
    covers: ["Checkbox","Radio group","Mixed","Toggle group","Slider","Multiple selection","Segmented controls"],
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
    <input type="range" id="controls-radius" min="5" max="50" step="5" value="25">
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
    id: "billing-switch",
    title: "Switch",
    group: "Inputs",
    description: "Use a switch for an immediate, reversible setting. Show or hide the paid clinic charge below.",
    rules: [
      ["Size", "Use a 44 × 24 px track with fully rounded ends and a 20 px thumb. Make the entire label row clickable and at least 46 px tall."],
      ["State", "Move the thumb to the right and use #FF9655 when on. Use #62636A when off. Keep the label fixed and show On or Off."],
      ["Keyboard", "Tab to focus and press Space to switch. Use the shared 3 px focus outline with a 3 px gap."],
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
    <li class="demo-row-item"><span>Season tuition</span><strong class="amount">$260.00</strong><span class="badge badge--warning">Due</span></li>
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
      ["Value", "Display the current choice. Name the reason for a disabled option."],
      ["Commands", "Filter available actions as the user types and show a clear message for zero matches."],
    ],
    covers: ["Select", "Placeholder option", "Disabled option", "Datalist autocomplete", "Command search", "Commands menu"],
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
    description: "Use tabs for related views of the same record. Use a link when moving to a new destination.",
    rules: [
      ["Active tab", "Use a 3 px rust underline. Keep the selected text visible when the tab list scrolls."],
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
      { label: "Toggle group for view controls", path: "src/components/ui/toggle-group.tsx" },
      { label: "Breadcrumb", path: "src/components/ui/breadcrumb.tsx" }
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
