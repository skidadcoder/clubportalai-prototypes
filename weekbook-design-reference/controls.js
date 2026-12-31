window.referenceControls = [
  {
    id: "buttons",
    title: "Buttons and action hierarchy",
    group: "Actions",
    description: "Give the next action a filled primary button. Use secondary, outline, or quiet actions for alternatives. Use destructive styling only for consequences the label names. Tab through the Weekbook examples for focus states. The existing app Button supports 36 px small, 40 px regular, 44 px large, and a 40 × 40 px icon size.",
    covers: ["Primary", "Secondary", "Outline", "Quiet", "Destructive", "Destructive outline", "Remembered choice", "Disabled", "Pending", "Icon button", "Link variant", "Small, regular, large and icon sizes"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <button type="button" class="btn btn--primary" data-demo="Team saved in this example.">Save team</button>
    <button type="button" class="btn btn--secondary" data-demo="Draft saved in this example.">Save draft</button>
    <button type="button" class="btn btn--outline" data-demo="Preview opened.">Preview</button>
    <button type="button" class="btn btn--quiet" data-demo="Changes discarded in this example.">Cancel</button>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--danger" data-demo="A permanent removal would require confirmation.">Remove player</button>
    <button type="button" class="btn btn--outline btn--danger-outline" data-demo="A move to archive would require confirmation.">Archive team</button>
    <button type="button" class="btn btn--secondary" data-demo="An existing family contact would be reused.">Use saved contact</button>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--primary" disabled>Save team</button>
    <button type="button" class="btn btn--primary" disabled aria-busy="true">Saving…</button>
    <button type="button" class="btn btn--outline" aria-label="Add a player" data-demo="An add player form would open."><span aria-hidden="true">+</span></button>
    <a href="#action-schedule" class="btn btn--quiet">Jump to schedule note</a>
  </div>
  <small id="action-schedule" class="muted">Use a link when the destination is known.</small>
</div>`,
    source: [
      { label: "Button variants and sizes", path: "src/components/ui/button.tsx" },
      { label: "Portal treatment", path: "src/components/ui/portal-presentation.ts" }
    ]
  },
  {
    id: "links",
    title: "Links and shareable destinations",
    group: "Actions",
    description: "Use an internal link for a known record the viewer can open. Show the name as plain text when permission is absent. Keep external destinations and downloads explicit. Use a button for an action that changes state.",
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
    title: "Text fields and validation",
    group: "Inputs",
    description: "Keep the label visible and place help beside the field. Surface a form summary plus the specific field error for multi-field errors. Preserve input while saving or retrying. Editable fields need different treatment from read-only data and unavailable actions.",
    covers: ["Text", "Email", "Number", "Textarea", "Required", "Optional", "Help text", "Invalid", "Read-only", "Disabled", "Error summary"],
    preview: String.raw`
<div class="demo-stack">
  <div class="notice" role="status">Check the team name before saving. <a href="#controls-team-name">Go to team name</a>.</div>
  <div class="demo-grid">
    <div class="field">
      <label for="controls-team-name">Team name (required)</label>
      <input class="input" id="controls-team-name" required aria-invalid="true" aria-describedby="controls-name-error" value="Harbor">
      <small id="controls-name-error" class="field-error">Choose a unique team name. Harbor is already used.</small>
    </div>
    <div class="field">
      <label for="controls-coach-email">Coach email</label>
      <input class="input" id="controls-coach-email" type="email" autocomplete="email" aria-describedby="controls-coach-help" placeholder="coach@example.test">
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
    title: "Checkboxes, radio buttons, switches, and toggles",
    group: "Inputs",
    description: "Use checkboxes for independent choices, radio buttons for one choice in a group, and switches for settings that take effect immediately. Use toggle buttons to switch a display or view, with the selected state conveyed visually and to assistive technology.",
    covers: ["Checkbox off/on/mixed/disabled", "Exclusive radio group", "Immediate switch", "Pressed toggle", "Segmented toggle group", "Slider"],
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
  <label class="billing-switch">
    <span>Send schedule updates</span>
    <input class="billing-switch__input" type="checkbox" role="switch" checked>
    <span class="billing-switch__track" aria-hidden="true"></span>
  </label>
  <div class="demo-row" role="group" aria-label="Calendar overlays">
    <button type="button" class="btn btn--outline" aria-pressed="true" data-toggle>Practices</button>
    <button type="button" class="btn btn--outline" aria-pressed="false" data-toggle>Matches</button>
    <button type="button" class="btn btn--outline" aria-pressed="false" data-toggle>Reminders</button>
  </div>
  <div class="field">
    <label for="controls-radius">Search radius in miles</label>
    <input type="range" id="controls-radius" min="5" max="50" step="5" value="25">
  </div>
</div>`,
    source: [
      { label: "Checkbox", path: "src/components/ui/checkbox.tsx" },
      { label: "Radio group", path: "src/components/ui/radio-group.tsx" },
      { label: "Switch", path: "src/components/ui/switch.tsx" },
      { label: "Toggle", path: "src/components/ui/toggle.tsx" },
      { label: "Toggle group", path: "src/components/ui/toggle-group.tsx" },
      { label: "Slider", path: "src/components/ui/slider.tsx" }
    ]
  },
  {
    id: "billing-switch",
    title: "Billing switch",
    group: "Inputs",
    description: "Use Account Billing V4’s orange and focus outline with the app’s 44 × 24 px switch. This example shows or hides paid charges in a fictional billing view.",
    covers: ["Billing display preference", "Switch on and off", "Disabled switch", "Keyboard focus", "46 px minimum touch row"],
    preview: String.raw`
<section class="panel demo-stack billing-switch-preview" aria-label="Billing display example">
  <h3 class="demo-title">Charges</h3>
  <label class="billing-switch">
    <span>
      <strong id="billing-paid-label">Show paid charges</strong>
      <small class="muted" id="billing-paid-help">Include settled charges in this view.</small>
    </span>
    <input class="billing-switch__input" type="checkbox" role="switch" aria-labelledby="billing-paid-label" aria-describedby="billing-paid-help" data-billing-display>
    <span class="billing-switch__track" aria-hidden="true"></span>
    <span class="billing-switch__state" aria-hidden="true"><span>Off</span><span>On</span></span>
  </label>
  <ul class="demo-list" aria-label="Sample charges">
    <li class="demo-row-item"><span>Season tuition</span><span class="badge">Due</span></li>
    <li class="demo-row-item billing-switch-preview__paid"><span>Clinic registration</span><span class="badge badge--success">Paid</span></li>
  </ul>
  <details class="demo-inset">
    <summary>Read-only state</summary>
    <label class="billing-switch">
      <span>
        <strong id="billing-locked-label">Show paid charges</strong>
        <small class="muted" id="billing-locked-help">This view has a fixed display setting.</small>
      </span>
      <input class="billing-switch__input" type="checkbox" role="switch" aria-labelledby="billing-locked-label" aria-describedby="billing-locked-help" checked disabled>
      <span class="billing-switch__track" aria-hidden="true"></span>
      <span class="billing-switch__state" aria-hidden="true"><span>Off</span><span>On</span></span>
    </label>
  </details>
  <a href="https://skidadcoder.github.io/clubportalai-prototypes/account-billing/preview/">Account Billing V4 visual reference</a>
</section>`,
    source: [
      { label: "App Switch component", path: "src/components/ui/switch.tsx" },
      { label: "Interaction standards", path: "docs/domain/product.md#interaction-standards" }
    ]
  },
  {
    id: "selects",
    title: "Selects, autocomplete, and commands",
    group: "Inputs",
    description: "Use a select for a short fixed list and a searchable picker for a larger set. Display current selection, disabled options, and a useful no-results response. Use the command pattern to surface named shortcuts and actions.",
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
    title: "Dates, time, and one-time codes",
    group: "Inputs",
    description: "Show the selected date, time zone where relevant, and unavailable choices. Keep dates and codes usable with the keyboard. For a one-time code, paste should work across the full value and errors should explain how to continue.",
    covers: ["Date", "Time", "Calendar day selection", "Unavailable day", "One-time code entry", "Resend action"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-grid">
    <div class="field">
      <label for="controls-practice-date">Practice date</label>
      <input class="input" id="controls-practice-date" type="date" value="2027-03-11">
    </div>
    <div class="field">
      <label for="controls-practice-time">Start time (Eastern)</label>
      <input class="input" id="controls-practice-time" type="time" value="18:00">
    </div>
  </div>
  <fieldset class="demo-inset">
    <legend>Week of March 8</legend>
    <div class="demo-row">
      <label><input type="radio" name="controls-calendar-day"> Mon 8</label>
      <label><input type="radio" name="controls-calendar-day"> Tue 9</label>
      <label><input type="radio" name="controls-calendar-day" disabled> Wed 10 (full)</label>
      <label><input type="radio" name="controls-calendar-day" checked> Thu 11</label>
      <label><input type="radio" name="controls-calendar-day"> Fri 12</label>
    </div>
  </fieldset>
  <div class="field">
    <label for="controls-otp">Six-digit example code</label>
    <input class="input" id="controls-otp" type="text" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="one-time-code" aria-describedby="controls-otp-help" placeholder="000000">
    <small id="controls-otp-help" class="muted">Use any six digits in this example.</small>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--quiet" data-demo="A fresh example code would be requested.">Request a new code</button>
  </div>
</div>`,
    source: [
      { label: "Calendar", path: "src/components/ui/calendar.tsx" },
      { label: "One-time code input", path: "src/components/ui/input-otp.tsx" },
      { label: "Input", path: "src/components/ui/input.tsx" }
    ]
  },
  {
    id: "directory-controls",
    title: "Directory search and filter controls",
    group: "Inputs",
    description: "Keep search visible and distinguish search progress, no results, and failure. With a persisted directory, apply filters to the full dataset, update counts and paging, and keep actions available on mobile. This example filters a small fictional list.",
    covers: ["Search", "Filters drawer trigger", "Removable filter", "Clear all", "Result rows", "Preparing/searching", "Empty results", "Error and retry"],
    preview: String.raw`
<div class="demo-stack">
  <div class="field">
    <label for="controls-directory-search">Search players</label>
    <input class="input" id="controls-directory-search" type="search" placeholder="Try Morgan" data-filter="#controls-directory-results">
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--outline" data-demo="The filters drawer would show season, team, and player status.">Filters</button>
    <button type="button" class="btn btn--secondary" aria-pressed="true" data-toggle>Active roster</button>
    <button type="button" class="btn btn--quiet" data-demo="In the directory, clear all restores the unfiltered results.">Clear all</button>
  </div>
  <div id="controls-directory-results" class="demo-stack" aria-label="Player search results">
    <div class="demo-row-item" data-filter-item><strong>Morgan Reed</strong> <small class="muted">Harbor 14 Navy</small></div>
    <div class="demo-row-item" data-filter-item><strong>Casey Hale</strong> <small class="muted">Harbor 15 White</small></div>
    <div class="demo-row-item" data-filter-item><strong>Jordan Kim</strong> <small class="muted">Harbor 14 Navy</small></div>
    <p class="muted" role="status" data-filter-empty hidden>No matches. Try a different player or team name.</p>
  </div>
  <details class="demo-inset">
    <summary>Loading, empty, and error examples</summary>
    <div class="demo-stack">
      <div class="notice"><strong>Searching players…</strong> <small>Keep the search term visible.</small></div>
      <div class="notice"><strong>No players match these filters.</strong> <small>Remove a filter to broaden the results.</small></div>
      <div class="notice"><strong>Search failed.</strong> <small>Your filters are still selected.</small>
        <button type="button" class="btn btn--quiet" data-demo="Retry would repeat the same search.">Retry</button>
      </div>
    </div>
  </details>
</div>`,
    source: [
      { label: "Directory search panel", path: "src/components/common/DirectorySearchPanel.tsx" },
      { label: "Result avatar", path: "src/components/common/DirectoryResultAvatar.tsx" },
      { label: "Search and filters contract", path: "docs/domain/product.md#interaction-standards" }
    ]
  },
  {
    id: "tabs",
    title: "Tabs and view selection",
    group: "Navigation",
    description: "Use tabs to switch among related sections while keeping the context fixed. Use links for separate destinations. A selected tab needs a text label, a clear active state, keyboard navigation, and an associated panel.",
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
    title: "Breadcrumbs and pagination",
    group: "Navigation",
    description: "Use breadcrumbs to show the current location and links back to known destinations. Pagination needs a current page, reachable previous and next actions, and an accurate result range. Reset or clamp the page when filtering reduces the result set.",
    covers: ["Breadcrumb ancestry", "Current page", "Previous/next", "Disabled previous", "Result count", "Pagination overflow"],
    preview: String.raw`
<div class="demo-stack">
  <nav class="demo-row" aria-label="Breadcrumb">
    <a href="#controls-staff-landing">Club admin</a><span aria-hidden="true">/</span>
    <a href="#controls-teams-landing">Teams</a><span aria-hidden="true">/</span>
    <span aria-current="page">Harbor 14 Navy</span>
  </nav>
  <div class="demo-row">
    <span class="muted" id="controls-staff-landing">Club admin</span>
    <span class="muted" id="controls-teams-landing">Team directory</span>
  </div>
  <nav class="demo-row" aria-label="Team directory pages">
    <button type="button" class="btn btn--quiet" disabled>Previous</button>
    <button type="button" class="btn btn--outline" aria-current="page" aria-label="Page 1, current page">1</button>
    <button type="button" class="btn btn--quiet" aria-label="Page 2" data-demo="The next page of teams would load.">2</button>
    <span aria-hidden="true">…</span>
    <button type="button" class="btn btn--quiet" aria-label="Page 6" data-demo="The final page of teams would load.">6</button>
    <button type="button" class="btn btn--quiet" data-demo="The next page of teams would load.">Next</button>
  </nav>
  <small class="muted">Showing 1–10 of 53 teams</small>
</div>`,
    source: [
      { label: "Breadcrumb", path: "src/components/ui/breadcrumb.tsx" },
      { label: "Page breadcrumb", path: "src/components/common/PageBreadcrumb.tsx" },
      { label: "Pagination", path: "src/components/ui/pagination.tsx" }
    ]
  },
  {
    id: "navigation-menus",
    title: "Navigation menus and sidebar",
    group: "Navigation",
    description: "Keep current destination visible across wide and narrow layouts. Use navigation menus for destination groups, a sidebar for sustained workspace navigation, and a menu bar for grouped application commands. Use the app components for full keyboard behavior.",
    covers: ["Main navigation", "Current destination", "Sidebar", "Navigation menu", "Menu bar", "Narrow navigation disclosure", "Theme control reference"],
    preview: String.raw`
<div class="demo-stack">
  <nav class="demo-row" aria-label="Example workspace destinations">
    <a href="#controls-nav-overview" aria-current="page">Overview</a>
    <a href="#controls-nav-team">Teams</a>
    <details>
      <summary>More</summary>
      <div class="demo-stack">
        <a href="#controls-nav-schedule">Schedule</a>
        <a href="#controls-nav-messages">Messages</a>
      </div>
    </details>
  </nav>
  <div class="demo-grid">
    <aside class="panel">
      <nav class="demo-stack" aria-label="Example staff sidebar">
        <strong>Coach workspace</strong>
        <a href="#controls-nav-overview" aria-current="page">Overview</a>
        <a href="#controls-nav-team">Teams</a>
        <a href="#controls-nav-schedule">Schedule</a>
        <a href="#controls-nav-messages">Messages</a>
      </nav>
    </aside>
    <div class="demo-inset">
      <details>
        <summary>Schedule tools</summary>
        <div class="demo-stack">
          <button type="button" class="btn btn--quiet" data-demo="The schedule view is up to date.">Refresh schedule</button>
          <button type="button" class="btn btn--quiet" data-demo="A schedule export would be prepared.">Export schedule</button>
        </div>
      </details>
      <div class="demo-row" aria-label="Example navigation destinations">
        <small id="controls-nav-overview">Overview</small>
        <small id="controls-nav-team">Teams</small>
        <small id="controls-nav-schedule">Schedule</small>
        <small id="controls-nav-messages">Messages</small>
      </div>
    </div>
  </div>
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
    title: "Club identity, availability, and next steps",
    group: "Navigation",
    description: "Use a recognizable club mark with useful alternative text and a platform fallback. Give planned features clear availability copy and a route to something people can use now. A next-steps panel should name the remaining actions in order and disappear when there are no steps to show.",
    covers: ["Brand logo and fallback", "Light and dark branding", "Logo heights 32/40/48 px", "Planned feature", "Available alternative", "Ordered next steps"],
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
