/* global $, COACHES, DAYS, FACILITIES, PROGRAMS, action, actions, assignments, cancel, checkPractice, clockTime, dialog, dialogData:writable, dn, dv, esc, field, hint, input, minutes, numbered, openDialog, options, persist, practiceBase, primary, select, state, suggest, toast, uid -- Shared classic scripts loaded by index.html. */
"use strict";
const COLS = ["Team", "Day", "Facility", "Court", "Start", "End", "Coaches"];
const ALIASES = [
  ["team", "teamname", "squad"],
  ["day", "weekday", "dayofweek"],
  ["facility", "venue", "location", "building"],
  ["court", "courtnumber", "courtname"],
  ["start", "starttime", "begins", "from"],
  ["end", "endtime", "finish", "to"],
  ["coaches", "coach", "coachname", "coachnames"],
];
const normalize = (s) =>
  String(s || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
function parseGrid(source) {
  const delimiter = source.includes("\t") ? "\t" : ",",
    rows = [];
  let row = [],
    cell = "",
    quoted = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === '"' && quoted && source[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (c === '"' && (quoted || !cell)) quoted = !quoted;
    else if (!quoted && c === delimiter) {
      row.push(cell.trim());
      cell = "";
    } else if (!quoted && (c === "\n" || c === "\r")) {
      if (c === "\r" && source[i + 1] === "\n") i++;
      row.push(cell.trim());
      rows.push(row);
      cell = "";
      row = [];
    } else cell += c;
  }
  if (quoted) throw Error("A quoted cell is missing its closing quote.");
  if (cell || row.length) {
    row.push(cell.trim());
    rows.push(row);
  }
  return rows;
}
function examplePaste() {
  const t = state.teams.find((t) => t.included),
    p = suggest(practiceBase(t.id, 1, 1, 960), assignments, true, true);
  if (!p) return COLS.join("\t");
  const existing = assignments[0] || p;
  const cells = (w) => [
    state.teams[w.team].name,
    DAYS[w.day],
    FACILITIES[w.facility],
    "Court " + w.court,
    clockTime(w.start),
    clockTime(w.end),
    w.coaches.map((c) => COACHES[c]).join("; "),
  ];
  const row = cells(p),
    dup = cells(existing),
    amb = [...row],
    clash = [...dup];
  amb[0] = PROGRAMS[t.program];
  clash[0] =
    state.teams.find((other) => other.included && other.id !== existing.team)
      ?.name || t.name;
  return [COLS, row, amb, dup, clash].map((cols) => cols.join("\t")).join("\n");
}
function pasteStart(text = "") {
  dialogData = { type: "paste" };
  openDialog(
    "Paste schedule",
    "<p>Copy rows from Excel or Google Sheets. Include team, day, facility, court, start and end. Coaches are optional.</p>" +
      field(
        "Spreadsheet rows",
        '<textarea id="pasted" rows="8" placeholder="Team    Day    Facility    Court    Start    End">' +
          esc(text) +
          "</textarea>",
      ) +
      '<div class="inline">' +
      action("use-example", "Use example rows", { ico: "ClipboardPaste" }) +
      action("copy-example", "Copy example", {
        ico: "Copy",
        className: "text-btn",
      }) +
      '</div><div id="paste-msg" role="status"></div>',
    cancel() + primary("parse", "Preview rows"),
  );
}
function parsePaste() {
  const raw = dv("pasted");
  let grid;
  try {
    grid = parseGrid(raw.trim());
  } catch (e) {
    $("#paste-msg").innerHTML = hint(e.message, true);
    return;
  }
  if (!grid.length || Math.max(...grid.map((r) => r.length)) < 2) {
    $("#paste-msg").innerHTML = hint(
      "Paste a table with tab- or comma-separated columns.",
      true,
    );
    return;
  }
  const guessed = grid[0].map((v) =>
      ALIASES.findIndex((a) => a.includes(normalize(v))),
    ),
    header = guessed.filter((v) => v >= 0).length >= 2;
  const mapping = COLS.map((_, i) =>
    header ? guessed.indexOf(i) : i < grid[0].length ? i : -1,
  );
  dialogData = { type: "import", raw, grid, header, mapping, rows: [] };
  if (
    !header ||
    mapping.slice(0, 6).some((i) => i < 0) ||
    grid.some((r) => r.length > grid[0].length)
  ) {
    mapPaste();
    return;
  }
  previewMapped();
}
function mapPaste() {
  const { grid, mapping, header } = dialogData,
    total = Math.max(...grid.map((r) => r.length));
  openDialog(
    "Match spreadsheet columns",
    '<p>Choose the source column for each field.</p><label><input id="has-header" type="checkbox" ' +
      (header ? "checked" : "") +
      '>First row contains headings</label><div class="field-grid">' +
      COLS.map((name, i) =>
        field(
          name,
          select(
            "map-" + i,
            options(
              [
                [-1, i === 6 ? "No coach column" : "Choose column"],
                ...Array.from({ length: total }, (_, j) => [
                  j,
                  j + 1 + " · " + (grid[0][j] || "(empty)"),
                ]),
              ],
              mapping[i],
            ),
          ),
        ),
      ).join("") +
      '</div><div id="map-msg"></div>',
    action("paste-back", "Back") + primary("apply-map", "Preview rows"),
  );
}
function previewMapped() {
  const d = dialogData;
  d.rows = d.grid.slice(d.header ? 1 : 0).map((r, i) => ({
    num: i + (d.header ? 2 : 1),
    cells: d.mapping.map((j) => r[j] || ""),
    selected: true,
  }));
  if (!d.rows.length) {
    pasteStart(d.raw);
    $("#paste-msg").innerHTML = hint("The table contains headings only.", true);
    return;
  }
  importPreview();
}
function lookup(value, pairs, label) {
  const norm = normalize(value);
  if (!norm) return { error: "Missing " + label };
  const exact = pairs.filter(([, v]) => normalize(v) === norm);
  if (exact.length === 1) return { value: exact[0][0] };
  const matches = pairs.filter(([, v]) => normalize(v).includes(norm));
  return matches.length === 1
    ? { value: matches[0][0] }
    : { error: matches.length ? "Ambiguous " + label : "Unknown " + label };
}
function analyzeImports() {
  const others = [...assignments];
  return dialogData.rows.map((r) => {
    const [team, day, facility, court, start, end, coach] = r.cells;
    const matched = [
      lookup(
        team,
        state.teams.filter((t) => t.included).map((t) => [t.id, t.name]),
        "team",
      ),
      lookup(day, numbered(DAYS), "day"),
      lookup(facility, numbered(FACILITIES), "facility"),
    ];
    const errors = matched.filter((m) => m.error).map((m) => m.error),
      warnings = [];
    const courtMatch = court.match(/^(?:court\s*)?(\d+)$/i);
    if (!courtMatch) errors.push("Unknown court");
    const staff = coach
      ? coach.split(/[;,|]/).map((c) => lookup(c, numbered(COACHES), "coach"))
      : [];
    errors.push(...staff.filter((m) => m.error).map((m) => m.error));
    const p = {
      id: "import-" + r.num,
      team: matched[0].value,
      day: matched[1].value,
      facility: matched[2].value,
      court: Number(courtMatch?.[1]),
      start: minutes(start),
      end: minutes(end),
      coaches: [...new Set(staff.map((m) => m.value))],
    };
    if (!errors.length) {
      for (const f of checkPractice(p, others))
        (f.warning ? warnings : errors).push(f.kind + " · " + f.message);
    }
    if (!errors.length && r.selected) others.push(p);
    return { r, p, errors, warnings };
  });
}
function importPreview() {
  const results = analyzeImports(),
    ready = results.filter((x) => !x.errors.length && x.r.selected).length,
    needs = results.filter((x) => x.errors.length).length;
  openDialog(
    "Review pasted schedule",
    "<p>" +
      ready +
      " selected and ready · " +
      needs +
      ' need attention. Only selected, ready rows will be added.</p><div class="import-rows">' +
      results
        .map(({ r, errors, warnings }) => {
          const status = errors.length
            ? errors.join(". ")
            : warnings.length
              ? "Ready · " + warnings.join(". ")
              : "Ready";
          return (
            '<article class="import-row"><div><label><input type="checkbox" data-import-select="' +
            r.num +
            '" ' +
            (r.selected ? "checked" : "") +
            "> Row " +
            r.num +
            "</label><strong>" +
            esc(r.cells[0] || "Missing team") +
            '</strong><span class="push"></span>' +
            action("fix-row", "Edit row", {
              className: "text-btn",
              data: 'data-row="' + r.num + '"',
            }) +
            "</div><p>" +
            esc(r.cells.slice(1, 6).join(" · ")) +
            '</p><small class="' +
            (errors.length ? "bad" : warnings.length ? "warn" : "ok") +
            '">' +
            esc(status) +
            "</small></article>"
          );
        })
        .join("") +
      "</div>",
    (dialogData.adjusted
      ? action("close", "Finish")
      : action("map-back", "Column mapping")) +
      action(
        "import-confirm",
        "Add " + ready + " ready " + (ready === 1 ? "row" : "rows"),
        { className: "primary", disabled: !ready },
      ),
    "wide",
  );
}
Object.assign(actions, {
  paste: () => pasteStart(),
  "use-example": () => {
    $("#pasted").value = examplePaste();
    $("#pasted").focus();
  },
  "copy-example": async () => {
    const str = examplePaste();
    try {
      await navigator.clipboard.writeText(str);
      $("#paste-msg").textContent = "Example copied.";
    } catch {
      $("#pasted").value = str;
      $("#pasted").select();
      $("#paste-msg").textContent =
        "Example selected. Press Ctrl+C or Command+C to copy.";
    }
  },
  parse: parsePaste,
  "map-back": mapPaste,
  "paste-back": () => pasteStart(dialogData.raw),
  "apply-map": () => {
    const d = dialogData;
    d.mapping = COLS.map((_, i) => dn("map-" + i));
    d.header = $("#has-header").checked;
    const used = d.mapping.filter((i) => i >= 0);
    if (
      d.mapping.slice(0, 6).some((i) => i < 0) ||
      new Set(used).size !== used.length
    ) {
      $("#map-msg").innerHTML = hint(
        "Choose a different source column for each required field.",
        true,
      );
      return;
    }
    previewMapped();
  },
  "fix-row": (b) => {
    const r = dialogData.rows.find((r) => r.num === Number(b.dataset.row));
    dialogData.editRow = r;
    openDialog(
      "Correct row " + r.num,
      '<div class="field-grid">' +
        COLS.map((l, i) =>
          field(
            l,
            input(
              "imp-" + i,
              "text",
              r.cells[i],
              i === 0
                ? 'list="team-names"'
                : i === 2
                  ? 'list="facility-names"'
                  : "",
            ),
          ),
        ).join("") +
        '</div><datalist id="team-names">' +
        state.teams
          .filter((t) => t.included)
          .map((t) => '<option value="' + esc(t.name) + '">')
          .join("") +
        '</datalist><datalist id="facility-names">' +
        FACILITIES.map((f) => '<option value="' + f + '">').join("") +
        "</datalist>",
      action("row-cancel", "Cancel") + primary("row-save", "Update preview"),
    );
  },
  "row-cancel": importPreview,
  "row-save": () => {
    dialogData.adjusted = true;
    dialogData.editRow.cells = COLS.map((_, i) => dv("imp-" + i));
    importPreview();
  },
  "import-confirm": () => {
    const results = analyzeImports(),
      ready = results.filter((x) => !x.errors.length && x.r.selected);
    if (!ready.length) return;
    const n = structuredClone(state),
      draft = dialogData,
      done = new Set(ready.map((x) => x.r.num));
    n.weekly.push(...ready.map(({ p }) => ({ ...p, id: uid() })));
    if (!persist(n, ready.length + " pasted assignments added.")) return;
    draft.adjusted = true;
    draft.rows = draft.rows.filter((r) => !done.has(r.num));
    if (draft.rows.length) {
      dialogData = draft;
      importPreview();
      toast(ready.length + " added. Remaining rows are available to correct.");
    }
  },
});
dialog.addEventListener("change", (e) => {
  if (e.target.hasAttribute("data-import-select")) {
    dialogData.rows.find(
      (r) => r.num === Number(e.target.dataset.importSelect),
    ).selected = e.target.checked;
    importPreview();
  }
});
