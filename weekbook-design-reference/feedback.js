window.referenceFeedback = [
  {
    id: "record-cards",
    title: "Cards",
    group: "Content",
    description: "Use a card when a group of facts belongs to one record. Use dividers for repeated rows.",
    rules: [
      ["Shape", "Use the panel color (#FFFFFF in light mode, #202125 in dark mode), a 1 px divider border, 14 px corners and 24 px padding."],
      ["Actions", "Place the record title first and put management actions inside the same card. Use a single link for navigation."],
    ],
    covers: ["Card","ManagementCard"],
    preview: String.raw`
<div class="demo-grid">
  <article class="panel demo-stack" aria-labelledby="reference-card-session">
    <h4 class="demo-title" id="reference-card-session">Spring skills clinic</h4>
    <p class="muted">Saturday, March 14 · 9:00 AM</p>
    <p>12 reserved places at Pine Ridge Gym.</p>
    <div class="demo-row"><button type="button" class="btn btn--quiet" data-demo="Opened the sample clinic.">View clinic</button></div>
  </article>
  <article class="panel demo-stack" aria-labelledby="reference-card-roster">
    <div class="demo-row"><h4 class="demo-title" id="reference-card-roster">Manage roster</h4><span class="badge badge--success">Active</span></div>
    <p class="muted">Spring 14 Elite · 12 athletes</p>
    <div class="demo-row"><button type="button" class="btn btn--outline" data-demo="Opened the sample roster.">Manage roster</button></div>
  </article>
</div>`,
    source: [
      { label: "Card", path: "src/components/ui/card.tsx" },
      { label: "ManagementCard", path: "src/components/ui/management-card.tsx" },
      { label: "TeamCard", path: "src/components/teams/TeamCard.tsx" },
    ],
  },
  {
    id: "disclosure-and-layout",
    title: "Expandable sections",
    group: "Content",
    description: "Use a disclosure for optional details and an accordion for a set of related questions.",
    rules: [
      ["Expansion", "Show the section name and current state. Keep essential instructions and errors visible."],
      ["Split layout", "Divide related panes with one thin line. Stack them when the content becomes cramped."],
    ],
    covers: ["Accordion","Collapsible","Separator","Resizable"],
    preview: String.raw`
<div class="demo-stack">
  <div class="panel demo-stack">
    <h4 class="demo-title">Clinic questions</h4>
    <details name="reference-clinic" open>
      <summary>What should athletes bring?</summary>
      <p class="muted">Court shoes and a water bottle.</p>
    </details>
    <hr style="width:100%;border:0;border-top:1px solid currentColor;opacity:.18;margin:0">
    <details name="reference-clinic">
      <summary>When does check-in open?</summary>
      <p class="muted">Check-in opens 20 minutes before the clinic.</p>
    </details>
  </div>
  <div class="demo-row" style="align-items:stretch">
    <section class="panel demo-stack" aria-label="Adjustable venue panel" style="width:44%;min-width:135px;max-width:68%;resize:horizontal;overflow:auto">
      <strong>Venue details</strong>
      <p class="muted">Drag the lower corner to resize.</p>
    </section>
    <section class="panel demo-stack" aria-label="Session panel" style="flex:1;min-width:125px">
      <strong>Session</strong>
      <details><summary>Show address</summary><p class="muted">Pine Ridge Gym, Court 2.</p></details>
    </section>
  </div>
</div>`,
    source: [
      { label: "Accordion", path: "src/components/ui/accordion.tsx" },
      { label: "Collapsible", path: "src/components/ui/collapsible.tsx" },
      { label: "Separator", path: "src/components/ui/separator.tsx" },
      { label: "Resizable", path: "src/components/ui/resizable.tsx" },
    ],
  },
  {
    id: "media-and-scroll",
    title: "Media and scrolling",
    group: "Content",
    description: "Reserve space for media and show that more items are available in a scrolling row.",
    rules: [
      ["Media", "Reserve the source aspect ratio before loading. Use 16∶9 for a landscape preview."],
      ["Scrolling", "Make the region keyboard reachable. Keep a portion of the following item visible."],
    ],
    covers: ["ScrollArea","AspectRatio","Carousel"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-grid">
    <section class="demo-stack" aria-labelledby="reference-venue-media">
      <h4 class="demo-title" id="reference-venue-media">Venue overview</h4>
      <div class="demo-inset" style="aspect-ratio:16 / 9;display:grid;place-items:center;width:100%">
        <span class="muted">Venue illustration · 16:9</span>
      </div>
    </section>
    <section class="demo-stack" aria-labelledby="reference-venue-rooms">
      <h4 class="demo-title" id="reference-venue-rooms">Venue rooms</h4>
      <div class="panel" role="region" aria-labelledby="reference-venue-rooms" tabindex="0" style="max-height:120px;overflow:auto">
        <ul class="demo-list">
          <li class="demo-row-item">Court 1 · Main entrance</li>
          <li class="demo-row-item">Court 2 · East doors</li>
          <li class="demo-row-item">Court 3 · Upper level</li>
          <li class="demo-row-item">Meeting room · Ground floor</li>
        </ul>
      </div>
    </section>
  </div>
  <section class="demo-stack" aria-labelledby="reference-session-carousel">
    <h4 class="demo-title" id="reference-session-carousel">Upcoming sessions</h4>
    <div class="demo-row" role="region" aria-labelledby="reference-session-carousel" tabindex="0" style="flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity;padding:4px">
      <article class="panel" style="flex:0 0 45%;min-width:170px;scroll-snap-align:start"><strong>March 14</strong><p class="muted">Skills clinic</p></article>
      <article class="panel" style="flex:0 0 45%;min-width:170px;scroll-snap-align:start"><strong>March 21</strong><p class="muted">Serving clinic</p></article>
      <article class="panel" style="flex:0 0 45%;min-width:170px;scroll-snap-align:start"><strong>March 28</strong><p class="muted">Open gym</p></article>
    </div>
    <small class="muted">Scroll or focus the session row and use the arrow keys.</small>
  </section>
</div>`,
    source: [
      { label: "ScrollArea", path: "src/components/ui/scroll-area.tsx" },
      { label: "AspectRatio", path: "src/components/ui/aspect-ratio.tsx" },
      { label: "Carousel", path: "src/components/ui/carousel.tsx" },
    ],
  },
  {
    id: "table-and-chart",
    title: "Tables and charts",
    group: "Content",
    description: "Use a table to look up exact values and a chart to compare them.",
    rules: [
      ["Table", "Left-align names and right-align amounts and counts. Use tabular digits and 1 px row dividers."],
      ["Chart", "Label every value in text. Give related bars the same scale and color."],
    ],
    covers: ["Table","Chart","ReportTableTools"],
    preview: String.raw`
<div class="demo-stack">
  <div style="overflow-x:auto">
    <table class="demo-table numeric">
      <caption style="text-align:left;font-weight:600;padding:0 0 .4rem">Clinic attendance</caption>
      <thead><tr><th scope="col">Session</th><th scope="col">Reserved</th><th scope="col">Checked in</th></tr></thead>
      <tbody><tr><th scope="row">Serving</th><td>16</td><td>12</td></tr><tr><th scope="row">Passing</th><td>16</td><td>10</td></tr></tbody>
    </table>
  </div>
  <figure class="panel demo-stack" style="margin:0">
    <figcaption class="demo-title">Checked-in athletes by session</figcaption>
    <div class="demo-stack">
      <div><strong>Serving · 12 of 16</strong><div aria-hidden="true" class="demo-inset" style="background:var(--orange);width:75%;height:10px;margin-top:.3rem;padding:0"></div></div>
      <div><strong>Passing · 10 of 16</strong><div aria-hidden="true" class="demo-inset" style="background:var(--orange);width:62.5%;height:10px;margin-top:.3rem;padding:0"></div></div>
    </div>
  </figure>
</div>`,
    source: [
      { label: "Table", path: "src/components/ui/table.tsx" },
      { label: "Chart", path: "src/components/ui/chart.tsx" },
      { label: "Report table tools", path: "src/components/reports/ReportTableTools.tsx" },
    ],
  },
  {
    id: "modal-dialogs",
    title: "Dialogs",
    group: "Overlays",
    description: "Center a single short edit or review. Use an alert dialog to confirm a consequential action.",
    rules: [
      ["Layout", "Use a 480 px maximum width, 14 px corners and 24 px padding. Leave 20 px around the dialog on phones. Use one scrolling body with visible title and actions."],
      ["Focus", "Move focus inside when opened and return it to the trigger when closed. Start a destructive choice on the safe action."],
      ["Long tasks", "Move multi-step or extended work to a full page. Keep changes recoverable when a save fails."],
    ],
    covers: ["Dialog","StandardModal","PublicModal","AlertDialog"],
    preview: String.raw`
<div class="demo-row">
  <button type="button" class="btn btn--primary" data-dialog="reference-standard-modal">Open editor</button>
  <button type="button" class="btn btn--outline" data-dialog="reference-public-modal">Open guest details</button>
  <button type="button" class="btn btn--danger-outline" data-dialog="reference-alert-modal">Remove draft</button>
</div>
<dialog id="reference-standard-modal" class="demo-dialog" aria-labelledby="reference-standard-title" aria-describedby="reference-standard-copy">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-standard-title">Edit clinic title</h4>
    <p class="muted" id="reference-standard-copy">Choose the name families will see.</p>
    <label class="field">Clinic title<input class="input" value="Spring skills clinic"></label>
    <div class="demo-row"><button class="btn btn--quiet" value="cancel">Cancel</button><button class="btn btn--primary" value="save" data-demo="Sample change confirmed.">Save title</button></div>
  </form>
</dialog>
<dialog id="reference-public-modal" class="demo-dialog" aria-labelledby="reference-public-title" aria-describedby="reference-public-copy">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-public-title">Before you arrive</h4>
    <p id="reference-public-copy">Check-in opens at 8:40 AM. Use the east doors at Pine Ridge Gym.</p>
    <div class="demo-row"><button class="btn btn--primary" value="close">Done</button></div>
  </form>
</dialog>
<dialog id="reference-alert-modal" class="demo-dialog" role="alertdialog" aria-labelledby="reference-alert-title" aria-describedby="reference-alert-copy">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-alert-title">Remove this draft?</h4>
    <p id="reference-alert-copy">The draft notice will be discarded. Published notices are unaffected.</p>
    <div class="demo-row"><button class="btn btn--outline" value="keep" autofocus>Keep draft</button><button class="btn btn--danger" value="remove" data-demo="Sample removal confirmed.">Remove draft</button></div>
  </form>
</dialog>`,
    source: [
      { label: "Dialog", path: "src/components/ui/dialog.tsx" },
      { label: "Standard modal", path: "src/components/ui/standard-modal.tsx" },
      { label: "Public modal", path: "src/components/ui/public-modal.tsx" },
      { label: "Alert dialog", path: "src/components/ui/alert-dialog.tsx" },
    ],
  },
  {
    id: "menus-and-hints",
    title: "Menus and hints",
    group: "Overlays",
    description: "Label page actions in words. Use the vertical ellipsis for one record, a popover for facts and a tooltip for a short hint.",
    rules: [
      ["Access", "Give context actions and hover details a visible button or disclosure that also works by keyboard and touch."],
      ["Hints", "Show optional hints on focus and hover. Keep essential instructions in the page."],
    ],
    covers: ["DropdownMenu","ContextMenu","Popover","HoverCard","Tooltip"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row" style="align-items:flex-start">
    <details class="panel">
      <summary>Clinic actions</summary>
      <div class="demo-stack">
        <button type="button" class="btn btn--quiet" data-demo="Opened the sample clinic editor.">Edit clinic</button>
        <button type="button" class="btn btn--quiet" data-demo="Sample clinic link selected.">Share clinic</button>
      </div>
    </details>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--outline" popovertarget="reference-venue-popover">Venue information</button>
    <div class="reference-hint">
      <button type="button" class="btn btn--quiet" aria-describedby="reference-check-in-hint">Check-in help ⓘ</button>
      <span class="reference-hint-tip" role="tooltip" id="reference-check-in-hint">Check-in opens 20 minutes before the session.</span>
    </div>
  </div>
  <div id="reference-venue-popover" popover role="region" aria-labelledby="reference-venue-popover-title" style="max-width:min(320px,calc(100% - 2rem));padding:0;border:0;background:none">
    <div class="panel demo-stack">
      <strong id="reference-venue-popover-title">Pine Ridge Gym</strong>
      <p>Use the east doors for Court 2.</p>
      <button type="button" class="btn btn--outline" popovertarget="reference-venue-popover" popovertargetaction="hide">Close venue information</button>
    </div>
  </div>
  <div class="demo-heading panel">
    <details>
      <summary>Riley Hart · quick profile</summary>
      <p class="muted">Spring 14 Elite · Libero</p>
    </details>
    ${rowActionButton('player', 'Player actions for Riley Hart')}
    <div class="action-menu" id="player-menu" popover role="menu" aria-labelledby="player-actions">
      <button type="button" role="menuitem" tabindex="-1" data-demo="Opened the sample athlete details.">View athlete</button>
      <button type="button" role="menuitem" tabindex="-1" data-demo="Opened the sample note form.">Add a note</button>
    </div>
  </div>
  <a href="#vertical-ellipsis">Vertical ellipsis menu guidelines</a>
</div>`,
    source: [
      { label: "Dropdown menu", path: "src/components/ui/dropdown-menu.tsx" },
      { label: "Context menu", path: "src/components/ui/context-menu.tsx" },
      { label: "Popover", path: "src/components/ui/popover.tsx" },
      { label: "Hover card", path: "src/components/ui/hover-card.tsx" },
      { label: "Tooltip", path: "src/components/ui/tooltip.tsx" },
    ],
  },
  {
    id: "alerts-and-status",
    title: "Status and identity",
    group: "Feedback",
    description: "Use a short text badge for record status. Use an alert when someone needs an explanation or action.",
    rules: [
      ["Color", "Use green for active or successful, warm orange for draft or attention, neutral for history and red for failure."],
      ["Identity", "Use a 40 px circular photo with an initials fallback. Keep the person’s name next to it."],
    ],
    covers: ["Alert","Badge","LifecycleBadge","Avatar","DirectoryResultAvatar","StatusBadge"],
    preview: String.raw`
<div class="demo-stack">
  <div class="notice notice--warn"><strong>Review needed</strong><p>One registration still needs an agreement.</p></div>
  <div class="notice notice--success"><strong>Attendance recorded</strong><p>12 athletes are checked in.</p></div>
  <div class="demo-row">
    <span class="badge badge--success">Active</span>
    <span class="badge badge--warning">Draft</span>
    <span class="badge">Archived</span>
    <span class="badge badge--danger">Failed</span>
  </div>
  <div class="demo-row">
    <span aria-hidden="true" class="indicator">RH</span>
    <div><strong>Riley Hart</strong><p class="muted">Spring 14 Elite</p></div>
  </div>
</div>`,
    source: [
      { label: "Alert", path: "src/components/ui/alert.tsx" },
      { label: "Badge", path: "src/components/ui/badge.tsx" },
      { label: "LifecycleBadge", path: "src/components/common/LifecycleBadge.tsx" },
      { label: "StatusBadge", path: "src/components/admin/StatusBadge.tsx" },
      { label: "Avatar", path: "src/components/ui/avatar.tsx" },
      { label: "DirectoryResultAvatar", path: "src/components/common/DirectoryResultAvatar.tsx" },
    ],
  },
  {
    id: "toasts-and-refresh",
    title: "Notifications",
    group: "Feedback",
    description: "Use a brief toast to acknowledge success. Keep failures and recovery actions visible inline.",
    rules: [
      ["Refresh", "Leave prior results visible and mark them as out of date when a refresh fails."],
      ["Recovery", "Put Retry beside the failure. Keep the previous query and filters."],
    ],
    covers: ["Toast","Toaster","Sonner","Notification","Refresh","Inline feedback"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <button type="button" class="btn btn--primary" data-demo="Sample preferences saved.">Show a success toast</button>
    <button type="button" class="btn btn--outline" data-demo="Refreshed the sample list.">Refresh list</button>
  </div>
  <div class="notice notice--danger">
    <strong>Couldn’t load the updated roster</strong>
    <p>The previous results are still visible. Try refreshing for the latest version.</p>
    <button type="button" class="btn btn--outline" data-demo="Retried the sample refresh.">Retry refresh</button>
  </div>
</div>`,
    source: [
      { label: "Toast", path: "src/components/ui/toast.tsx" },
      { label: "Toaster", path: "src/components/ui/toaster.tsx" },
      { label: "Sonner", path: "src/components/ui/sonner.tsx" },
      { label: "Toast hook", path: "src/components/ui/use-toast.ts" },
      { label: "Common toast functions", path: "src/components/common/toast.ts" },
      { label: "Portal inline feedback", path: "src/components/portal/PortalInlineFeedback.tsx" },
    ],
  },
  {
    id: "loading-empty-access",
    title: "Loading and access",
    group: "Feedback",
    description: "Match the message to what the system knows. Give users a clear next action.",
    rules: [
      ["Loading", "Reserve the layout with placeholders. Use a progress bar when the total is known."],
      ["Access", "Show a confirmed denial separately from a failed check. A failed check needs a retry."],
    ],
    covers: ["AppLoader","Skeleton","Progress","Empty state","AccessDenied","FriendlyAccessDenied","RequirePermission"],
    preview: String.raw`
<div class="demo-grid">
  <section class="panel demo-stack" aria-labelledby="reference-loading-title">
    <h4 class="demo-title" id="reference-loading-title">Loading athlete details</h4>
    <span class="demo-inset" aria-hidden="true" style="display:block;height:16px;max-width:60%;padding:0;background:var(--line)"></span>
    <span class="demo-inset" aria-hidden="true" style="display:block;height:16px;max-width:85%;padding:0;background:var(--line)"></span>
    <label class="field">Sample import · 6 of 10 records<progress value="6" max="10" style="width:100%">6 of 10</progress></label>
  </section>
  <section class="panel demo-stack" aria-labelledby="reference-empty-title">
    <h4 class="demo-title" id="reference-empty-title">No clinics match your filters</h4>
    <p class="muted">Clear the filters to see every upcoming clinic.</p>
    <button type="button" class="btn btn--outline" data-demo="Cleared the sample filters.">Clear filters</button>
  </section>
  <section class="panel demo-stack" aria-labelledby="reference-denied-title">
    <h4 class="demo-title" id="reference-denied-title">You don’t have access to this roster</h4>
    <p class="muted">Contact a club administrator if your responsibilities have changed.</p>
    <button type="button" class="btn btn--outline" data-demo="Returned to the sample teams list.">Back to teams</button>
  </section>
</div>`,
    source: [
      { label: "AppLoader", path: "src/components/ui/app-loader.tsx" },
      { label: "Skeleton", path: "src/components/ui/skeleton.tsx" },
      { label: "Progress", path: "src/components/ui/progress.tsx" },
      { label: "Access denied", path: "src/components/common/AccessDenied.tsx" },
      { label: "Friendly access denied", path: "src/components/common/FriendlyAccessDenied.tsx" },
      { label: "Require permission", path: "src/components/auth/RequirePermission.tsx" },
    ],
  },
  {
    id: "attention-and-prerequisites",
    title: "Pending work",
    group: "Feedback",
    description: "Keep unresolved work visible until the issue has been resolved.",
    rules: [
      ["Unsaved changes", "Show Save changes and Discard near the edit until it succeeds or the user chooses to discard."],
      ["Prerequisites", "Name what is missing and provide a direct route to resolve it."],
    ],
    covers: ["UnsavedChangesBar","StaffAttentionNotice","FeaturePrerequisitesDialog"],
    preview: String.raw`
<div class="demo-stack">
  <section class="demo-inset demo-stack" aria-labelledby="reference-unsaved-title">
    <strong id="reference-unsaved-title">You have unsaved changes</strong>
    <div class="demo-row">
      <button type="button" class="btn btn--quiet" data-demo="Discarded the sample edits.">Discard</button>
      <button type="button" class="btn btn--primary" data-demo="Saved the sample edits.">Save changes</button>
    </div>
  </section>
  <section class="notice notice--warn" aria-labelledby="reference-attention-title">
    <strong id="reference-attention-title">One registration needs review</strong>
    <p>Riley Hart’s agreement is still pending.</p>
    <button type="button" class="btn btn--outline" data-demo="Opened the sample registration.">Review registration</button>
  </section>
  <div class="demo-row"><button type="button" class="btn btn--outline" data-dialog="reference-prerequisites">View setup requirements</button></div>
</div>
<dialog id="reference-prerequisites" class="demo-dialog" aria-labelledby="reference-prerequisites-title" aria-describedby="reference-prerequisites-copy">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-prerequisites-title">Before opening registration</h4>
    <p id="reference-prerequisites-copy">Publish the season and assign the clinic a venue.</p>
    <div class="demo-row"><button class="btn btn--quiet" value="close">Close</button><button class="btn btn--primary" value="open" data-demo="Opened the sample setup checklist.">View setup checklist</button></div>
  </form>
</dialog>`,
    source: [
      { label: "Unsaved changes bar", path: "src/components/common/UnsavedChangesBar.tsx" },
      { label: "Staff attention notice", path: "src/components/ui/staff-attention-notice.tsx" },
      { label: "Feature prerequisites dialog", path: "src/components/common/FeaturePrerequisitesDialog.tsx" },
    ],
  },
  {
    id: "contextual-help",
    title: "Contextual help",
    group: "Feedback",
    description: "Place short instructions next to the task. Use a centered dialog for definitions that take longer to read.",
    rules: [
      ["Inline", "Keep important requirements visible. Expand optional steps below the relevant control."],
      ["Table help", "Describe how to interpret the data. Return focus to the trigger when the dialog closes."],
    ],
    covers: ["Staff help","Table help","Contextual guidance"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-heading">
    <h3>Clinic registrations</h3>
    <button type="button" class="btn btn--outline" data-dialog="reference-help-modal">About this table</button>
  </div>
  <p class="muted">Use the status filter to include archived registrations.</p>
  <details>
    <summary>How do I review an agreement?</summary>
    <p>Open the registration and choose the agreement under Required documents.</p>
  </details>
</div>
<dialog id="reference-help-modal" class="demo-dialog" aria-labelledby="reference-help-title">
  <form method="dialog" class="demo-stack">
    <h3 id="reference-help-title">Registration status</h3>
    <p>Confirmed registrations have a completed agreement. Pending registrations still need attention.</p>
    <div class="demo-row"><button class="btn btn--primary" value="close">Done</button></div>
  </form>
</dialog>`,
    source: [
      { label: "Table help dialog", path: "src/components/ui/DataTableHelpDialog.tsx" },
      { label: "Enrollment help note", path: "src/components/acceptance/EnrollmentProcessHelpNote.tsx" },
    ],
  },
];
