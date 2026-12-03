/* global $, $$, COACHES, COURTS, DAYS, FACILITIES, TODAY, action, actions, assignments, cancel, closeDialog, coachValues, coachesField, courtOptions, datedPreview, dayOf, dialog, dialogData:writable, dn, dv, esc, field, fmt, hint, icon, input, issues, makeSuggestion, matchException, minutes, niceDate, numbered, openDialog, options, persist, plan, primary, render, seasonPlan, select, state, stats, timeInput, timeRange, toast, ui, uid -- Shared classic scripts loaded by index.html. */
/* eslint no-unused-vars: ["error",{"varsIgnorePattern":"^(actualPage|exceptionsPage|reviewPage)$"}] -- Named values consumed by sibling browser scripts. */
"use strict";
const scopeText = (e) =>
  [
    e.facility < 0 ? "All facilities" : FACILITIES[e.facility],
    e.court ? "Court " + e.court : "",
    e.teams.length ? e.teams.map((t) => state.teams[t].name).join(", ") : "",
    e.start || e.end !== 1440 ? timeRange(e) : "",
  ]
    .filter(Boolean)
    .join(" · ");
function exceptionsPage() {
  return (
    '<div class="work-heading"><div><h2>Season exceptions</h2><p>Skip specific dates while keeping the normal weekly plan.</p></div>' +
    action("exception-new", "Add exception", {
      ico: "Plus",
      className: "ink",
    }) +
    '</div><div class="table-panel table-scroll"><table class="data"><thead><tr><th>Reason</th><th>Dates</th><th>Applies to</th><th>Affected practices</th><th></th></tr></thead><tbody>' +
    [...state.exceptions]
      .sort((a, b) => a.first.localeCompare(b.first))
      .map(
        (e) =>
          "<tr><th>" +
          esc(e.reason) +
          "</th><td>" +
          niceDate(e.first) +
          (e.first === e.last ? "" : " – " + niceDate(e.last)) +
          "</td><td>" +
          esc(scopeText(e)) +
          "</td><td>" +
          action(
            "exception-inspect",
            String(plan.affected.get(e.id).length) + " practices",
            { className: "text-btn", data: 'data-id="' + e.id + '"' },
          ) +
          "</td><td>" +
          action("exception-edit", "Edit", {
            className: "quiet",
            data: 'data-id="' + e.id + '"',
          }) +
          "</td></tr>",
      )
      .join("") +
    '</tbody></table></div><p class="footnote">' +
    fmt(plan.excluded.length) +
    " unique practices excluded across the season. A practice covered by two exceptions is counted once.</p>"
  );
}
function exceptionEditor(e) {
  const create = !e;
  e = e || {
    id: uid(),
    reason: "",
    first: state.first,
    last: state.first,
    facility: -1,
    court: 0,
    start: 0,
    end: 1440,
    teams: [],
  };
  dialogData = { type: "exception", e, create, lastFirst: e.first };
  const teamChecks = state.teams
    .filter((t) => t.included)
    .map(
      (t) =>
        '<label><input type="checkbox" name="ex-team" value="' +
        t.id +
        '" ' +
        (e.teams.includes(t.id) ? "checked" : "") +
        ">" +
        esc(t.name) +
        "</label>",
    )
    .join("");
  openDialog(
    create ? "Add season exception" : "Edit season exception",
    field(
      "Reason",
      input(
        "ex-reason",
        "text",
        e.reason,
        'maxlength="100" placeholder="e.g. Spring break"',
      ),
    ) +
      '<div class="field-grid">' +
      field("From", input("ex-first", "date", e.first)) +
      field("Through", input("ex-last", "date", e.last)) +
      field(
        "Facility",
        select(
          "ex-f",
          options(
            [[-1, "All facilities"], ...numbered(FACILITIES)],
            e.facility,
          ),
        ),
      ) +
      field(
        "Court",
        select(
          "ex-c",
          options(
            [
              [0, "All courts"],
              ...Array.from({ length: COURTS[e.facility] || 0 }, (_, i) => [
                i + 1,
                "Court " + (i + 1),
              ]),
            ],
            e.court,
          ),
        ),
      ) +
      field(
        "From time (optional)",
        input("ex-start", "time", e.start ? timeInput(e.start) : ""),
      ) +
      field(
        "Until (optional)",
        input("ex-end", "time", e.end < 1440 ? timeInput(e.end) : ""),
      ) +
      "</div>" +
      '<details class="coach-picker"><summary>Limit to selected teams</summary><p>Leave all unchecked to include every team.</p><div>' +
      teamChecks +
      '</div></details><div id="ex-preview"></div>' +
      (!create
        ? action("exception-remove", "Remove exception", {
            className: "text-btn",
          })
        : ""),
    cancel() + primary("exception-save", "Save exception"),
    "drawer",
  );
  exceptionPreview();
}
function exceptionPreview() {
  const e = {
    id: dialogData.e.id,
    reason: dv("ex-reason").trim(),
    first: dv("ex-first"),
    last: dv("ex-last"),
    facility: dn("ex-f"),
    court: dn("ex-c"),
    start: dv("ex-start") ? minutes(dv("ex-start")) : 0,
    end: dv("ex-end") ? minutes(dv("ex-end")) : 1440,
    teams: $$('[name="ex-team"]:checked', dialog).map((el) => Number(el.value)),
  };
  const valid =
    e.reason &&
    e.first >= state.first &&
    e.last <= state.last &&
    e.first <= e.last &&
    e.end > e.start;
  const affected = plan.candidates.filter((p) => matchException(p, e));
  const cancelIds = state.actual
    .filter((p) => !p.canceled && p.date >= TODAY && matchException(p, e))
    .map((p) => p.id);
  $("#ex-preview", dialog).innerHTML = hint(
    !valid
      ? "Enter a reason and a valid date and time range inside the season."
      : fmt(affected.length) +
          " planned practices affected." +
          (cancelIds.length
            ? " Saving will cancel " +
              cancelIds.length +
              " already created future practices."
            : ""),
  );
  const btn = $('[data-action="exception-save"]', dialog);
  btn.disabled = !valid;
  btn.textContent = cancelIds.length
    ? "Save and cancel " + cancelIds.length + " practices"
    : "Save exception";
  return { e, valid, cancelIds };
}
function practiceList(rows, limit = 40) {
  return (
    '<div class="bounded"><table class="data"><thead><tr><th>Date</th><th>Team</th><th>Practice</th></tr></thead><tbody>' +
    rows
      .slice(0, limit)
      .map(
        (p) =>
          "<tr><td>" +
          niceDate(p.date, true) +
          "</td><td>" +
          esc(state.teams[p.team].name) +
          "</td><td>" +
          timeRange(p) +
          "<small>" +
          FACILITIES[p.facility] +
          " · Court " +
          p.court +
          "</small></td></tr>",
      )
      .join("") +
    '</tbody></table></div><p class="footnote">' +
    Math.min(limit, rows.length) +
    " of " +
    fmt(rows.length) +
    " practices shown.</p>"
  );
}
function reviewPage() {
  const warnings = plan.issues.filter((f) => f.warning),
    remaining = stats.teams - stats.full;
  const row = (k, v) =>
    "<div><span>" + k + "</span><b>" + fmt(v) + "</b></div>";
  const conflicts = plan.issues
    .map((g, i) => {
      const p = state.weekly.find((w) => w.id === g.sample.series) || g.sample,
        other = g.counterpart;

      const shared = other
        ? p.coaches
            .filter((c) => other.coaches.includes(c))
            .map((c) => COACHES[c])
            .join(", ")
        : "";
      const record = (w) =>
        "<p><b>" +
        esc(state.teams[w.team].name) +
        "</b> · " +
        DAYS[w.day].slice(0, 3) +
        " " +
        timeRange(w) +
        " · " +
        esc(FACILITIES[w.facility]) +
        " · Court " +
        w.court +
        "</p>";
      return (
        '<article class="issue-row"><div>' +
        icon("TriangleAlert") +
        "<strong>" +
        esc(g.kind) +
        '</strong><span class="' +
        (g.warning ? "warning-label" : "blocking-label") +
        '">' +
        (g.warning ? "Warning" : "Blocking") +
        "</span></div>" +
        record(p) +
        (other ? record(other) : "<p>" + esc(g.message) + "</p>") +
        (g.kind === "Coach overlap" && shared
          ? "<p>Shared coach · " + esc(shared) + "</p>"
          : "") +
        "<div>" +
        action("issue-dates", "Inspect " + g.dates.size + " dates", {
          className: "text-btn",
          data: 'data-i="' + i + '"',
        }) +
        action("edit", "Change assignment", {
          data: 'data-id="' + p.id + '"',
        }) +
        (g.existingId
          ? action("dated-edit", "Inspect dated practice", {
              data: 'data-id="' + g.existingId + '"',
            })
          : !g.warning
            ? action("resolve", "Find available space", {
                data: 'data-id="' + p.id + '"',
              })
            : "") +
        "</div></article>"
      );
    })
    .join("");
  return (
    '<div class="work-heading"><div><h2>Season review</h2><p>' +
    niceDate(state.first, true) +
    " – " +
    niceDate(state.last, true) +
    "</p></div>" +
    action("page", "Back to weekly plan", {
      ico: "ArrowLeft",
      data: 'data-key="weekly"',
    }) +
    '</div><div class="review-layout"><section class="sheet"><h3>Before creating practices</h3><div class="status-line">' +
    icon(issues.length ? "TriangleAlert" : "CircleCheck") +
    "<b>" +
    (issues.length
      ? issues.length +
        " blocking " +
        (issues.length === 1 ? "issue" : "issues") +
        " to resolve"
      : plan.pending.length
        ? "Ready for creation"
        : !assignments.length
          ? "Add weekly practices to get started"
          : "No new practices to create") +
    "</b></div>" +
    conflicts +
    (remaining
      ? '<div class="issue-row"><div>' +
        icon("Flag") +
        "<b>" +
        remaining +
        ' teams below their weekly target</b><span class="warning-label">Warning</span></div><p>You can create the assigned practices now and add more later.</p>' +
        action("incomplete-list", "See incomplete teams", {
          className: "text-btn",
        }) +
        "</div>"
      : "") +
    '<div class="sheet-end">' +
    action("page", "Review " + state.exceptions.length + " exceptions", {
      ico: "CalendarX2",
      data: 'data-key="exceptions"',
    }) +
    '</div></section><section class="sheet"><h3>Practice count</h3><p>' +
    stats.teams +
    " teams · " +
    new Set(assignments.map((w) => w.facility)).size +
    " facilities · " +
    new Set(assignments.map((w) => w.facility + "/" + w.court)).size +
    ' courts</p><div class="ledger">' +
    row("Weekly assignments", assignments.length) +
    row("Dated practices before exceptions", plan.candidates.length) +
    row("Excluded by exceptions", plan.excluded.length) +
    row("Already created", plan.matched) +
    (plan.canceled ? row("Previously canceled", plan.canceled) : "") +
    (plan.past ? row("Earlier dates left alone", plan.past) : "") +
    row("New practices", plan.pending.length) +
    "</div>" +
    action("preview-dates", "Inspect planned practices", {
      className: "text-btn",
    }) +
    '<div class="sheet-end">' +
    action("create", "Create " + fmt(plan.pending.length) + " practices", {
      ico: "CalendarCheck2",
      className: "primary",
      disabled: !!issues.length || !plan.pending.length,
    }) +
    "</div><small>" +
    issues.length +
    " blocking · " +
    (warnings.length + remaining) +
    " warnings</small></section></div>"
  );
}
function actualPage() {
  const all = state.actual.filter((p) => !p.canceled),
    rows = all
      .filter(
        (p) =>
          (!ui.from || p.date >= ui.from) &&
          (!ui.to || p.date <= ui.to) &&
          (ui.af < 0 || p.facility === ui.af) &&
          (!ui.ac || p.court === ui.ac) &&
          (ui.at < 0 || p.team === ui.at),
      )
      .sort(
        (a, b) =>
          a.date.localeCompare(b.date) ||
          a.start - b.start ||
          a.court - b.court,
      );
  const pages = Math.max(1, Math.ceil(rows.length / 40));
  ui.actualPage = Math.min(ui.actualPage, pages - 1);
  const fInput = (id, k, value) =>
    '<input id="' +
    id +
    '" type="date" data-filter="' +
    k +
    '" value="' +
    esc(value) +
    '">';
  return (
    '<div class="work-heading"><div><h2>Dated practices</h2><p>' +
    fmt(all.length) +
    " individual practices created for this season.</p></div></div>" +
    (all.length
      ? '<div class="table-panel"><div class="table-tools dated-tools">' +
        field("From", fInput("date-from", "from", ui.from)) +
        field("Through", fInput("date-to", "to", ui.to)) +
        field(
          "Team",
          '<select data-filter="at">' +
            options(
              [[-1, "All teams"], ...state.teams.map((t) => [t.id, t.name])],
              ui.at,
            ) +
            "</select>",
        ) +
        field(
          "Facility",
          '<select data-filter="af">' +
            options([[-1, "All facilities"], ...numbered(FACILITIES)], ui.af) +
            "</select>",
        ) +
        field(
          "Court",
          '<select data-filter="ac">' +
            options(
              [
                [0, "All courts"],
                ...Array.from({ length: COURTS[ui.af] || 8 }, (_, i) => [
                  i + 1,
                  "Court " + (i + 1),
                ]),
              ],
              ui.ac,
            ) +
            "</select>",
        ) +
        '</div><div class="table-scroll"><table class="data"><thead><tr><th>Date</th><th>Team</th><th>Time</th><th>Location</th><th>Coaches</th><th></th></tr></thead><tbody>' +
        rows
          .slice(ui.actualPage * 40, ui.actualPage * 40 + 40)
          .map(
            (p) =>
              "<tr><td>" +
              DAYS[dayOf(p.date)].slice(0, 3) +
              ", " +
              niceDate(p.date) +
              "</td><th>" +
              esc(state.teams[p.team].name) +
              (p.custom ? "<small>Individually changed</small>" : "") +
              "</th><td>" +
              timeRange(p) +
              "</td><td>" +
              FACILITIES[p.facility] +
              " · Court " +
              p.court +
              "</td><td>" +
              esc(p.coaches.map((c) => COACHES[c]).join(", ") || "—") +
              "</td><td>" +
              action("dated-edit", p.date < TODAY ? "View" : "Edit", {
                data: 'data-id="' + p.id + '"',
              }) +
              "</td></tr>",
          )
          .join("") +
        '</tbody></table></div><div class="pager">' +
        fmt(rows.length) +
        " matches · Page " +
        (ui.actualPage + 1) +
        " of " +
        pages +
        '<span class="push"></span>' +
        action("prev", "Previous", { disabled: !ui.actualPage }) +
        action("next", "Next", { disabled: ui.actualPage >= pages - 1 }) +
        "</div></div>"
      : '<div class="sheet empty"><h3>No dated practices yet</h3><p>Review the weekly plan and exceptions to create the season’s individual practices.</p>' +
        action("page", "Review season", {
          className: "primary",
          data: 'data-key="review"',
        }) +
        "</div>")
  );
}
function datedEditor(p) {
  if (p.date < TODAY) {
    openDialog(
      "Past practice",
      practiceList([p]) + hint("Past practices are preserved."),
    );
    return;
  }
  dialogData = { type: "dated", p, duration: p.end - p.start };
  openDialog(
    "Edit dated practice",
    "<h3>" +
      esc(state.teams[p.team].name) +
      "</h3><p>" +
      DAYS[dayOf(p.date)] +
      " · " +
      niceDate(p.date, true) +
      "</p>" +
      field("Practice date", input("date", "date", p.date)) +
      '<div class="field-grid">' +
      field(
        "Facility",
        select("df", options(numbered(FACILITIES), p.facility)),
      ) +
      field("Court", select("dc", courtOptions(p.facility, p.court))) +
      field("Start", input("ds", "time", timeInput(p.start))) +
      field("End", input("de", "time", timeInput(p.end))) +
      "</div>" +
      coachesField(p.coaches) +
      field(
        "Apply change to",
        select("scope", options([["one", "This practice only"]], "one")),
      ) +
      '<div id="dated-preview" aria-live="polite"></div>',
    cancel() + primary("save-dated", "Apply change"),
    "drawer",
  );
  datedFeedback();
}
function datedFeedback() {
  const p = dialogData.p,
    values = {
      date: dv("date"),
      facility: dn("df"),
      court: dn("dc"),
      start: minutes(dv("ds")),
      end: minutes(dv("de")),
      coaches: coachValues(),
    };
  const changes = Object.fromEntries(
    Object.entries(values).filter(
      ([k, v]) => JSON.stringify(v) !== JSON.stringify(p[k]),
    ),
  );
  const scopes = [["one", "This practice only"]],
    n = state.actual.filter(
      (q) => !q.canceled && !q.custom && q.date >= p.date && q.team === p.team,
    );
  if (!changes.date && !p.custom && Object.keys(changes).length) {
    if (n.filter((q) => q.series === p.series).length > 1)
      scopes.push([
        "series",
        "This and following in this " + DAYS[dayOf(p.date)] + " assignment",
      ]);
    if (n.some((q) => q.series !== p.series))
      scopes.push(["team", "All remaining assignments for this team"]);
  }
  const previous = dv("scope");
  $("#scope", dialog).innerHTML = options(
    scopes,
    scopes.some(([s]) => s === previous) ? previous : "one",
  );
  const result = datedPreview(state, p, changes, dv("scope")),
    changed = Object.keys(changes).length;
  const days = [
    ...new Set(result.proposed.map((q) => DAYS[dayOf(q.date)])),
  ].join(", ");
  $("#dated-preview", dialog).innerHTML = !changed
    ? hint("Choose a change to preview its impact.")
    : hint(
        result.proposed.length +
          " practices · " +
          days +
          (dv("scope") !== "one"
            ? ". Individually changed practices will be preserved."
            : ""),
      ) +
      result.problems
        .slice(0, 3)
        .map((m) => hint(m, true))
        .join("") +
      result.warnings
        .slice(0, 2)
        .map((m) => hint("Warning · " + m))
        .join("");
  $('[data-action="save-dated"]', dialog).disabled =
    !changed || !!result.problems.length || !result.proposed.length;
  return result;
}
function plannedInspector(list, title) {
  dialogData = { type: "inspect", list, title };
  openDialog(
    title,
    '<div class="field-grid">' +
      field(
        "Team",
        select(
          "ip-team",
          options(
            [
              [-1, "All teams"],
              ...state.teams
                .filter((t) => t.included)
                .map((t) => [t.id, t.name]),
            ],
            -1,
          ),
        ),
      ) +
      field("Date", input("ip-date", "date", "")) +
      '</div><div id="ip-results"></div>',
  );
  inspectFilter();
}
function inspectFilter() {
  const rows = dialogData.list.filter(
    (p) =>
      (dn("ip-team") < 0 || p.team === dn("ip-team")) &&
      (!dv("ip-date") || p.date === dv("ip-date")),
  );
  $("#ip-results", dialog).innerHTML = practiceList(rows);
}
Object.assign(actions, {
  "exception-new": () => exceptionEditor(),
  "exception-edit": (b) =>
    exceptionEditor(state.exceptions.find((e) => e.id === b.dataset.id)),
  "exception-inspect": (b) =>
    plannedInspector(plan.affected.get(b.dataset.id), "Affected practices"),
  "exception-save": () => {
    const { e, valid, cancelIds } = exceptionPreview();
    if (!valid) return;
    const n = structuredClone(state),
      ids = new Set(cancelIds);
    n.exceptions = n.exceptions.filter((x) => x.id !== e.id).concat(e);
    n.actual.forEach((p) => {
      if (ids.has(p.id)) p.canceled = true;
    });
    persist(n, "Season exception saved.");
  },
  "exception-remove": () => {
    const n = structuredClone(state);
    n.exceptions = n.exceptions.filter((e) => e.id !== dialogData.e.id);
    persist(
      n,
      "Exception removed. Previously canceled practices stay canceled.",
    );
  },
  resolve: (b) => {
    const p = state.weekly.find((w) => w.id === b.dataset.id);
    if (p) makeSuggestion(p);
  },
  "issue-dates": (b) => {
    const g = plan.issues[Number(b.dataset.i)];
    openDialog(
      g.kind + " · " + g.dates.size + " affected dates",
      "<p>" +
        esc(state.teams[g.sample.team].name) +
        " · " +
        timeRange(g.sample) +
        '</p><ul class="date-chips">' +
        [...g.dates]
          .sort()
          .map((d) => "<li>" + niceDate(d, true) + "</li>")
          .join("") +
        "</ul>" +
        action("exclude-date", "Exclude a date for this team", {
          data: 'data-i="' + b.dataset.i + '"',
        }),
    );
  },
  "exclude-date": (b) => {
    const g = plan.issues[Number(b.dataset.i)],
      date = [...g.dates].sort()[0];
    exceptionEditor({
      id: uid(),
      reason: "Team schedule conflict",
      first: date,
      last: date,
      facility: g.sample.facility,
      court: g.sample.court,
      start: g.sample.start,
      end: g.sample.end,
      teams: [g.sample.team],
    });
  },
  "incomplete-list": () => {
    Object.assign(ui, {
      view: "team",
      page: "weekly",
      all: false,
      query: "",
      program: "all",
    });
    render();
  },
  "preview-dates": () =>
    plannedInspector(plan.pending, "Planned new practices"),
  create: () => {
    const verify = seasonPlan(state);
    if (!verify.pending.length || verify.issues.some((f) => !f.warning)) {
      toast("Review the current schedule before creating practices.");
      render();
      return;
    }
    const n = structuredClone(state);
    n.actual.push(...verify.pending);
    n.created = true;
    if (persist(n, fmt(verify.pending.length) + " practices created."))
      openDialog(
        "Season schedule created",
        '<div class="completion">' +
          icon("CalendarCheck2") +
          "<h3>" +
          fmt(verify.pending.length) +
          " practices created</h3><p>Each practice now has its own date, court and team. You can review or change individual dates.</p></div>",
        action("return-review", "Back to review") +
          primary("show-actual", "View dated practices"),
      );
  },
  "return-review": closeDialog,
  "show-actual": () => {
    closeDialog();
    ui.page = "actual";
    render();
  },
  prev: () => {
    ui.actualPage--;
    render();
  },
  next: () => {
    ui.actualPage++;
    render();
  },
  "dated-edit": (b) =>
    datedEditor(state.actual.find((p) => p.id === b.dataset.id)),
  "save-dated": () => {
    const result = datedFeedback();
    if (
      result.problems.length ||
      !result.proposed.length ||
      $('[data-action="save-dated"]', dialog).disabled
    )
      return;
    const revised = new Map(result.proposed.map((p) => [p.id, p]));
    const n = structuredClone(state);
    n.actual = n.actual.map((p) => revised.get(p.id) || p);
    persist(n, revised.size + " dated practices updated.");
  },
});
dialog.addEventListener("input", (e) => {
  if ($("#ex-preview", dialog) && e.target.id === "ex-reason")
    exceptionPreview();
});
dialog.addEventListener("change", (e) => {
  if ($("#ex-preview", dialog)) {
    if (e.target.id === "ex-f")
      $("#ex-c", dialog).innerHTML = options(
        [
          [0, "All courts"],
          ...Array.from({ length: COURTS[dn("ex-f")] || 0 }, (_, i) => [
            i + 1,
            "Court " + (i + 1),
          ]),
        ],
        0,
      );
    if (e.target.id === "ex-first") {
      if (
        dv("ex-last") === dialogData.lastFirst ||
        dv("ex-last") < dv("ex-first")
      )
        $("#ex-last", dialog).value = dv("ex-first");
      dialogData.lastFirst = dv("ex-first");
    }
    exceptionPreview();
  }
  if ($("#dated-preview", dialog)) {
    if (e.target.id === "df")
      $("#dc", dialog).innerHTML = courtOptions(dn("df"), 1);
    if (e.target.id === "ds")
      $("#de", dialog).value = timeInput(
        minutes(dv("ds")) + dialogData.duration,
      );
    if (e.target.id === "de" && minutes(dv("de")) > minutes(dv("ds")))
      dialogData.duration = minutes(dv("de")) - minutes(dv("ds"));
    if (e.target.name === "coach")
      $(".coach-picker summary span", dialog).textContent =
        coachValues()
          .map((c) => COACHES[c])
          .join(", ") || "None assigned";
    datedFeedback();
  }
  if ($("#ip-results", dialog)) inspectFilter();
});
