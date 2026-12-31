window.referenceFeedback = [
  {
    id: "record-cards",
    title: "Cards and management cards",
    group: "Content",
    description: "Group one related set of facts. Give a management card a titled action area for work on that record.",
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
    <div class="demo-row"><button type="button" class="btn btn--secondary" data-demo="Opened the sample roster.">Manage roster</button></div>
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
    title: "Disclosure, dividers, and split panels",
    group: "Content",
    description: "Use disclosure for optional detail, a divider between related regions, and adjustable space when two work areas need to stay visible.",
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
    title: "Scroll areas, aspect ratio, and carousels",
    group: "Content",
    description: "Keep predictable media proportions. Make overflow and the next items discoverable by keyboard, touch, and scrolling.",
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
    description: "Use tables for exact values and charts for comparisons. Keep labels and values available without hovering or interpreting color.",
    covers: ["Table","Chart","ReportTableTools"],
    preview: String.raw`
<div class="demo-stack">
  <div style="overflow-x:auto">
    <table class="demo-table">
      <caption style="text-align:left;font-weight:600;padding:0 0 .4rem">Clinic attendance</caption>
      <thead><tr><th scope="col">Session</th><th scope="col">Reserved</th><th scope="col">Checked in</th></tr></thead>
      <tbody><tr><th scope="row">Serving</th><td>16</td><td>12</td></tr><tr><th scope="row">Passing</th><td>16</td><td>10</td></tr></tbody>
    </table>
  </div>
  <figure class="panel demo-stack" style="margin:0">
    <figcaption class="demo-title">Checked-in athletes by session</figcaption>
    <div class="demo-stack">
      <div><strong>Serving · 12 of 16</strong><div aria-hidden="true" class="demo-inset" style="background:#ff9655;width:75%;height:10px;margin-top:.3rem;padding:0"></div></div>
      <div><strong>Passing · 10 of 16</strong><div aria-hidden="true" class="demo-inset" style="background:#ff9655;width:62.5%;height:10px;margin-top:.3rem;padding:0"></div></div>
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
    title: "Standard, public, and alert dialogs",
    group: "Overlays",
    description: "Use a focused modal for a short task, a public modal for a guest audience, and an alert dialog for a consequential yes-or-no choice.",
    covers: ["Dialog","StandardModal","PublicModal","AlertDialog"],
    preview: String.raw`
<div class="demo-row">
  <button type="button" class="btn btn--secondary" data-dialog="reference-standard-modal">Open editor</button>
  <button type="button" class="btn btn--secondary" data-dialog="reference-public-modal">Open guest details</button>
  <button type="button" class="btn btn--outline" data-dialog="reference-alert-modal">Review removal</button>
</div>
<dialog id="reference-standard-modal" class="demo-dialog" aria-labelledby="reference-standard-title" aria-describedby="reference-standard-copy">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-standard-title">Edit clinic title</h4>
    <p class="muted" id="reference-standard-copy">This preview uses sample details.</p>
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
    <div class="demo-row"><button class="btn btn--secondary" value="keep" autofocus>Keep draft</button><button class="btn btn--danger" value="remove" data-demo="Sample removal confirmed.">Remove draft</button></div>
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
    id: "contextual-drawers",
    title: "Drawers, sheets, and profile panels",
    group: "Overlays",
    description: "Keep a contextual edit or reference panel close to its originating record, with a clear title and visible exit.",
    covers: ["Drawer","Sheet","SlideOver","ProfileDrawer"],
    preview: String.raw`
<div class="demo-row">
  <button type="button" class="btn btn--secondary" data-dialog="reference-edit-drawer">Edit clinic in a drawer</button>
  <button type="button" class="btn btn--secondary" data-dialog="reference-profile-drawer">Open athlete profile</button>
</div>
<dialog id="reference-edit-drawer" class="demo-dialog demo-drawer" aria-labelledby="reference-drawer-title" aria-describedby="reference-drawer-copy">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-drawer-title">Edit clinic</h4>
    <p class="muted" id="reference-drawer-copy">Spring skills clinic · March 14</p>
    <label class="field">Venue<input class="input" value="Pine Ridge Gym"></label>
    <label class="field">Court<input class="input" value="Court 2"></label>
    <div class="demo-row"><button class="btn btn--quiet" value="cancel">Cancel</button><button class="btn btn--primary" value="save" data-demo="Sample clinic details confirmed.">Save changes</button></div>
  </form>
</dialog>
<dialog id="reference-profile-drawer" class="demo-dialog demo-drawer" aria-labelledby="reference-profile-title">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-profile-title">Riley Hart</h4>
    <p class="muted">Spring 14 Elite · Sample athlete</p>
    <div class="demo-inset"><strong>Season status</strong><p>Enrolled</p></div>
    <button class="btn btn--secondary" value="close">Close profile</button>
  </form>
</dialog>`,
    source: [
      { label: "Drawer primitive", path: "src/components/ui/drawer.tsx" },
      { label: "Common drawer", path: "src/components/common/Drawer.tsx" },
      { label: "Sheet", path: "src/components/ui/sheet.tsx" },
      { label: "Sheet panel options", path: "src/components/ui/sheetPanel.ts" },
      { label: "SlideOver", path: "src/components/common/SlideOver.tsx" },
      { label: "ProfileDrawer", path: "src/components/common/ProfileDrawer.tsx" },
    ],
  },
  {
    id: "menus-and-hints",
    title: "Menus, popovers, hover cards, and tooltips",
    group: "Overlays",
    description: "Use menus for actions and hints for supporting information. Provide a visible keyboard and touch entry to details and context actions.",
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
    <details class="panel">
      <summary>Actions for Riley</summary>
      <div class="demo-stack">
        <button type="button" class="btn btn--quiet" data-demo="Opened the sample athlete details.">View athlete</button>
        <button type="button" class="btn btn--quiet" data-demo="Opened the sample note form.">Add a note</button>
      </div>
    </details>
  </div>
  <div class="demo-row">
    <button type="button" class="btn btn--secondary" popovertarget="reference-venue-popover">Venue information</button>
    <div class="reference-hint">
      <button type="button" class="btn btn--quiet" aria-describedby="reference-check-in-hint">Check-in help ⓘ</button>
      <span class="reference-hint-tip" role="tooltip" id="reference-check-in-hint">Check-in opens 20 minutes before the session.</span>
    </div>
  </div>
  <div id="reference-venue-popover" popover role="region" aria-labelledby="reference-venue-popover-title" style="max-width:min(320px,calc(100% - 2rem));padding:0;border:0;background:none">
    <div class="panel demo-stack">
      <strong id="reference-venue-popover-title">Pine Ridge Gym</strong>
      <p>Use the east doors for Court 2.</p>
      <button type="button" class="btn btn--secondary" popovertarget="reference-venue-popover" popovertargetaction="hide">Close venue information</button>
    </div>
  </div>
  <details class="panel">
    <summary>Riley Hart · quick profile</summary>
    <p class="muted">Spring 14 Elite · Libero</p>
  </details>
  <style>
    .reference-hint { position: relative; }
    .reference-hint-tip { visibility: hidden; position: absolute; inset: 100% auto auto 0; z-index: 2; padding: .55rem .7rem; border-radius: 7px; width: max-content; max-width: min(220px, 62vw); color: #fff; background: #222327; }
    .reference-hint:is(:hover, :focus-within) > .reference-hint-tip { visibility: visible; }
  </style>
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
    title: "Alerts, lifecycle badges, and avatars",
    group: "Feedback",
    description: "Use words for status, color for emphasis, and initials as a fallback when a person has no photograph.",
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
    <span aria-hidden="true" class="demo-inset" style="border-radius:50%;display:grid;place-items:center;width:42px;height:42px;padding:0;font-weight:600">RH</span>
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
    title: "Toasts and refresh",
    group: "Feedback",
    description: "A toast acknowledges a local action. Keep the authoritative status and any necessary recovery action visible on the page.",
    covers: ["Toast","Toaster","Sonner","Notification","Refresh","Inline feedback"],
    preview: String.raw`
<div class="demo-stack">
  <div class="demo-row">
    <button type="button" class="btn btn--primary" data-demo="Sample preferences saved.">Show a success toast</button>
    <button type="button" class="btn btn--secondary" data-demo="Refreshed the sample list.">Refresh list</button>
  </div>
  <div class="notice notice--danger">
    <strong>Couldn’t load the updated roster</strong>
    <p>The previous results are still visible. Try refreshing for the latest version.</p>
    <button type="button" class="btn btn--secondary" data-demo="Retried the sample refresh.">Retry refresh</button>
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
    title: "Loading, progress, empty, and permission states",
    group: "Feedback",
    description: "Say what is happening and what the user can do next. Keep loading placeholders separate from meaningful empty states.",
    covers: ["AppLoader","Skeleton","Progress","Empty state","AccessDenied","FriendlyAccessDenied","RequirePermission"],
    preview: String.raw`
<div class="demo-grid">
  <section class="panel demo-stack" aria-labelledby="reference-loading-title">
    <h4 class="demo-title" id="reference-loading-title">Loading athlete details</h4>
    <span class="demo-inset" aria-hidden="true" style="display:block;opacity:.55;height:14px;max-width:60%;padding:0"></span>
    <span class="demo-inset" aria-hidden="true" style="display:block;opacity:.55;height:14px;max-width:85%;padding:0"></span>
    <label class="field">Sample import · 6 of 10 records<progress value="6" max="10" style="width:100%;accent-color:#ad3a0a">6 of 10</progress></label>
  </section>
  <section class="panel demo-stack" aria-labelledby="reference-empty-title">
    <h4 class="demo-title" id="reference-empty-title">No clinics match your filters</h4>
    <p class="muted">Clear the filters to see every upcoming clinic.</p>
    <button type="button" class="btn btn--secondary" data-demo="Cleared the sample filters.">Clear filters</button>
  </section>
  <section class="panel demo-stack" aria-labelledby="reference-denied-title">
    <h4 class="demo-title" id="reference-denied-title">You don’t have access to this roster</h4>
    <p class="muted">Contact a club administrator if your responsibilities have changed.</p>
    <button type="button" class="btn btn--secondary" data-demo="Returned to the sample teams list.">Back to teams</button>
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
    title: "Unsaved changes, attention, and prerequisites",
    group: "Feedback",
    description: "Keep unsaved edits visible until resolved. Give ongoing issues a clear next step, and name the exact prerequisite that blocks a task.",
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
    <button type="button" class="btn btn--secondary" data-demo="Opened the sample registration.">Review registration</button>
  </section>
  <div class="demo-row"><button type="button" class="btn btn--secondary" data-dialog="reference-prerequisites">View setup requirements</button></div>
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
    title: "Help and contextual guidance",
    group: "Feedback",
    description: "Place a short explanation next to the task and open longer guidance on demand. Give tables help about the information they show.",
    covers: ["StaffHelpDrawer","DataTableHelpDialog","Contextual guidance"],
    preview: String.raw`
<div class="demo-stack">
  <section class="panel demo-stack" aria-labelledby="reference-help-area-title">
    <h4 class="demo-title" id="reference-help-area-title">Clinic registrations</h4>
    <p class="muted">Archived entries remain available through the status filter.</p>
    <div class="demo-row">
      <button type="button" class="btn btn--secondary" data-dialog="reference-help-modal">About this table</button>
      <button type="button" class="btn btn--quiet" data-dialog="reference-help-drawer">Open staff help</button>
    </div>
  </section>
</div>
<dialog id="reference-help-modal" class="demo-dialog" aria-labelledby="reference-help-modal-title">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-help-modal-title">About the registrations table</h4>
    <p>Confirmed registrations have a completed agreement. Pending registrations still need attention.</p>
    <button class="btn btn--secondary" value="close">Close</button>
  </form>
</dialog>
<dialog id="reference-help-drawer" class="demo-dialog demo-drawer" aria-labelledby="reference-help-drawer-title">
  <form method="dialog" class="demo-stack">
    <h4 class="demo-title" id="reference-help-drawer-title">Staff help</h4>
    <details open><summary>Find a registration</summary><p>Use the athlete’s name or filter by session.</p></details>
    <details><summary>Review an agreement</summary><p>Open the registration and select the agreement under Required documents.</p></details>
    <button class="btn btn--secondary" value="close">Close help</button>
  </form>
</dialog>`,
    source: [
      { label: "Staff help drawer", path: "src/components/help/StaffHelpDrawer.tsx" },
      { label: "Table help dialog", path: "src/components/ui/DataTableHelpDialog.tsx" },
      { label: "Enrollment help note", path: "src/components/acceptance/EnrollmentProcessHelpNote.tsx" },
    ],
  },
];
