window.referencePatterns = [
  {
    id: "staff-workspace",
    title: "Staff workspace",
    group: "Page patterns",
    description: "Keep the workspace identity and navigation above the page title. Align the main action with the title.",
    rules: [
      ["Hierarchy", "Use the everyday page title size, 38 px on desktop and 34 px on mobile. Keep the season beside the work it scopes."],
      ["Navigation", "Keep the current section clear. Wrap or expand navigation inline on a phone."],
    ],
    covers: [
      "Persistent navigation and a visible workspace switcher",
      "Page heading, season context, and one primary action",
      "On a phone, keep the page title visible and expose navigation through a labeled menu",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-heading">
    <strong>Winter Park Volleyball Club</strong>
    <details>
      <summary>Staff workspace</summary>
      <a href="#family-workspace">Family workspace</a>
    </details>
  </div>
  <nav class="wb-nav" aria-label="Staff workspace">
    <a href="#dashboard-priority">${connected.icon("home")}Overview</a>
    <strong aria-current="page">${connected.icon("people")}Teams</strong>
    <a href="#schedule-and-calendar">${connected.icon("calendar")}Events</a>
  </nav>
  <div class="demo-heading">
    <div><h1 class="page-title">Teams</h1><p class="muted">Spring 2027</p></div>
    <button type="button" class="btn btn--primary" data-demo="The team form would open.">Add team</button>
  </div>
  <div class="wb-staff">
    <section><div class="wb-section"><h2>Your teams</h2><a class="wb-forward" href="#search-and-lists">All teams ${connected.icon('right')}</a></div>
      <a class="wb-row" href="#vertical-ellipsis"><strong>14U Silver</strong> ${connected.icon('right')}</a>
      <a class="wb-row" href="#search-and-lists"><strong>13U Blue</strong> ${connected.icon('right')}</a>
    </section>
    <section><div class="wb-section"><h2>Coming up</h2></div>
      <a class="wb-row" href="#schedule-and-calendar">${connected.icon('calendar')} Family schedule ${connected.icon('right')}</a>
    </section>
  </div>
</div>`,
    source: [
      { label: "Staff and coach shell", path: "src/layouts/AppShellLayout.tsx" },
      { label: "Workspace page header", path: "src/components/layouts/OrgPage.tsx" },
      { label: "Organization layout", path: "src/components/layouts/OrgLayout.tsx" },
      { label: "Shared page layout", path: "src/components/layouts/Page.tsx" },
    ],
  },
  {
    id: "family-workspace",
    title: "Family workspace",
    group: "Page patterns",
    description: "Keep the selected athlete visible near their activity, team and schedule.",
    rules: [
      ["Scope", "Keep account preferences at the family level. Show only billing information available to the payer."],
      ["Mobile", "Stack identity and destinations, preserving the selected athlete."],
    ],
    covers: [
      "Club identity, signed-in account controls, and visible active navigation",
      "Athlete context on details, schedules, and eligible billing views",
      "Account-level tasks stay at portal level and navigation adapts to smaller screens",
    ],
    preview: connected.family,
    source: [
      { label: "Parent shell", path: "src/layouts/ParentShellLayout.tsx" },
      { label: "Portal shell", path: "src/layouts/PortalShellLayout.tsx" },
      { label: "Workspace boundaries", path: "docs/domain/product.md#navigation-and-workspaces" },
    ],
  },
  {
    id: "public-and-auth",
    title: "Public entry and sign-in",
    group: "Page patterns",
    description: "Explain eligibility, time and cost before sign-in. Return people to the requested task after sign-in.",
    rules: [
      ["Public page", "Use the landing title for the main opportunity. Give the sign-in form its own guided task title."],
      ["Access", "Offer retry when a check fails. Explain denied access only when it is confirmed."],
    ],
    covers: [
      "Club identity, eligibility, date, cost, and a clear way to start",
      "Readable club colors and a compact, labeled sign-in form",
      "Visible retry when access cannot be checked and a separate confirmed no-access state",
    ],
    preview: String.raw`
<div class="wb-split">
  <section class="demo-stack" aria-label="Public registration entry">
    <p class="muted">Winter Park Volleyball Club</p>
    <h1 class="landing-title">Spring skills clinic</h1>
    <p>March 14 · 10:00 AM<br>Grades 6–8 · $35 per athlete</p>
    <div>
      <button type="button" class="btn btn--primary" data-demo="The fictional registration journey would open.">Start registration</button>
    </div>
  </section>
  <section class="panel demo-stack" aria-label="Sign-in example">
    <h2 class="task-title">Continue with email</h2>
    <p class="muted">Return to the clinic registration after sign-in.</p>
    <label class="field">
      Email address
      <input class="input" type="email" autocomplete="off" placeholder="family@example.test">
    </label>
    <div>
      <button type="button" class="btn btn--outline" data-demo="In the app, this would request a one-time sign-in code. This preview sends nothing.">Send sign-in code</button>
    </div>
  </section>
</div>`,
    source: [
      { label: "Public branding shell", path: "src/layouts/PublicThemeLayout.tsx" },
      { label: "Authentication shell", path: "src/layouts/AuthLayout.tsx" },
      { label: "Portal entry and access", path: "docs/domain/product.md#navigation-and-workspaces" },
    ],
  },
  {
    id: "dashboard-priority",
    title: "Dashboard",
    group: "Page patterns",
    description: "Start with the family’s week. Put the decision above the schedule and reserve one charcoal panel for the next event.",
    rules: [
      ["Hierarchy", "Use one everyday title, a thin priority row, then section headings. Keep general updates quieter."],
      ["Schedule", "Use a 70 px time column, a 25 px event title and a 29 px athlete photo. Give the whole row one destination. Reserve the peach note for a scheduling conflict."],
      ["Desktop", "Use a 1.7 to 1 split with a 34 px gap. Give the next event 28 px padding, a 36 px title and one full-width primary action."],
      ["Phone", "At 620 px and below, stack sections, use a 55 px time column and 23 px event titles. Hide the duplicate event panel and keep every event accessible by day."],
    ],
    covers: [
      "Connected home, weekly agenda, time context, action-needed row and quiet updates",
      "Featured panel with one primary action",
      "An authoritative staff attention notice persists until the condition is resolved",
    ],
    preview: connected.dashboard,
    source: [
      { label: "Staff attention notice", path: "src/components/ui/staff-attention-notice.tsx" },
      { label: "Priority and attention rules", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "search-and-lists",
    title: "Filtered lists",
    group: "Page patterns",
    description: "Keep search visible. Open several filters together in a centered dialog and show applied filters beside the result count.",
    rules: [
      ["Results", "Filter and sort the full list before paging. Reset to the first valid page and report an accurate count."],
      ["Phone", "Replace wide rows with stacked records. Keep the filter summary, sorting and the same actions."],
      ["No matches", "Show the active filters and a way to clear them. Reserve “No teams yet” for an empty directory."],
    ],
    covers: ["Filter dialog","Sort","Search","Chips","Table","Mobile cards","Clear all","Zero results"],
    preview: String.raw`
<section class="demo-stack" data-teams>
  <h1 class="page-title">Teams</h1>
  <div class="demo-row">
    <input class="input" type="search" aria-label="Search teams" placeholder="Search teams or coaches">
    <button type="button" class="btn btn--outline" data-dialog="team-filters">Filters</button>
  </div>
  <div class="demo-row">
    <span role="status" data-count>3 teams</span>
    <button class="btn btn--outline" data-chip="season" hidden></button>
    <button class="btn btn--outline" data-chip="status" hidden></button>
    <button class="btn btn--quiet" data-clear hidden>Clear all</button>
  </div>
  <dialog class="demo-dialog" id="team-filters" aria-labelledby="team-filter-title">
    <form method="dialog" class="demo-stack">
      <h2 id="team-filter-title">Filter teams</h2>
      <label class="field">Season
        <select name="season" class="input"><option value="">All seasons</option><option>Spring 2027</option><option>Fall 2026</option></select>
      </label>
      <label class="field">Status
        <select name="status" class="input"><option value="">All statuses</option><option>Active</option><option>Archived</option></select>
      </label>
      <div class="demo-row">
        <button type="reset" class="btn btn--quiet">Clear</button>
        <button type="submit" value="cancel" class="btn btn--outline">Cancel</button>
        <button type="submit" value="apply" class="btn btn--primary">Apply</button>
      </div>
    </form>
  </dialog>
  <table class="demo-table" data-cards aria-label="Team results">
    <thead><tr>
      <th scope="col" aria-sort="ascending"><button class="btn btn--quiet" data-sort>Team ↑</button></th>
      <th scope="col">Coach</th><th scope="col">Season</th><th scope="col">Status</th><th scope="col">Action</th>
    </tr></thead>
    <tbody>
      <tr data-season="Spring 2027" data-status="Active">
        <th scope="row">13U Blue</th><td data-label="Coach">Morgan Lee</td><td data-label="Season">Spring 2027</td><td><span class="badge badge--success">Active</span></td>
        <td><button type="button" class="btn btn--quiet" aria-label="View 13U Blue" data-demo="The 13U Blue record would open.">View</button></td>
      </tr>
      <tr data-season="Spring 2027" data-status="Active">
        <th scope="row">14U Silver</th><td data-label="Coach">Sam Rivera</td><td data-label="Season">Spring 2027</td><td><span class="badge badge--success">Active</span></td>
        <td><button type="button" class="btn btn--quiet" aria-label="View 14U Silver" data-demo="The 14U Silver record would open.">View</button></td>
      </tr>
      <tr data-season="Fall 2026" data-status="Archived">
        <th scope="row">15U Gold</th><td data-label="Coach">Kai Brooks</td><td data-label="Season">Fall 2026</td><td><span class="badge">Archived</span></td>
        <td><button type="button" class="btn btn--quiet" aria-label="View 15U Gold" data-demo="The 15U Gold record would open.">View</button></td>
      </tr>
    </tbody>
  </table>
  <p data-empty hidden>No teams match these filters. Change a filter or clear all.</p>
</section>`,
    source: [
      { label: "List interaction standards", path: "docs/domain/product.md#interaction-standards" },
      { label: "Existing filtered staff list", path: "src/pages/org/UniformFittingsPage.tsx" },
      { label: "Shared table", path: "src/components/ui/table.tsx" },
    ],
  },
  {
    id: "record-detail",
    title: "Record details",
    group: "Page patterns",
    description: "Open a full page for one record. Keep identity, key facts and related tabs together.",
    rules: [
      ["Context", "Keep the record name and its status above the tabs. Reserve the main action for the current record."],
      ["Access", "Use a link for an accessible record. Use plain text when the person may see the name but cannot open it."],
    ],
    covers: [
      "Stable record header, next actions, status text, and related sections",
      "Tabs for related sections, with a keyboard-accessible selected state",
      "Use the authorized internal link when the destination is available and plain text when access is limited",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-heading">
    <div class="wb-identity">${connected.portrait(0)}<div><h1 class="page-title">Benji Carter</h1><p class="muted">Boys 16 Armour Black · #12</p></div></div><span class="badge badge--success">Enrolled</span>
  </div>
  <div class="demo-row" role="tablist" aria-label="Player sections">
    <button class="btn" role="tab" id="player-summary" aria-selected="true" aria-controls="player-facts" data-tab="player-facts">Overview</button>
    <button class="btn" role="tab" id="player-teams" aria-selected="false" aria-controls="player-history" data-tab="player-history" tabindex="-1">Participation</button>
    <button class="btn" role="tab" id="player-notes" aria-selected="false" aria-controls="player-log" data-tab="player-log" tabindex="-1">Notes</button>
  </div>
  <div id="player-facts" role="tabpanel" aria-labelledby="player-summary">
    <dl class="record-summary demo-grid">
      <div><dt class="muted">Team</dt><dd>Boys 16 Armour Black</dd></div>
      <div><dt class="muted">Season</dt><dd>2026–27</dd></div>
    </dl>
  </div>
  <div role="tabpanel" id="player-history" aria-labelledby="player-teams" hidden>Joined Boys 16 Armour Black in September 2026.</div>
  <div role="tabpanel" id="player-log" aria-labelledby="player-notes" hidden>No staff notes yet.</div>
</div>`,
    source: [
      { label: "Existing player workspace", path: "src/pages/org/PlayerWorkspacePage.tsx" },
      { label: "Accessible tabs", path: "src/components/ui/tabs.tsx" },
      { label: "Contextual links", path: "src/components/common/InternalLink.tsx" },
    ],
  },
  {
    id: "schedule-and-calendar",
    title: "Schedule",
    group: "Page patterns",
    description: "Line up dates at the left. Show the event, check-in time, venue and athlete together.",
    rules: [
      ["Scope", "Keep the week and current athlete filter visible. Label unavailable activities in words."],
      ["Rows", "Use one 840 px maximum list with thin dividers. Keep the date and chevron visible as details wrap."],
    ],
    covers: [
      "Period navigation, labeled scope filters, and a readable agenda",
      "Date, athlete and count stay visible when filtering",
      "Stack date groups on phones while keeping time, location, context, and access to details",
    ],
    preview: connected.schedule,
    source: [
      { label: "Date and venue conventions", path: "docs/domain/product.md#setup-and-communication" },
      { label: "Responsive list conventions", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "inbox-and-thread",
    title: "Messages",
    group: "Page patterns",
    description: "Show who sent a message, which team it concerns and when it arrived.",
    rules: [
      ["Announcement", "Keep the blue label and megaphone on the message after reading. The orange number beside Messages counts unread announcements only."],
      ["Group chat", "Show unread chat messages on their own group row. Exclude chats from the Messages header total."],
      ["Reading", "Bold unread subjects and name the count for screen readers. Opening the conversation clears its unread count and returns the subject to regular weight. Hide counts at zero."],
      ["Inbox", "Open the selected conversation beside the list on wide screens. Reload this example to reset read status."],
      ["Phone", "Open the conversation in a single column with a clear path back to messages."],
    ],
    covers: [
      "Scannable message rows and a clearly titled conversation",
      "Announcement badges, unread counts and separate group chat totals",
      "On a phone, the conversation has a clear way back to the inbox",
    ],
    preview: connected.inbox,
    source: [
      { label: "Group message behavior", path: "docs/help/articles/portal/use-group-messages.md" },
      { label: "Staff message shell", path: "src/layouts/AppShellLayout.tsx" },
      { label: "Family message shell", path: "src/layouts/PortalShellLayout.tsx" },
      { label: "Responsive and accessibility standards", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "forms-and-overlays",
    title: "Guided forms",
    group: "Workflows",
    description: "Use a full page for a multi-step task. Keep progress visible and preserve answers when people return to an earlier step.",
    rules: [
      ["Steps", "Name the current step and what Continue does. Use the 42 px task title on desktop and 35 px on mobile."],
      ["Edits", "Use a centered dialog for a short correction, then return to the current step. Keep any error next to the field."],
      ["Recovery", "Preserve inputs on failed submits. Focus the first invalid field and show a summary when several fields need attention."],
    ],
    covers: [
      "Show progress and let users review earlier steps on a longer form",
      "Keep a visible title and reachable completion actions around one scrolling body",
      "Preserve entered values after errors and put a summary above the form and a message beside each affected field",
    ],
    preview: String.raw`
<div class="demo-stack">
  <p class="muted">Step 2 of 4 · Athlete</p>
  <h1 class="task-title">Who’s registering?</h1>
  <fieldset class="demo-inset">
    <legend>Choose an athlete</legend>
    <label><input type="radio" name="reference-athlete" checked> Jordan Carter</label>
    <label><input type="radio" name="reference-athlete"> Benji Carter</label>
    <label><input type="radio" name="reference-athlete"> Riley Carter</label>
  </fieldset>
  <div class="demo-heading">
    <span id="reference-contact">family@example.test</span>
    <button class="btn btn--quiet" data-dialog="contact-dialog">Edit contact</button>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--quiet" data-demo="The contact information step would open.">Back</button>
    <button type="button" class="btn btn--primary" data-demo="The agreements step would open.">Continue to agreements</button>
  </div>
</div>
<dialog id="contact-dialog" class="demo-dialog" aria-labelledby="edit-contact-title">
  <form method="dialog" class="demo-stack">
    <h2 id="edit-contact-title">Edit contact</h2>
    <label class="field">Email address (required)
      <input type="email" autocomplete="off" required class="input" value="family@example.test">
    </label>
    <div class="demo-row">
      <button class="btn btn--quiet" formnovalidate value="cancel">Cancel</button>
      <button class="btn btn--primary" value="save">Save changes</button>
    </div>
  </form>
</dialog>`,
    source: [
      { label: "Shared form and review modal", path: "src/components/ui/standard-modal.tsx" },
      { label: "Short confirmation", path: "src/components/ui/alert-dialog.tsx" },
      { label: "Form and focus standards", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "review-and-confirm",
    title: "Review and confirmation",
    group: "Workflows",
    description: "Before a payment, show the payer what they selected, what is due now and how to make a correction.",
    rules: [
      ["Review", "Label the final action with the amount and the result. Prevent a second submission while the first is processing."],
      ["Confirmation", "Show success only when confirmed. Include the amount paid, reference and next step."],
    ],
    covers: [
      "Editable review summary with party, activity, date, and cost",
      "A clear final action that repeats the amount and the outcome",
      "Confirmed completion includes a reference and a next step",
    ],
    preview: String.raw`
<div class="wb-split">
  <section class="demo-stack" aria-label="Payment review example">
    <p class="muted">Step 4 of 4</p>
    <h1 class="task-title">Review your registration</h1>
    <dl class="demo-stack">
      <div class="demo-row"><dt>Athlete</dt><dd>Avery Lane</dd></div>
      <div class="demo-row"><dt>Clinic</dt><dd>March 14 · Spring skills clinic</dd></div>
      <div class="demo-row"><dt>Due today</dt><dd><strong>$35.00</strong></dd></div>
    </dl>
    <div class="demo-row">
      <button type="button" class="btn btn--quiet" data-demo="The athlete selection would reopen with current answers.">Edit athlete</button>
      <button type="button" class="btn btn--primary" data-demo="This is a preview. No payment or registration was submitted.">Pay $35 &amp; register</button>
    </div>
  </section>
  <section class="panel demo-stack" aria-label="Registration confirmation example">
    <div class="notice notice--success"><strong>Registration confirmed</strong></div>
    <h2 class="demo-title">Spring skills clinic</h2>
    <p>Avery Lane · March 14 · North Gym</p>
    <p class="muted">Reference NS–1048 · $35.00 paid</p>
    <div>
      <button type="button" class="btn btn--outline" data-demo="The fictional check-in pass would open.">View check-in pass</button>
    </div>
  </section>
</div>`,
    source: [
      { label: "Review and completion standards", path: "docs/domain/product.md#interaction-standards" },
      { label: "Approved financial promises", path: "docs/domain/financial-promises.md" },
    ],
  },
  {
    id: "payment-exceptions",
    title: "Payment recovery",
    group: "Workflows",
    description: "Keep pending, declined and restricted states distinct. Preserve the information needed to recover.",
    rules: [
      ["Pending", "Keep the reference visible. Offer a status check while the result is uncertain."],
      ["Declined", "Allow a retry only after a confirmed failure. Keep previously entered information where permitted."],
      ["Access", "An athlete’s schedule may be visible to a parent who cannot see another payer’s balance or actions."],
    ],
    covers: [
      "A pending payment keeps its reference and has a status check without a second payment action",
      "A confirmed failure explains the outcome and offers the applicable recovery",
      "A parent can see Avery’s schedule with limited billing access. Hiding Avery entirely or showing another payer’s balance would misrepresent that access.",
    ],
    preview: String.raw`
<h1>Payment recovery</h1>
<div class="wb-states">
  <section class="panel demo-stack" aria-label="Payment pending example">
    <div class="notice notice--warn"><strong>We’re checking your payment</strong></div>
    <p>Keep reference NS–1048. Check the status before trying another payment.</p>
    <div>
      <button type="button" class="btn btn--outline" data-demo="The current payment status would be checked.">Check payment status</button>
    </div>
  </section>
  <section class="panel demo-stack" aria-label="Confirmed payment failure example">
    <div class="notice notice--danger"><strong>Card was declined</strong></div>
    <p>Registration is still open. Choose another card to continue.</p>
    <div>
      <button type="button" class="btn btn--outline" data-demo="The permitted payment recovery would open.">Choose another card</button>
    </div>
  </section>
  <section class="panel demo-stack" aria-label="Restricted payer access example">
    <h2 class="demo-title">Avery’s billing</h2>
    <p>Billing is available to the assigned payer. You can still view Avery’s team and schedule.</p>
    <div>
      <button type="button" class="btn btn--quiet" data-demo="Avery’s schedule would open.">View schedule</button>
    </div>
  </section>
</div>`,
    source: [
      { label: "Athlete and payer access boundaries", path: "docs/domain/product.md#navigation-and-workspaces" },
      { label: "Uncertain results and recovery", path: "docs/domain/product.md#interaction-standards" },
      { label: "Approved billing rules", path: "docs/domain/financial-promises.md" },
    ],
  },
  {
    id: "system-states",
    title: "Page states",
    group: "Workflows",
    description: "Use the state that reflects what actually happened. Keep recoverable work and an available action in view.",
    rules: [
      ["Empty", "An empty directory can offer creation. An empty search needs Clear filters."],
      ["Errors", "Keep current values while retrying. Explain which action failed and how to retry."],
      ["Access", "For read-only access, show permitted facts and explain who can make changes."],
    ],
    covers: [
      "Initial loading, refresh over known data, and saving are distinct from completion",
      "A new empty view, filtered zero results, and failure have different explanations and actions",
      "Confirmed read-only or denied access gets its own message; on phones keep the recovery action easy to reach",
    ],
    preview: String.raw`
<h1>Page states</h1>
<div class="wb-states">
  <section class="panel demo-stack" aria-label="Loading example">
    <p class="muted">Loading</p>
    <h2 class="demo-title">Getting your teams…</h2>
    <p>Keep the list frame and current filters visible while results load.</p>
  </section>
  <section class="panel demo-stack" aria-label="Empty list example">
    <p class="muted">Empty list</p>
    <h2 class="demo-title">No teams yet</h2>
    <p>Add the first team for this season.</p>
    <div><button type="button" class="btn btn--primary" data-demo="The add team form would open.">Add team</button></div>
  </section>
  <section class="panel demo-stack" aria-label="No matching results example">
    <p class="muted">Filtered results</p>
    <h2 class="demo-title">No teams match</h2>
    <p>Try a different search or clear the current filters.</p>
    <div><button type="button" class="btn btn--outline" data-demo="The filters would be reset.">Clear filters</button></div>
  </section>
  <section class="panel demo-stack" aria-label="Retryable failure example">
    <p class="muted">Retryable error</p>
    <h2 class="demo-title">Couldn’t load teams</h2>
    <p>Your search and selected filters are still available.</p>
    <div><button type="button" class="btn btn--outline" data-demo="The same search would be retried.">Retry</button></div>
  </section>
  <section class="panel demo-stack" aria-label="Read-only example">
    <p class="muted">Read-only</p>
    <h2 class="demo-title">You can view this roster</h2>
    <p>A team administrator can make changes.</p>
  </section>
  <section class="panel demo-stack" aria-label="Saving example">
    <p class="muted">Saving</p>
    <h2 class="demo-title">Saving your changes…</h2>
    <p>Your selections stay on screen while the save finishes.</p>
    <div><button type="button" class="btn btn--outline" disabled>Saving…</button></div>
  </section>
</div>`,
    source: [
      { label: "Result, accessibility, and recovery standards", path: "docs/domain/product.md#interaction-standards" },
      { label: "Existing access retry and denied states", path: "src/layouts/AppShellLayout.tsx" },
      { label: "Shared loading placeholder", path: "src/components/ui/skeleton.tsx" },
    ],
  },
];
