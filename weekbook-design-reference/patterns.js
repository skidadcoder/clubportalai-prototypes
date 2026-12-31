window.referencePatterns = [
  {
    id: "staff-workspace",
    title: "Staff and coach workspaces",
    group: "Page patterns",
    description: "Keep workspace navigation separate from the work on the page. Use a clear title and keep the task action near it.",
    covers: [
      "Persistent navigation and a visible workspace switcher",
      "Page heading, season context, and one primary action",
      "On a phone, keep the page title visible and expose navigation through a labeled menu",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-inset demo-row">
    <strong>Northside Volleyball</strong>
    <button type="button" class="btn btn--quiet" data-demo="Workspace choices would open here.">Staff workspace</button>
    <button type="button" class="btn btn--outline" data-demo="Role-appropriate navigation would open here.">Open navigation</button>
  </div>
  <nav class="demo-row" aria-label="Staff workspace example">
    <button type="button" class="btn btn--quiet" data-demo="The Overview page would open.">Overview</button>
    <button type="button" class="btn btn--secondary" aria-current="page" data-demo="Teams is the current page.">Teams</button>
    <button type="button" class="btn btn--quiet" data-demo="The Events page would open.">Events</button>
  </nav>
  <div class="demo-row">
    <div>
      <p class="muted">Spring 2027</p>
      <h3 class="demo-title">Teams</h3>
    </div>
    <button type="button" class="btn btn--primary" data-demo="The add team form would open.">Add team</button>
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
    title: "Family and athlete workspaces",
    group: "Page patterns",
    description: "Use a club-branded frame and keep the selected athlete visible when the information belongs to that athlete.",
    covers: [
      "Club identity, signed-in account controls, and visible active navigation",
      "Athlete context on details, schedules, and eligible billing views",
      "Account-level tasks stay at portal level and navigation adapts to smaller screens",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row demo-inset">
    <strong>Northside Volleyball</strong>
    <button type="button" class="btn btn--quiet" data-demo="The account menu would open.">Your account</button>
  </div>
  <nav class="demo-row" aria-label="Family workspace example">
    <button type="button" class="btn btn--quiet" data-demo="Family home would open.">Home</button>
    <button type="button" class="btn btn--secondary" aria-current="page" data-demo="Athletes is the current section.">Athletes</button>
    <button type="button" class="btn btn--quiet" data-demo="Family schedule would open.">Schedule</button>
  </nav>
  <div class="panel demo-stack">
    <div>
      <p class="muted">Athlete details</p>
      <h3 class="demo-title">Avery Lane</h3>
    </div>
    <p>14U Silver · Spring 2027</p>
    <div class="demo-row">
      <button type="button" class="btn btn--outline" data-demo="Avery’s team would open.">View team</button>
      <button type="button" class="btn btn--quiet" data-demo="Avery’s schedule would open.">View schedule</button>
    </div>
  </div>
</div>`,
    source: [
      { label: "Parent shell", path: "src/layouts/ParentShellLayout.tsx" },
      { label: "Portal shell", path: "src/layouts/PortalShellLayout.tsx" },
      { label: "Workspace boundaries", path: "docs/domain/product.md#navigation-and-workspaces" },
    ],
  },
  {
    id: "public-and-auth",
    title: "Public pages and sign-in",
    group: "Page patterns",
    description: "A public entry page explains the opportunity before someone starts. Sign-in provides one focused task and a clear return to the requested page.",
    covers: [
      "Club identity, eligibility, date, cost, and a clear way to start",
      "Readable club colors and a compact, labeled sign-in form",
      "Visible retry when access cannot be checked and a separate confirmed no-access state",
    ],
    preview: String.raw`
<div class="demo-grid">
  <section class="panel demo-stack" aria-label="Public registration entry">
    <p class="muted">Northside Volleyball</p>
    <h3 class="demo-title">Spring skills clinic</h3>
    <p>March 14 · 10:00 AM<br>Grades 6–8 · $35 per athlete</p>
    <div>
      <button type="button" class="btn btn--primary" data-demo="The fictional registration journey would open.">Start registration</button>
    </div>
  </section>
  <section class="panel demo-stack" aria-label="Sign-in example">
    <h3 class="demo-title">Continue with email</h3>
    <p class="muted">Return to the clinic registration after sign-in.</p>
    <label class="field">
      Email address
      <input class="input" type="email" autocomplete="email" placeholder="family@example.test">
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
    title: "Dashboard and attention",
    group: "Page patterns",
    description: "Surface work that needs a decision first. Group related updates underneath, with one clearly featured next action.",
    covers: [
      "Heading, time context, action-needed row, and quiet updates",
      "Featured panel with one primary action",
      "An authoritative staff attention notice persists until the condition is resolved",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div>
    <p class="muted">Saturday, March 14</p>
    <h3 class="demo-title">Your weekend</h3>
  </div>
  <div class="notice notice--warn demo-row">
    <div>
      <strong>1 thing needs you</strong>
      <p>Review Avery’s team offer</p>
    </div>
    <button type="button" class="btn btn--quiet" data-demo="The team offer would open.">Review offer</button>
  </div>
  <div class="demo-grid">
    <div class="demo-stack">
      <h4>Latest updates</h4>
      <ul class="demo-list">
        <li class="demo-row-item">The team shared a new arrival time.</li>
        <li class="demo-row-item">Spring practice calendar is available.</li>
      </ul>
    </div>
    <div class="demo-stack demo-inset">
      <p class="muted">Next up · Tomorrow</p>
      <h4 class="demo-title">Spring Rally</h4>
      <p>Check-in at 8:00 AM · Court 3</p>
      <div>
        <button type="button" class="btn btn--primary" data-demo="The competition details would open.">View competition</button>
      </div>
    </div>
  </div>
</div>`,
    source: [
      { label: "Staff attention notice", path: "src/components/ui/staff-attention-notice.tsx" },
      { label: "Priority and attention rules", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "search-and-lists",
    title: "Tables, search, and filters",
    group: "Page patterns",
    description: "Keep search available, summarize active filters, and show accurate result counts. Preserve row information and actions when the table becomes cards.",
    covers: [
      "Search, a Filters drawer, removable filter labels, and Clear all",
      "Sorting across the full result set, deterministic pagination, and accurate counts",
      "An example of no matches is ‘No teams match these filters’. ‘No teams yet’ is misleading when filters hide existing teams.",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <h3 class="demo-title">Teams</h3>
    <span class="muted">3 teams</span>
  </div>
  <div class="demo-row">
    <label class="field">Search teams <input class="input" type="search"></label>
    <button type="button" class="btn btn--outline" data-demo="The filter drawer would open with Clear and Apply controls.">Filters</button>
  </div>
  <div class="demo-row" aria-label="Active team filters">
    <button type="button" class="btn btn--secondary" aria-label="Remove season filter Spring 2027" data-demo="The Spring 2027 filter would be removed.">Spring 2027 ×</button>
    <button type="button" class="btn btn--quiet" data-demo="Search and filters would be cleared.">Clear all</button>
  </div>
  <div class="table-frame" role="region" aria-label="Team table" tabindex="0">
  <table class="demo-table" aria-label="Team results sorted by team name">
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending"><button type="button" class="btn btn--quiet" data-demo="All matching teams would be sorted in reverse name order.">Team ↑</button></th>
        <th scope="col">Coach</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">13U Blue</th><td>Morgan Lee</td><td><button type="button" class="btn btn--quiet" aria-label="View 13U Blue" data-demo="The 13U Blue team would open.">View</button></td></tr>
      <tr><th scope="row">14U Silver</th><td>Sam Rivera</td><td><button type="button" class="btn btn--quiet" aria-label="View 14U Silver" data-demo="The 14U Silver team would open.">View</button></td></tr>
      <tr><th scope="row">15U Gold</th><td>Kai Brooks</td><td><button type="button" class="btn btn--quiet" aria-label="View 15U Gold" data-demo="The 15U Gold team would open.">View</button></td></tr>
    </tbody>
  </table>
  </div>
  <div class="demo-row">
    <span class="muted">Showing 1–3 of 3 · Page 1 of 1</span>
    <button type="button" class="btn btn--outline" disabled>Previous</button>
    <button type="button" class="btn btn--outline" disabled>Next</button>
  </div>
  <details class="demo-inset">
    <summary>Phone layout example</summary>
    <div class="demo-stack">
      <p class="muted">The same filters, count, sort, and pagination are available above and below the cards.</p>
      <div class="panel demo-row">
        <div><strong>13U Blue</strong><p>Coach · Morgan Lee</p></div>
        <button type="button" class="btn btn--quiet" aria-label="View 13U Blue" data-demo="The 13U Blue team would open.">View</button>
      </div>
    </div>
  </details>
</div>`,
    source: [
      { label: "List interaction standards", path: "docs/domain/product.md#interaction-standards" },
      { label: "Existing filtered staff list", path: "src/pages/org/UniformFittingsPage.tsx" },
      { label: "Shared table", path: "src/components/ui/table.tsx" },
    ],
  },
  {
    id: "record-detail",
    title: "Record details and tabs",
    group: "Page patterns",
    description: "Make the record identity and key facts easy to confirm. Put actions and related information in the context where they belong.",
    covers: [
      "Stable record header, next actions, status text, and related sections",
      "Tabs for related sections, with a keyboard-accessible selected state",
      "Use the authorized internal link when the destination is available and plain text when access is limited",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <div>
      <p class="muted">Player record</p>
      <h3 class="demo-title">Avery Lane</h3>
    </div>
    <span class="badge">Enrolled</span>
  </div>
  <div class="demo-row" aria-label="Record sections">
    <button type="button" class="btn btn--secondary" aria-current="page" data-demo="Overview is the current section.">Overview</button>
    <button type="button" class="btn btn--quiet" data-demo="Avery’s participation history would open.">Participation</button>
    <button type="button" class="btn btn--quiet" data-demo="Avery’s notes would open for authorized staff.">Notes</button>
  </div>
  <dl class="panel demo-grid">
    <div><dt class="muted">Team</dt><dd>14U Silver</dd></div>
    <div><dt class="muted">Season</dt><dd>Spring 2027</dd></div>
  </dl>
  <div>
    <button type="button" class="btn btn--outline" data-demo="The team record would open for authorized staff.">View team record</button>
  </div>
</div>`,
    source: [
      { label: "Existing player workspace", path: "src/pages/org/PlayerWorkspacePage.tsx" },
      { label: "Accessible tabs", path: "src/components/ui/tabs.tsx" },
      { label: "Contextual links", path: "src/components/common/InternalLink.tsx" },
    ],
  },
  {
    id: "schedule-and-calendar",
    title: "Schedules and calendars",
    group: "Page patterns",
    description: "Organize upcoming activities around dates. Show time, location, and whose activity it is in the same order across calendar and list views.",
    covers: [
      "Period navigation, labeled scope filters, and a readable agenda",
      "Selected day and activity status are understandable without color",
      "Stack date groups on phones while keeping time, location, context, and access to details",
    ],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <h3 class="demo-title">March 8–14</h3>
    <div class="demo-row">
      <button type="button" class="btn btn--quiet" data-demo="The previous week would open.">Previous week</button>
      <button type="button" class="btn btn--quiet" data-demo="The next week would open.">Next week</button>
    </div>
  </div>
  <label class="field">Show activities for
    <select class="input"><option>All athletes</option><option>Avery Lane</option><option>Jordan Lane</option></select>
  </label>
  <div class="panel demo-stack">
    <h4>Saturday, March 14</h4>
    <ul class="demo-list">
      <li class="demo-row-item demo-row">
        <span>8:00 AM</span>
        <div><strong>Spring Rally</strong><p class="muted">Avery Lane · Fieldhouse Court 3</p></div>
        <button type="button" class="btn btn--quiet" data-demo="Spring Rally details would open.">View event</button>
      </li>
      <li class="demo-row-item demo-row">
        <span>10:00 AM</span>
        <div><strong>Skills clinic</strong><p class="muted">Jordan Lane · North Gym</p></div>
        <button type="button" class="btn btn--quiet" data-demo="Skills clinic details would open.">View clinic</button>
      </li>
    </ul>
  </div>
</div>`,
    source: [
      { label: "Date and venue conventions", path: "docs/domain/product.md#setup-and-communication" },
      { label: "Responsive list conventions", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "inbox-and-thread",
    title: "Inbox and conversations",
    group: "Page patterns",
    description: "Keep the sender, recipient context, timestamp, and unread state visible. Use a split view when it fits and a separate conversation when space is limited.",
    covers: [
      "Scannable message rows and a clearly titled conversation",
      "Unread appears in text alongside any visual indicator",
      "On a phone, the conversation has a clear way back to the inbox",
    ],
    preview: String.raw`
<div class="demo-grid">
  <section class="panel demo-stack" aria-label="Message list example">
    <h3 class="demo-title">Messages</h3>
    <ul class="demo-list">
      <li class="demo-row-item">
        <span class="badge">Unread</span>
        <button type="button" class="btn btn--quiet" data-demo="The arrival time conversation would open.">New arrival time</button>
        <p class="muted">14U Silver · March 12</p>
      </li>
      <li class="demo-row-item">
        <button type="button" class="btn btn--quiet" data-demo="The welcome conversation would open.">Welcome to spring season</button>
        <p class="muted">Northside Volleyball · March 3</p>
      </li>
    </ul>
  </section>
  <section class="panel demo-stack" aria-label="Open conversation example">
    <button type="button" class="btn btn--quiet" data-demo="The message list would open.">Back to messages</button>
    <h3 class="demo-title">New arrival time</h3>
    <p class="muted">Coach Morgan · March 12 at 4:10 PM</p>
    <p>Please check in at Court 3 by 8:00 AM on Saturday.</p>
    <label class="field">Reply <textarea class="input" rows="2"></textarea></label>
    <div>
      <button type="button" class="btn btn--primary" data-demo="This is a preview. No message was sent.">Send reply</button>
    </div>
  </section>
</div>`,
    source: [
      { label: "Staff message shell", path: "src/layouts/AppShellLayout.tsx" },
      { label: "Family message shell", path: "src/layouts/PortalShellLayout.tsx" },
      { label: "Responsive and accessibility standards", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "forms-and-overlays",
    title: "Forms, steps, and overlays",
    group: "Workflows",
    description: "Use a routed page for extended work, a shared modal for a bounded form, a drawer for a focused contextual action, and a confirmation dialog for a short consequential choice.",
    covers: [
      "Show progress and let users review earlier steps on a longer form",
      "Keep a visible title and reachable completion actions around one scrolling body",
      "Preserve entered values after errors and put a summary above the form and a message beside each affected field",
    ],
    preview: String.raw`
<div class="demo-grid">
  <section class="panel demo-stack" aria-label="Multistep form example">
    <p class="muted">Step 2 of 4 · Athlete</p>
    <h3 class="demo-title">Who’s registering?</h3>
    <fieldset class="demo-stack">
      <legend>Choose an athlete</legend>
      <label><input type="radio" name="reference-athlete" checked> Avery Lane</label>
      <label><input type="radio" name="reference-athlete"> Jordan Lane</label>
    </fieldset>
    <div class="demo-row">
      <button type="button" class="btn btn--quiet" data-demo="The contact information step would open.">Back</button>
      <button type="button" class="btn btn--primary" data-demo="The agreements step would open.">Continue to agreements</button>
    </div>
  </section>
  <section class="panel demo-stack" aria-label="Bounded modal form error example">
    <h3 class="demo-title">Edit contact details</h3>
    <div class="notice notice--danger">Check the email address before saving.</div>
    <label class="field">
      Email address (required)
      <input class="input" type="email" value="family@" required aria-invalid="true" aria-describedby="reference-email-error">
      <small id="reference-email-error">Enter a complete email address.</small>
    </label>
    <div class="demo-row">
      <button type="button" class="btn btn--quiet" data-demo="The current form would close after the applicable draft handling.">Cancel</button>
      <button type="button" class="btn btn--primary" data-demo="The form would validate and retain the entered values.">Save changes</button>
    </div>
  </section>
</div>`,
    source: [
      { label: "Shared form and review modal", path: "src/components/ui/standard-modal.tsx" },
      { label: "Contextual drawer", path: "src/components/common/Drawer.tsx" },
      { label: "Short confirmation", path: "src/components/ui/alert-dialog.tsx" },
      { label: "Form and focus standards", path: "docs/domain/product.md#interaction-standards" },
    ],
  },
  {
    id: "review-and-confirm",
    title: "Review, payment, and confirmation",
    group: "Workflows",
    description: "Before commitment, show what the family selected, what is due now, and how to correct it. Show a confirmation only after the outcome is verified.",
    covers: [
      "Editable review summary with party, activity, date, and cost",
      "A clear final action that repeats the amount and the outcome",
      "Confirmed completion includes a reference and a next step",
    ],
    preview: String.raw`
<div class="demo-grid">
  <section class="panel demo-stack" aria-label="Payment review example">
    <p class="muted">Step 4 of 4</p>
    <h3 class="demo-title">Review your registration</h3>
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
    <h3 class="demo-title">Spring skills clinic</h3>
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
    title: "Payment recovery and payer access",
    group: "Workflows",
    description: "Separate a confirmed failure from a result still being checked. Keep athlete access separate from authority to pay.",
    covers: [
      "A pending payment keeps its reference and has a status check without a second payment action",
      "A confirmed failure explains the outcome and offers the applicable recovery",
      "A parent can see Avery’s schedule with limited billing access. Hiding Avery entirely or showing another payer’s balance would misrepresent that access.",
    ],
    preview: String.raw`
<div class="demo-grid">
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
    <h3 class="demo-title">Avery’s billing</h3>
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
    title: "Loading, empty, and recovery states",
    group: "Workflows",
    description: "Use the state that reflects what actually happened. Keep recoverable work visible and give users a specific next action whenever one is available.",
    covers: [
      "Initial loading, refresh over known data, and saving are distinct from completion",
      "A new empty view, filtered zero results, and failure have different explanations and actions",
      "Confirmed read-only or denied access gets its own message; on phones keep the recovery action easy to reach",
    ],
    preview: String.raw`
<div class="demo-grid">
  <section class="panel demo-stack" aria-label="Loading example">
    <p class="muted">Loading</p>
    <h3 class="demo-title">Getting your teams…</h3>
    <p>Keep the list frame and current filters visible while results load.</p>
  </section>
  <section class="panel demo-stack" aria-label="Empty list example">
    <p class="muted">Empty list</p>
    <h3 class="demo-title">No teams yet</h3>
    <p>Add the first team for this season.</p>
    <div><button type="button" class="btn btn--primary" data-demo="The add team form would open.">Add team</button></div>
  </section>
  <section class="panel demo-stack" aria-label="No matching results example">
    <p class="muted">Filtered results</p>
    <h3 class="demo-title">No teams match</h3>
    <p>Try a different search or clear the current filters.</p>
    <div><button type="button" class="btn btn--outline" data-demo="The filters would be reset.">Clear filters</button></div>
  </section>
  <section class="panel demo-stack" aria-label="Retryable failure example">
    <p class="muted">Retryable error</p>
    <h3 class="demo-title">Couldn’t load teams</h3>
    <p>Your search and selected filters are still available.</p>
    <div><button type="button" class="btn btn--outline" data-demo="The same search would be retried.">Retry</button></div>
  </section>
  <section class="panel demo-stack" aria-label="Read-only example">
    <p class="muted">Read-only</p>
    <h3 class="demo-title">You can view this roster</h3>
    <p>A team administrator can make changes.</p>
  </section>
  <section class="panel demo-stack" aria-label="Saving example">
    <p class="muted">Saving</p>
    <h3 class="demo-title">Saving your changes…</h3>
    <p>Your selections stay on screen while the save finishes.</p>
    <div><button type="button" class="btn btn--secondary" disabled>Saving…</button></div>
  </section>
</div>`,
    source: [
      { label: "Result, accessibility, and recovery standards", path: "docs/domain/product.md#interaction-standards" },
      { label: "Existing access retry and denied states", path: "src/layouts/AppShellLayout.tsx" },
      { label: "Shared loading placeholder", path: "src/components/ui/skeleton.tsx" },
    ],
  },
];
