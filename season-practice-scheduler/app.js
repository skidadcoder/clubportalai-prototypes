/* global COACHES, COURTS, DAYS, FACILITIES, PROGRAMS, RESERVED, actualPage, bounds, checkPractice, clockTime, exceptionsPage, niceDate, practiceBase, practiceEditor, reviewPage, seasonPlan, seed, timeRange, validSavedSeason -- Shared classic scripts loaded by index.html. */
/* eslint no-unused-vars: ["error",{"varsIgnorePattern":"^([$][$]|cancel|courtOptions|dialogData|fmt|primary)$"}] -- Named values consumed by sibling browser scripts. */
"use strict";
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (n) =>
  '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><use href="#' +
  n +
  '"/></svg>';
const fmt = (n) => n.toLocaleString("en-US");
const options = (items, value) =>
  items
    .map(
      ([v, label]) =>
        '<option value="' +
        esc(v) +
        '" ' +
        (String(v) === String(value) ? "selected" : "") +
        ">" +
        esc(label) +
        "</option>",
    )
    .join("");
const numbered = (list) => list.map((name, i) => [i, name]);
const courtOptions = (f, c) =>
  options(
    Array.from({ length: COURTS[f] }, (_, i) => [i + 1, "Court " + (i + 1)]),
    c,
  );
const action = (
  key,
  label,
  { className = "", ico = "", data = "", disabled = false, title = "" } = {},
) =>
  '<button type="button" class="' +
  className +
  '" data-action="' +
  key +
  '" ' +
  data +
  (disabled ? " disabled" : "") +
  (title ? ' aria-label="' + esc(title) + '" title="' + esc(title) + '"' : "") +
  ">" +
  (ico ? icon(ico) : "") +
  label +
  "</button>";
const STORAGE = "clubportal.practice.plan.v1";
let state = seed(),
  storageProblem = "",
  lastStored = null;
try {
  const stored = localStorage.getItem(STORAGE);
  lastStored = stored;
  if (stored) {
    const parsed = JSON.parse(stored);
    if (!validSavedSeason(parsed)) throw Error();
    state = parsed;
  }
} catch {
  storageProblem =
    "Saved demo data could not be opened. Restore the demo in Demo settings to save again.";
}
let historyState = null,
  cache = null;
const ui = {
  page: "weekly",
  view: "court",
  day: 0,
  facility: 0,
  query: "",
  program: "all",
  all: false,
  selected: null,
  checked: new Set(),
  actualPage: 0,
  from: "",
  to: "",
  af: -1,
  ac: 0,
  at: -1,
  showQueue: false,
};
let assignments = [],
  counts = [],
  issues = [],
  plan = null,
  stats = {};
function refreshModel() {
  if (cache === state) return;
  plan = seasonPlan(state);
  assignments = plan.weekly;
  counts = state.teams.map(() => 0);
  assignments.forEach((w) => counts[w.team]++);
  const included = state.teams.filter((t) => t.included);
  stats = {
    teams: included.length,
    full: included.filter((t) => counts[t.id] >= t.expected).length,
    expected: included.reduce((s, t) => s + t.expected, 0),
  };
  issues = plan.issues.filter((f) => !f.warning);
  cache = state;
}
const dialog = $("#dialog");
let dialogOpener = null,
  dialogData = null,
  timer = null;
function toast(message, undo = false) {
  clearTimeout(timer);
  const el = $("#toast");
  el.replaceChildren(document.createTextNode(message));
  if (undo && historyState)
    el.insertAdjacentHTML(
      "beforeend",
      action("undo", "Undo", { className: "toast-undo" }),
    );
  if (dialog.open) {
    let status = $(".dialog-status", dialog);
    if (!status) {
      status = document.createElement("p");
      status.className = "dialog-status notice";
      status.setAttribute("role", "status");
      $(".dialog-body", dialog).append(status);
    }
    status.textContent = message;
    status.scrollIntoView({ block: "nearest" });
    return;
  }
  el.classList.add("shown");
  timer = setTimeout(() => el.classList.remove("shown"), 6000);
}
function persist(next, message, undo = true, replaceInvalid = false) {
  if (!validSavedSeason(next)) {
    toast("Check the dates, times and team settings before saving.");
    return false;
  }
  try {
    if (storageProblem && !replaceInvalid) throw Error();
    if (localStorage.getItem(STORAGE) !== lastStored) {
      toast(
        "Another tab changed this schedule. Reload to use its saved changes.",
      );
      return false;
    }
    const encoded = JSON.stringify(next);
    localStorage.setItem(STORAGE, encoded);
    lastStored = encoded;
    storageProblem = "";
  } catch {
    toast(
      storageProblem ||
        "Browser storage is full or unavailable. Your last saved schedule is intact.",
    );
    return false;
  }
  historyState = undo ? state : null;
  state = next;
  cache = null;
  refreshModel();
  if (
    ui.selected !== null &&
    (!state.teams[ui.selected]?.included ||
      counts[ui.selected] >= state.teams[ui.selected].expected)
  )
    ui.selected = null;
  ui.checked = new Set(
    [...ui.checked].filter((id) => assignments.some((w) => w.id === id)),
  );
  closeDialog();
  render();
  toast(message, undo);
  return true;
}
function openDialog(title, body, buttons = "", kind = "") {
  if (!dialog.open) dialogOpener = document.activeElement;
  dialog.className = kind;
  dialog.innerHTML =
    '<div class="dialog-head"><h2 id="dialog-title">' +
    esc(title) +
    "</h2>" +
    action("close", "", { ico: "X", title: "Close", className: "icon-btn" }) +
    '</div><div class="dialog-body">' +
    body +
    "</div>" +
    (buttons ? '<div class="dialog-foot">' + buttons + "</div>" : "");
  if (!dialog.open) dialog.showModal();
  $(".dialog-body", dialog).scrollTop = 0;
}
function closeDialog() {
  if (dialog.open) dialog.close();
}
dialog.addEventListener("close", () => {
  if (!dialog.open) dialogOpener?.focus?.({ preventScroll: true });
});
const cancel = () => action("close", "Cancel");
const primary = (key, label, data = "") =>
  action(key, label, { className: "primary", data });
const pages = [
  ["weekly", "Weekly plan", "PanelsTopLeft"],
  ["exceptions", "Exceptions", "CalendarX2"],
  ["review", "Season review", "ClipboardCheck"],
  ["actual", "Dated practices", "CalendarCheck2"],
];
function render() {
  refreshModel();
  const selectors = [".board-scroll", ".team-list", ".table-scroll", ".queue"];
  const positions = selectors.map((s) => {
    const e = $(s);
    return [s, e?.scrollLeft || 0, e?.scrollTop || 0];
  });
  const focus = document.activeElement,
    id = focus?.id;
  const anchor = focus?.closest("[data-action],[data-filter],[data-choose]");
  const focusSelector = anchor
    ? Object.entries(anchor.dataset)
        .map(
          ([k, v]) =>
            "[data-" +
            k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) +
            '="' +
            CSS.escape(v) +
            '"]',
        )
        .join("")
    : "";
  const cursor = focus?.type === "search" ? focus.selectionStart : null;
  const nav = pages
    .map(([k, l, i]) =>
      action("page", l, {
        ico: i,
        className: k === ui.page ? "tab active" : "tab",
        data:
          'data-key="' +
          k +
          '" ' +
          (k === ui.page ? 'aria-current="page"' : ""),
      }),
    )
    .join("");
  $("#app").innerHTML =
    '<div class="heading"><div><h1>Practice scheduler</h1><div class="season-context">' +
    icon("CalendarRange") +
    "<b>" +
    seasonName() +
    '</b><span class="middot">·</span>' +
    niceDate(state.first) +
    " – " +
    niceDate(state.last, true) +
    action("setup", "Season setup", {
      className: "text-btn",
      ico: "Settings2",
    }) +
    '</div></div><div class="head-actions">' +
    action("paste", "Paste schedule", { ico: "ClipboardPaste" }) +
    action("page", "Review season " + icon("ArrowRight"), {
      className: "primary",
      data: 'data-key="review"',
    }) +
    '</div></div><nav aria-label="Scheduling workspace">' +
    nav +
    "</nav>" +
    (storageProblem ? '<p class="alert">' + esc(storageProblem) + "</p>" : "") +
    (ui.page === "weekly"
      ? weeklyPage()
      : ui.page === "exceptions"
        ? exceptionsPage()
        : ui.page === "review"
          ? reviewPage()
          : actualPage());
  positions.forEach(([s, x, y]) => {
    const e = $(s);
    if (e) {
      e.scrollLeft = x;
      e.scrollTop = y;
    }
  });
  if (id && document.getElementById(id)) {
    const el = document.getElementById(id);
    el.focus({ preventScroll: true });
    if (cursor !== null) el.setSelectionRange(cursor, cursor);
  } else if (focusSelector && !dialog.open && !focus.isConnected)
    $(focusSelector)?.focus({ preventScroll: true });
}
function seasonName() {
  return (
    state.first.slice(0, 4) + "–" + state.last.slice(2, 4) + " club season"
  );
}
function matches(t) {
  return (
    t.included &&
    (ui.program === "all" || t.program === Number(ui.program)) &&
    t.name.toLowerCase().includes(ui.query.trim().toLowerCase())
  );
}
function filters(prefix) {
  return (
    '<div class="search">' +
    icon("Search") +
    '<input type="search" id="' +
    prefix +
    '-search" data-filter="query" placeholder="Search teams" aria-label="Search teams" value="' +
    esc(ui.query) +
    '"></div><select data-filter="program" aria-label="Filter by program">' +
    options([["all", "All programs"], ...numbered(PROGRAMS)], ui.program) +
    "</select>"
  );
}
function weeklyPage() {
  const percent = Math.min(
    100,
    Math.round((assignments.length / (stats.expected || 1)) * 100),
  );
  const progress =
    '<div class="progress-strip"><b>Weekly progress</b><div class="meter" aria-hidden="true"><i style="width:' +
    percent +
    '%"></i></div><span><strong>' +
    assignments.length +
    "</strong> / " +
    stats.expected +
    ' practices</span><span class="teams-done">' +
    icon("UsersRound") +
    " <strong>" +
    stats.full +
    "</strong> / " +
    stats.teams +
    ' teams ready</span><span class="push"></span>' +
    action(
      "page",
      issues.length
        ? issues.length +
            " blocking " +
            (issues.length === 1 ? "issue" : "issues")
        : "No blocking issues",
      {
        ico: issues.length ? "TriangleAlert" : "CircleCheck",
        className: issues.length ? "issue-pill" : "good-pill",
        data: 'data-key="review"',
      },
    ) +
    "</div>";
  const viewButtons =
    '<div class="toggle">' +
    [
      ["court", "By court", "PanelsTopLeft"],
      ["team", "By team", "Table2"],
    ]
      .map(([k, l, i]) =>
        action("view", l, {
          ico: i,
          className: ui.view === k ? "on" : "",
          data: 'data-key="' + k + '" aria-pressed="' + (ui.view === k) + '"',
        }),
      )
      .join("") +
    "</div>";
  const undo = action("undo", "Undo", {
    ico: "Undo2",
    className: "quiet",
    disabled: !historyState,
  });
  return (
    progress +
    '<div class="work-heading"><div class="inline"><h2>Weekly schedule</h2>' +
    viewButtons +
    '</div><div class="inline">' +
    undo +
    action("new", "Add practice", { ico: "Plus", className: "ink" }) +
    "</div></div>" +
    (ui.view === "court"
      ? '<div class="court-layout"><section class="board-panel" aria-label="Court schedule">' +
        board() +
        "</section>" +
        queue() +
        "</div>"
      : teamTable())
  );
}
const teamTag = (t) =>
  '<span class="team-tag p' +
  t.program +
  '">' +
  esc(t.name.split(" ")[0]) +
  "</span>";
function queue() {
  const teams = state.teams.filter(
    (t) =>
      matches(t) && (ui.all || ui.query.trim() || counts[t.id] < t.expected),
  );
  const t = state.teams[ui.selected];
  return (
    '<aside class="queue ' +
    (ui.showQueue ? "mobile-open" : "") +
    '"><div class="queue-top"><div class="section-title"><h3>Team queue</h3>' +
    icon("UsersRound") +
    "</div><p>Select a team, then choose a court time.</p>" +
    filters("queue") +
    '<div class="queue-tabs">' +
    action("queue-mode", "Needs practice", {
      className: !ui.all ? "active" : "",
      data: 'data-all="0"',
    }) +
    action("queue-mode", "All teams", {
      className: ui.all ? "active" : "",
      data: 'data-all="1"',
    }) +
    "</div></div>" +
    (t
      ? '<div class="selection"><div><b>' +
        esc(t.name) +
        "</b>" +
        action("clear-team", "", {
          ico: "X",
          title: "Clear selected team",
          className: "icon-btn",
        }) +
        "</div>" +
        action("board-focus", "Choose court time", {
          ico: "ArrowRight",
          className: "text-btn",
        }) +
        "</div>"
      : "") +
    '<div class="list-caption"><span>' +
    teams.length +
    ' teams</span><span>Weekly</span></div><div class="team-list">' +
    (teams
      .map(
        (t) =>
          '<button class="team-row ' +
          (ui.selected === t.id ? "selected" : "") +
          '" data-action="team" data-id="' +
          t.id +
          '" aria-pressed="' +
          (ui.selected === t.id) +
          '">' +
          teamTag(t) +
          '<span class="team-info"><b>' +
          esc(t.name) +
          "</b><small>" +
          t.duration +
          " min · " +
          esc(t.coaches.map((c) => COACHES[c]).join(", ") || "No coach") +
          '</small></span><span class="ratio">' +
          counts[t.id] +
          " / " +
          t.expected +
          "</span></button>",
      )
      .join("") || '<p class="empty">No teams match this list.</p>') +
    "</div></aside>"
  );
}
function lanePositions(items) {
  const positions = new Map();
  let cluster = [],
    ends = [],
    lastEnd = 0;
  function finish() {
    for (const [id, lane] of cluster)
      positions.set(id, { lane, total: ends.length });
    cluster = [];
    ends = [];
  }
  for (const p of [...items].sort(
    (a, b) => a.start - b.start || b.end - a.end,
  )) {
    if (p.start >= lastEnd) {
      finish();
      lastEnd = 0;
    }
    let lane = ends.findIndex((end) => end <= p.start);
    if (lane < 0) lane = ends.length;
    ends[lane] = p.end;
    cluster.push([p.id, lane]);
    lastEnd = Math.max(lastEnd, p.end);
  }
  finish();
  return positions;
}
function board() {
  const f = ui.facility,
    day = ui.day,
    [open, close] = bounds(day),
    hourHeight = 76,
    height = ((close - open) / 60) * hourHeight;
  const t = state.teams[ui.selected],
    w = assignments.filter((p) => p.facility === f && p.day === day);
  const res = RESERVED.filter((r) => r.facility === f && r.day === day);
  const spanStyle = (a, b) =>
    "top:" +
    ((a - open) / 60) * hourHeight +
    "px;height:" +
    ((b - a) / 60) * hourHeight +
    "px;";
  const heads = Array.from(
    { length: COURTS[f] },
    (_, i) =>
      '<div class="court-head">' +
      icon("PanelsTopLeft") +
      "Court " +
      (i + 1) +
      "</div>",
  ).join("");
  let labels = "";
  for (let m = open; m < close; m += 60)
    labels +=
      '<span style="top:' +
      ((m - open) / 60) * hourHeight +
      'px">' +
      clockTime(m, true) +
      "</span>";
  const columns = Array.from({ length: COURTS[f] }, (_, i) => {
    const court = i + 1,
      items = w.filter((p) => p.court === court);
    const positions = lanePositions(items);
    let slots = "";
    for (let m = open; m < close; m += 15) {
      const suitable =
        t &&
        m + t.duration <= close &&
        !checkPractice(
          {
            team: t.id,
            day,
            facility: f,
            court,
            start: m,
            end: m + t.duration,
            coaches: t.coaches,
          },
          assignments,
        ).length;
      slots +=
        '<button tabindex="-1" class="slot ' +
        (suitable ? "fit" : "") +
        '" data-action="slot" data-court="' +
        court +
        '" data-start="' +
        m +
        '" title="' +
        (suitable ? "Suggested · " : "") +
        "Court " +
        court +
        " · " +
        clockTime(m) +
        '" aria-label="Add practice on court ' +
        court +
        " at " +
        clockTime(m) +
        '" style="' +
        spanStyle(m, m + 15) +
        '"></button>';
    }
    const reservations = res
      .filter((r) => r.court === court)
      .map(
        (r) =>
          '<button tabindex="-1" class="booking reserved ' +
          (r.type === "Court closed" ? "closed" : "") +
          '" style="' +
          spanStyle(r.start, r.end) +
          '" data-action="reservation" data-id="' +
          r.id +
          '"><span>' +
          icon(r.type === "Court closed" ? "Ban" : "LockKeyhole") +
          esc(r.type) +
          "</span><b>" +
          esc(r.label) +
          "</b><small>" +
          timeRange(r) +
          "</small></button>",
      )
      .join("");
    const events = items
      .map((p) => {
        const team = state.teams[p.team],
          clashes = checkPractice(p, assignments),
          layout = positions.get(p.id);
        const width = 100 / layout.total,
          left = layout.lane * width,
          narrow = layout.total > 1;
        const title =
          team.name +
          " · " +
          timeRange(p) +
          " · Court " +
          court +
          (clashes.length ? " · " + clashes.map((f) => f.kind).join(", ") : "");
        return (
          '<button tabindex="-1" class="booking practice p' +
          team.program +
          (narrow ? " narrow" : "") +
          (matches(team) ? "" : " muted-booking") +
          (clashes.some((c) => !c.warning) ? " collision" : "") +
          '" style="' +
          spanStyle(p.start, p.end) +
          "left:calc(" +
          left +
          "% + 3px);width:calc(" +
          width +
          '% - 6px)" data-action="edit" data-id="' +
          p.id +
          '" aria-label="' +
          esc(title) +
          '" title="' +
          esc(title) +
          '"><span class="program-name"><i></i>' +
          (narrow ? "Overlap" : esc(PROGRAMS[team.program])) +
          (clashes.length ? icon("TriangleAlert") : "") +
          "</span><b>" +
          esc(team.name) +
          "</b><small>" +
          timeRange(p) +
          '</small><small class="coach">' +
          icon("UserRound") +
          esc(p.coaches.map((c) => COACHES[c]).join(", ") || "No coach") +
          "</small></button>"
        );
      })
      .join("");
    return (
      '<div class="lane" style="height:' +
      height +
      'px">' +
      slots +
      reservations +
      events +
      "</div>"
    );
  }).join("");
  return (
    '<div class="board-tools"><label class="facility">' +
    icon("Building2") +
    '<select aria-label="Facility" data-filter="facility">' +
    options(numbered(FACILITIES), f) +
    '</select></label><span class="daynav" aria-label="Day of week">' +
    DAYS.map((d, i) =>
      action("day", d.slice(0, 3), {
        className: i === day ? "on" : "",
        data: 'data-key="' + i + '" aria-pressed="' + (i === day) + '"',
      }),
    ).join("") +
    "</span></div>" +
    (t
      ? '<div class="active-team"><span>' +
        icon("UsersRound") +
        " Placing <b>" +
        esc(t.name) +
        "</b></span>" +
        action("suggest", "Suggest a time", {
          className: "text-btn",
          ico: "WandSparkles",
        }) +
        action("clear-team", "", {
          ico: "X",
          className: "icon-btn",
          title: "Clear selected team",
        }) +
        "</div>"
      : "") +
    '<div class="mobile-team">' +
    action("mobile-queue", t ? "Selected · " + esc(t.name) : "Choose a team", {
      ico: "UsersRound",
    }) +
    "</div>" +
    '<a href="#queue-search" class="skip-link">Jump to team search</a><div class="board-scroll" aria-description="Use arrow keys to choose a court and time. Press Enter to add or edit a practice." role="region" aria-label="' +
    DAYS[day] +
    ' court board" tabindex="0"><div class="board-grid" style="--courts:' +
    COURTS[f] +
    '"><div class="axis-head">TIME</div>' +
    heads +
    '<div class="axis" style="height:' +
    height +
    'px">' +
    labels +
    "</div>" +
    columns +
    "</div></div>" +
    '<div class="legend">' +
    PROGRAMS.map(
      (p, i) => '<span class="key p' + i + '"><i></i>' + p + "</span>",
    ).join("") +
    '<span class="key"><i class="hatch"></i>Reserved / closed</span>' +
    (t
      ? '<span class="key"><i class="available"></i>Suggested start</span>'
      : "") +
    "</div>"
  );
}
function teamTable() {
  const teams = state.teams.filter(
    (t) =>
      matches(t) && (ui.all || ui.query.trim() || counts[t.id] < t.expected),
  );
  const toolbar =
    '<div class="table-tools">' +
    filters("table") +
    '<label class="check"><input type="checkbox" data-filter="incomplete" ' +
    (!ui.all ? "checked" : "") +
    '>Incomplete only</label><span class="push"></span>' +
    action("copy-day", "Copy a day", { ico: "Copy" }) +
    action("bulk", "Edit selected (" + ui.checked.size + ")", {
      disabled: !ui.checked.size,
    }) +
    "</div>";
  return (
    '<section class="table-panel">' +
    toolbar +
    '<div class="table-scroll"><table class="matrix"><thead><tr><th>Team</th>' +
    DAYS.map((d) => "<th>" + d.slice(0, 3) + "</th>").join("") +
    "<th>Weekly</th></tr></thead><tbody>" +
    teams
      .map(
        (t) =>
          "<tr><th><b>" +
          esc(t.name) +
          "</b><small>" +
          PROGRAMS[t.program] +
          " · " +
          t.duration +
          " min</small></th>" +
          DAYS.map((d, i) => {
            const entries = assignments.filter(
              (p) => p.team === t.id && p.day === i,
            );
            return (
              "<td>" +
              entries
                .map(
                  (p) =>
                    '<div class="cell-book p' +
                    t.program +
                    '"><input type="checkbox" aria-label="Select ' +
                    esc(t.name) +
                    " " +
                    d +
                    " " +
                    clockTime(p.start) +
                    '" data-choose="' +
                    p.id +
                    '" ' +
                    (ui.checked.has(p.id) ? "checked" : "") +
                    '><button data-action="edit" data-id="' +
                    p.id +
                    '"><b>' +
                    timeRange(p) +
                    "</b><small>" +
                    ["Main", "East", "North"][p.facility] +
                    " · Court " +
                    p.court +
                    "</small>" +
                    (checkPractice(p, assignments).length
                      ? "<small>⚠ Check overlap</small>"
                      : "") +
                    "</button></div>",
                )
                .join("") +
              action("cell-add", "+", {
                className: "cell-add",
                title: "Add " + t.name + " on " + d,
                data: 'data-team="' + t.id + '" data-day="' + i + '"',
              }) +
              "</td>"
            );
          }).join("") +
          "<td>" +
          counts[t.id] +
          " / " +
          t.expected +
          "</td></tr>",
      )
      .join("") +
    "</tbody></table>" +
    (!teams.length ? '<p class="empty">No matching teams.</p>' : "") +
    "</div></section>"
  );
}
const actions = {
  close: closeDialog,
  page: (b) => {
    ui.page = b.dataset.key;
    render();
  },
  view: (b) => {
    ui.view = b.dataset.key;
    if (ui.view === "team") ui.selected = null;
    render();
  },
  day: (b) => {
    ui.day = Number(b.dataset.key);
    render();
  },
  team: (b) => {
    const keyboard = b.matches(":focus-visible");
    ui.selected = Number(b.dataset.id);
    ui.showQueue = false;
    render();
    if (keyboard || innerWidth <= 780) focusBoard(true);
  },
  "mobile-queue": () => {
    ui.showQueue = !ui.showQueue;
    render();
    if (ui.showQueue) $(".queue")?.scrollIntoView({ block: "nearest" });
  },
  "clear-team": () => {
    ui.selected = null;
    render();
  },
  "queue-mode": (b) => {
    ui.all = b.dataset.all === "1";
    render();
  },
  undo: () => {
    if (historyState) persist(historyState, "Last change undone.", false);
  },
  reservation: (b) => {
    const r = RESERVED.find((e) => e.id === b.dataset.id);
    openDialog(
      r.label,
      "<p>" +
        r.type +
        " · " +
        DAYS[r.day] +
        " · " +
        timeRange(r) +
        "</p><p>" +
        FACILITIES[r.facility] +
        " · Court " +
        r.court +
        "</p>",
    );
  },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (b && !b.disabled) actions[b.dataset.action]?.(b);
});
document.addEventListener("input", (e) => {
  if (e.target.dataset.filter === "query") {
    ui.query = e.target.value;
    render();
  }
});
document.addEventListener("change", (e) => {
  const el = e.target,
    k = el.dataset.filter;
  if (el.dataset.choose) {
    el.checked
      ? ui.checked.add(el.dataset.choose)
      : ui.checked.delete(el.dataset.choose);
    render();
  }
  if (!k || k === "query") return;
  if (k === "incomplete") ui.all = !el.checked;
  else
    ui[k] = ["facility", "af", "ac", "at"].includes(k)
      ? Number(el.value)
      : el.value;
  if (k === "af") ui.ac = 0;
  ui.actualPage = 0;
  render();
});

function focusBoard(preferFit = false) {
  const slot = $(preferFit ? ".slot.fit" : ".slot") || $(".slot");
  slot?.focus({ preventScroll: true });
  slot?.scrollIntoView({ block: "nearest", inline: "nearest" });
}
actions["board-focus"] = () => focusBoard(true);
document.addEventListener("keydown", (e) => {
  const board = e.target.closest(".board-scroll"),
    matrix = e.target.closest(".matrix");
  if (board) {
    const arrow = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(
      e.key,
    );
    if (!arrow && e.key !== "Enter" && e.key !== " ") return;
    if (!e.target.matches(".slot,.board-scroll")) return;
    e.preventDefault();
    const [open, close] = bounds(ui.day);
    let start = Number(e.target.dataset.start || open),
      court = Number(e.target.dataset.court || 1);
    if (arrow) {
      if (e.key === "ArrowLeft") court--;
      if (e.key === "ArrowRight") court++;
      if (e.key === "ArrowDown") start += 15;
      if (e.key === "ArrowUp") start -= 15;
      start = Math.min(close - 15, Math.max(open, start));
      court = Math.min(COURTS[ui.facility], Math.max(1, court));
      const slot = $(
        '.slot[data-start="' + start + '"][data-court="' + court + '"]',
      );
      slot.focus({ preventScroll: true });
      slot.scrollIntoView({ block: "nearest", inline: "nearest" });
      return;
    }
    const booked = assignments.filter(
      (p) =>
        p.facility === ui.facility &&
        p.day === ui.day &&
        p.court === court &&
        p.start <= start &&
        start < p.end,
    );
    const reserved = RESERVED.find(
      (r) =>
        r.facility === ui.facility &&
        r.day === ui.day &&
        r.court === court &&
        r.start <= start &&
        start < r.end,
    );
    if (booked.length > 1) {
      openDialog(
        "Overlapping practices",
        booked
          .map((p) =>
            action(
              "edit",
              esc(state.teams[p.team].name) + " · " + timeRange(p),
              { data: 'data-id="' + p.id + '"' },
            ),
          )
          .join(" "),
      );
    } else if (booked.length) practiceEditor(booked[0], true);
    else if (reserved) actions.reservation({ dataset: { id: reserved.id } });
    else practiceEditor(practiceBase(ui.selected, ui.day, court, start));
  } else if (
    matrix &&
    ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)
  ) {
    const cell = e.target.closest("td");
    if (!cell) return;
    const row = cell.parentElement,
      targetRow =
        e.key === "ArrowDown"
          ? row.nextElementSibling
          : e.key === "ArrowUp"
            ? row.previousElementSibling
            : row;
    const col =
      cell.cellIndex +
      (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0);
    const target = targetRow?.cells[col]?.querySelector("button");
    if (target) {
      e.preventDefault();
      target.focus();
    }
  }
});
