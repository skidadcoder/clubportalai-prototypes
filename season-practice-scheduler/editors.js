/* global $, $$, COACHES, DAYS, FACILITIES, PROGRAMS, action, actions, asDate, assignments, bounds, cancel, checkPractice, courtOptions, dialog, dialogData:writable, esc, icon, minutes, numbered, openDialog, options, persist, primary, seasonName, seed, state, suggest, timeInput, timeRange, toast, ui, uid -- Shared classic scripts loaded by index.html. */
"use strict";
const field = (label, control) =>
  '<label class="field"><span>' + esc(label) + "</span>" + control + "</label>";
const input = (id, type, value, extra = "") =>
  '<input id="' +
  id +
  '" type="' +
  type +
  '" value="' +
  esc(value) +
  '" ' +
  extra +
  ">";
const select = (id, opts) => '<select id="' + id + '">' + opts + "</select>";
const teamOptions = (id, empty = false) =>
  options(
    [
      ...(empty ? [["", "Choose a team"]] : []),
      ...state.teams.filter((t) => t.included).map((t) => [t.id, t.name]),
    ],
    id,
  );
const coachesField = (selected = []) =>
  '<details class="coach-picker"><summary>Coaches <span>' +
  esc(selected.map((c) => COACHES[c]).join(", ") || "None assigned") +
  "</span></summary><div>" +
  COACHES.map(
    (name, i) =>
      '<label><input type="checkbox" name="coach" value="' +
      i +
      '" ' +
      (selected.includes(i) ? "checked" : "") +
      ">" +
      name +
      "</label>",
  ).join("") +
  "</div></details>";
const coachValues = () =>
  $$('[name="coach"]:checked', dialog).map((el) => Number(el.value));
const selectedDays = () =>
  $$('[name="weekday"]:checked', dialog).map((el) => Number(el.value));
const dv = (id) => $("#" + id, dialog)?.value;
const dn = (id) => Number(dv(id));
const hint = (s, bad = false) =>
  '<p class="' + (bad ? "alert" : "notice") + '">' + esc(s) + "</p>";
function practiceBase(team, day, court, start) {
  const t = state.teams[team];
  return {
    id: uid(),
    team: team ?? "",
    day,
    facility: ui.facility,
    court,
    start,
    end: start + (t?.duration || 90),
    coaches: [...(t?.coaches || [])],
  };
}
function practiceEditor(p, editing = false, days = [p.day]) {
  dialogData = {
    type: "weekly",
    p: { ...p },
    editing,
    duration: p.end - p.start,
  };
  const week =
    '<fieldset><legend>Practice days</legend><div class="day-checks">' +
    DAYS.map(
      (d, i) =>
        '<label><input type="checkbox" name="weekday" value="' +
        i +
        '" ' +
        (days.includes(i) ? "checked" : "") +
        "><span>" +
        d.slice(0, 3) +
        "</span></label>",
    ).join("") +
    "</div></fieldset>";
  const body =
    field("Team", select("team", teamOptions(p.team, true))) +
    week +
    '<div class="field-grid">' +
    field(
      "Facility",
      select("facility", options(numbered(FACILITIES), p.facility)),
    ) +
    field("Court", select("court", courtOptions(p.facility, p.court))) +
    field("Start time", input("start", "time", timeInput(p.start))) +
    field("End time", input("end", "time", timeInput(p.end))) +
    "</div>" +
    coachesField(p.coaches) +
    '<div id="edit-feedback" aria-live="polite"></div>' +
    (editing
      ? '<div class="record-tools">' +
        action("duplicate", "Duplicate", { ico: "Copy" }) +
        action("remove-week", "Remove", { ico: "Trash2" }) +
        "</div>"
      : "");
  openDialog(
    editing ? "Edit weekly practice" : "Add weekly practice",
    body,
    cancel() + primary("save-week", editing ? "Save changes" : "Add practice"),
    "drawer",
  );
  weeklyFeedback();
}
function weeklyDraft() {
  const ds = selectedDays(),
    draft = dialogData,
    p = draft.p;
  return ds.map((day, i) => ({
    ...p,
    id:
      day === p.day || (!ds.includes(p.day) && i === 0) ? p.id : "draft-" + day,
    team: dv("team") === "" ? "" : dn("team"),
    facility: dn("facility"),
    court: dn("court"),
    start: minutes(dv("start")),
    end: minutes(dv("end")),
    coaches: coachValues(),
    day,
  }));
}
function weeklyFeedback() {
  const rows = weeklyDraft(),
    other = assignments.filter(
      (w) => !dialogData.editing || w.id !== dialogData.p.id,
    );
  const feedback = [],
    problems = [];
  if (!rows.length) problems.push("Choose at least one day.");
  if (dv("team") === "") problems.push("Choose a team.");
  rows.forEach((p) => {
    const fs = checkPractice(p, other),
      block = fs.filter((f) => !f.warning);
    const message = fs
      .map(
        (f) =>
          f.message +
          (other.find((w) => w.id === f.other)
            ? " · " + state.teams[other.find((w) => w.id === f.other).team].name
            : ""),
      )
      .join(". ");
    if (block.length) problems.push(message);
    feedback.push(
      '<div class="validation-row ' +
        (block.length ? "bad" : fs.length ? "warn" : "ok") +
        '">' +
        icon(fs.length ? "TriangleAlert" : "Check") +
        "<b>" +
        DAYS[p.day].slice(0, 3) +
        "</b><span>" +
        esc(message || "Available") +
        "</span></div>",
    );
  });
  $("#edit-feedback", dialog).innerHTML =
    (rows.length && dv("team") !== ""
      ? feedback.join("")
      : hint(problems[0] || "Choose a team.")) +
    (problems.length && dv("team") !== "" && rows.length
      ? action("free-court", "Find available space", {
          ico: "WandSparkles",
          className: "text-btn",
        })
      : "") +
    (dialogData.editing && state.created
      ? hint(
          "This edits the weekly plan. Use Dated practices to change practices already created.",
        )
      : "");
  $('[data-action="save-week"]', dialog).disabled = !!problems.length;
  return !problems.length;
}
function saveWeekly() {
  if (!weeklyFeedback()) return;
  const rows = weeklyDraft().map((p) => ({
      ...p,
      id: p.id.startsWith("draft-") ? uid() : p.id,
    })),
    next = structuredClone(state);
  next.weekly = next.weekly
    .filter((w) => !dialogData.editing || w.id !== dialogData.p.id)
    .concat(rows);
  persist(
    next,
    rows.length === 1
      ? "Weekly practice saved."
      : rows.length + " weekly practices saved.",
  );
}
function makeSuggestion(p, global = false) {
  const proposed =
    suggest(p, assignments, global, global) ||
    (!global ? suggest(p, assignments, true, true) : null);
  if (!proposed) {
    toast("No open time fits here. Try another day or facility.");
    return;
  }
  dialogData = {
    type: "suggest",
    p: proposed,
    editing: assignments.some((w) => w.id === p.id),
  };
  const dates = assignments
    .filter((w) => w.team === p.team && w.id !== p.id)
    .map((w) => w.day);
  openDialog(
    "Suggested practice",
    "<h3>" +
      esc(state.teams[p.team].name) +
      "</h3><p>" +
      DAYS[proposed.day] +
      " · " +
      timeRange(proposed) +
      "<br>" +
      FACILITIES[proposed.facility] +
      " · Court " +
      proposed.court +
      "</p>" +
      hint(
        "The court is open for " +
          (p.end - p.start) +
          " minutes. No team or assigned-coach overlap is recorded." +
          (dates.length &&
          !dates.some((d) => [0, 1, 6].includes(Math.abs(d - proposed.day)))
            ? " There is a day between practices."
            : ""),
      ),
    cancel() + primary("apply-suggestion", "Use this time"),
    "drawer",
  );
}
function settings() {
  dialogData = { type: "setup", draft: structuredClone(state), mode: "keep" };
  setupForm();
}
function setupForm() {
  const d = dialogData.draft;
  const prog = d.defaults
    .map(
      (v, i) =>
        "<tr><th>" +
        PROGRAMS[i] +
        '</th><td><input type="number" required aria-label="' +
        PROGRAMS[i] +
        ' weekly target" data-default="' +
        i +
        '" data-prop="expected" min="1" max="7" value="' +
        v.expected +
        '"></td><td><input type="number" required aria-label="' +
        PROGRAMS[i] +
        ' duration" data-default="' +
        i +
        '" data-prop="duration" min="15" max="420" value="' +
        v.duration +
        '"></td></tr>',
    )
    .join("");
  const teams = d.teams
    .map(
      (t) =>
        '<tr><th><label><input type="checkbox" data-team-include="' +
        t.id +
        '" ' +
        (t.included ? "checked" : "") +
        (state.created ? " disabled" : "") +
        ">" +
        esc(t.name) +
        '</label></th><td><input type="number" required min="1" max="7" data-team-edit="' +
        t.id +
        '" data-prop="expected" aria-label="' +
        esc(t.name) +
        ' weekly target" value="' +
        t.expected +
        '"></td><td><input type="number" required min="15" max="420" data-team-edit="' +
        t.id +
        '" data-prop="duration" aria-label="' +
        esc(t.name) +
        ' duration" value="' +
        t.duration +
        '"></td></tr>',
    )
    .join("");
  openDialog(
    "Season setup",
    "<h3>" +
      seasonName() +
      '</h3><div class="field-grid">' +
      field(
        "First practice",
        input("season-first", "date", d.first, state.created ? "disabled" : ""),
      ) +
      field(
        "Last practice",
        input("season-last", "date", d.last, state.created ? "disabled" : ""),
      ) +
      "</div>" +
      (!state.created
        ? field(
            "Starting schedule",
            select(
              "starting-mode",
              options(
                [
                  ["keep", "Keep current weekly assignments"],
                  ["blank", "Start with an empty weekly plan"],
                ],
                dialogData.mode,
              ),
            ),
          )
        : hint(
            "The season has dated practices. Dates and team inclusion are fixed for this demo.",
          )) +
      "<details><summary>Program defaults</summary><p>Changes apply to teams still using that program default.</p><table><thead><tr><th>Program</th><th>Per week</th><th>Minutes</th></tr></thead><tbody>" +
      prog +
      '</tbody></table></details><details><summary>Teams and individual targets</summary><div class="bounded"><table><thead><tr><th>Included team</th><th>Per week</th><th>Minutes</th></tr></thead><tbody>' +
      teams +
      '</tbody></table></div></details><div id="setup-msg"></div>',
    cancel() + primary("save-setup", "Save setup"),
  );
}
function bulkEditor(mode) {
  dialogData = { type: "bulk", mode };
  const copy = mode === "copy",
    optional = [["", "Keep current"], ...numbered(FACILITIES)];
  const body = copy
    ? '<div class="field-grid">' +
      field(
        "Copy all assignments from",
        select("source", options(numbered(DAYS), ui.day)),
      ) +
      field(
        "To weekday",
        select("dest", options(numbered(DAYS), (ui.day + 1) % 7)),
      ) +
      "</div>"
    : '<div class="field-grid">' +
      field("Facility", select("bulk-f", options(optional, ""))) +
      field(
        "Court number",
        input("bulk-c", "number", "", 'min=1 max=8 placeholder="Keep current"'),
      ) +
      field("New start", input("bulk-s", "time", "")) +
      field(
        "Duration in minutes",
        input(
          "bulk-l",
          "number",
          "",
          'min=15 max=720 placeholder="Keep current"',
        ),
      ) +
      "</div>";
  openDialog(
    copy ? "Copy an entire day" : "Edit selected practices",
    body + '<div id="bulk-preview" aria-live="polite"></div>',
    cancel() + primary("apply-bulk", "Apply changes"),
  );
  bulkPreview();
}
function bulkPreview() {
  const copy = dialogData.mode === "copy";
  const source = assignments.filter((p) =>
    copy ? p.day === dn("source") : ui.checked.has(p.id),
  );
  const selected = new Set(source.map((p) => p.id));
  const other = assignments.filter((p) => copy || !selected.has(p.id));
  const changed = source.map((p) => {
    if (copy) return { ...p, id: "copy-" + p.id, day: dn("dest") };
    const start = dv("bulk-s") ? minutes(dv("bulk-s")) : p.start;
    return {
      ...p,
      facility: dv("bulk-f") === "" ? p.facility : dn("bulk-f"),
      court: dv("bulk-c") === "" ? p.court : dn("bulk-c"),
      start,
      end: start + (dv("bulk-l") === "" ? p.end - p.start : dn("bulk-l")),
    };
  });
  const rows = [],
    errors = [],
    warnings = [];
  for (const p of changed) {
    const fs = checkPractice(p, other);
    other.push(p);
    errors.push(...fs.filter((f) => !f.warning));
    warnings.push(...fs.filter((f) => f.warning));
    rows.push(
      "<li><b>" +
        esc(state.teams[p.team].name) +
        "</b> · " +
        DAYS[p.day].slice(0, 3) +
        " " +
        timeRange(p) +
        " · " +
        FACILITIES[p.facility] +
        ", court " +
        p.court +
        (fs.length ? " — " + esc(fs.map((f) => f.message).join(", ")) : "") +
        "</li>",
    );
  }
  const noChange =
    !copy &&
    ["bulk-f", "bulk-c", "bulk-s", "bulk-l"].every((id) => dv(id) === "");
  $("#bulk-preview", dialog).innerHTML =
    "<h3>" +
    changed.length +
    " weekly practices</h3>" +
    (errors.length
      ? hint(errors.length + " blocking issues. Choose another change.", true)
      : warnings.length
        ? hint(warnings.length + " coach overlaps to review.")
        : noChange
          ? hint("Choose a change to preview.")
          : "") +
    '<ol class="bounded">' +
    rows.join("") +
    "</ol>";
  $('[data-action="apply-bulk"]', dialog).disabled =
    !changed.length || !!errors.length || noChange;
  return {
    changed,
    selected,
    copy,
    valid: changed.length && !errors.length && !noChange,
  };
}
Object.assign(actions, {
  new: () =>
    practiceEditor(
      practiceBase(
        ui.view === "court" ? ui.selected : null,
        ui.day,
        1,
        bounds(ui.day)[0] + 60,
      ),
    ),
  slot: (b) =>
    practiceEditor(
      practiceBase(
        ui.selected,
        ui.day,
        Number(b.dataset.court),
        Number(b.dataset.start),
      ),
    ),
  "cell-add": (b) =>
    practiceEditor(
      practiceBase(
        Number(b.dataset.team),
        Number(b.dataset.day),
        1,
        bounds(Number(b.dataset.day))[0] + 60,
      ),
    ),
  edit: (b) => {
    const p = state.weekly.find((w) => w.id === b.dataset.id);
    if (p) practiceEditor(p, true);
  },
  "save-week": saveWeekly,
  duplicate: () => {
    const p = weeklyDraft()[0] || dialogData.p;
    practiceEditor({ ...p, id: uid(), day: (p.day + 1) % 7 });
  },
  "remove-week": () => {
    const n = structuredClone(state);
    n.weekly = n.weekly.filter((p) => p.id !== dialogData.p.id);
    persist(n, "Weekly assignment removed. Undo is available.");
  },
  suggest: () =>
    makeSuggestion(
      practiceBase(ui.selected, ui.day, 1, Math.max(bounds(ui.day)[0], 960)),
      true,
    ),
  "free-court": () => {
    const rows = weeklyDraft();
    const p =
      rows.find((r) => checkPractice(r, assignments).some((f) => !f.warning)) ||
      rows[0];
    if (p.end <= p.start || !Number.isFinite(p.end - p.start)) {
      toast("Set a valid duration first.");
      return;
    }
    const best = suggest(p, assignments);
    if (!best) {
      toast("Try another day or facility.");
      return;
    }
    $("#court", dialog).value = best.court;
    $("#start", dialog).value = timeInput(best.start);
    $("#end", dialog).value = timeInput(best.end);
    weeklyFeedback();
  },
  "apply-suggestion": () => {
    const { p, editing } = dialogData;
    if (checkPractice(p, assignments).length) {
      toast("This time is occupied.");
      return;
    }
    const n = structuredClone(state);
    n.weekly = n.weekly.filter((w) => !editing || w.id !== p.id).concat(p);
    ui.day = p.day;
    ui.facility = p.facility;
    persist(n, "Suggested practice saved.");
  },
  setup: settings,
  "save-setup": () => {
    const d = dialogData.draft;
    d.first = dv("season-first");
    d.last = dv("season-last");
    if (
      !d.first ||
      !d.last ||
      d.first > d.last ||
      (asDate(d.last) - asDate(d.first)) / 86400000 > 366 ||
      !d.teams.some((t) => t.included) ||
      $$("input", dialog).some((el) => !el.checkValidity())
    ) {
      $("#setup-msg", dialog).innerHTML = hint(
        "Select at least one team and valid dates within a year. Check team targets and durations.",
        true,
      );
      return;
    }
    if (dv("starting-mode") === "blank" && d.weekly.length) {
      openDialog(
        "Start with an empty plan?",
        hint(
          "This clears " +
            d.weekly.length +
            " weekly assignments. Your team list and season exceptions stay available.",
        ),
        cancel() + primary("confirm-blank", "Start empty"),
      );
      return;
    }
    persist(d, "Season setup saved.");
  },
  "confirm-blank": () => {
    const d = dialogData.draft;
    d.weekly = [];
    persist(d, "Empty weekly plan ready.");
  },
  bulk: () => bulkEditor("bulk"),
  "copy-day": () => bulkEditor("copy"),
  "apply-bulk": () => {
    const { changed, selected, copy, valid } = bulkPreview();
    if (!valid) return;
    const n = structuredClone(state);
    n.weekly = n.weekly
      .filter((w) => copy || !selected.has(w.id))
      .concat(changed.map((p) => ({ ...p, id: copy ? uid() : p.id })));
    ui.checked.clear();
    persist(n, changed.length + " weekly assignments saved.");
  },
  demo: () =>
    openDialog(
      "Demo settings",
      "<p>Restore the sample season or start with empty courts. Either choice replaces this browser’s saved demo, including dated practices.</p>" +
        hint(
          "The demo uses December 2, 2026 as today when changing dated practices.",
        ),
      cancel() +
        action("demo-reset", "Restore sample season", {
          data: 'data-blank="0"',
        }) +
        primary("demo-reset", "Start blank", 'data-blank="1"'),
    ),
  "demo-reset": (b) => {
    const blank = b.dataset.blank === "1";
    Object.assign(ui, {
      page: "weekly",
      view: "court",
      day: 0,
      facility: 0,
      selected: null,
      query: "",
      program: "all",
      all: false,
      checked: new Set(),
      at: -1,
      af: -1,
      ac: 0,
      from: "",
      to: "",
    });
    persist(
      seed(blank),
      blank ? "Blank season ready." : "Sample season restored.",
      false,
      true,
    );
  },
});
dialog.addEventListener("change", (e) => {
  const el = e.target,
    type = dialogData?.type;
  if (type === "weekly" && $("#edit-feedback", dialog)) {
    if (el.id === "facility")
      $("#court", dialog).innerHTML = courtOptions(dn("facility"), 1);
    if (el.id === "team" && el.value !== "") {
      const t = state.teams[dn("team")];
      dialogData.duration = t.duration;
      $("#end", dialog).value = timeInput(minutes(dv("start")) + t.duration);
      $(".coach-picker", dialog).outerHTML = coachesField(t.coaches);
    }
    if (el.id === "start")
      $("#end", dialog).value = timeInput(
        minutes(el.value) + dialogData.duration,
      );
    if (el.id === "end" && minutes(el.value) > minutes(dv("start")))
      dialogData.duration = minutes(el.value) - minutes(dv("start"));
    if (el.name === "coach")
      $(".coach-picker summary span", dialog).textContent =
        coachValues()
          .map((c) => COACHES[c])
          .join(", ") || "None assigned";
    weeklyFeedback();
  }
  if (type === "bulk" && $("#bulk-preview", dialog)) bulkPreview();
  if (type === "setup" && $("#setup-msg", dialog)) {
    const d = dialogData.draft;
    if (el.hasAttribute("data-team-include"))
      d.teams[Number(el.dataset.teamInclude)].included = el.checked;
    if (el.hasAttribute("data-team-edit"))
      d.teams[Number(el.dataset.teamEdit)][el.dataset.prop] = Number(el.value);
    if (el.hasAttribute("data-default")) {
      const i = Number(el.dataset.default),
        prop = el.dataset.prop,
        previous = d.defaults[i][prop];
      d.teams
        .filter((t) => t.program === i && t[prop] === previous)
        .forEach((t) => {
          t[prop] = Number(el.value);
          const node = $(
            '[data-team-edit="' + t.id + '"][data-prop="' + prop + '"]',
            dialog,
          );
          node.value = t[prop];
        });
      d.defaults[i][prop] = Number(el.value);
    }
  }
});
