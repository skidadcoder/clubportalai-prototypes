/* eslint no-unused-vars: ["error",{"varsIgnorePattern":"^(FACILITIES|datedPreview|minutes|seasonPlan|seed|suggest|timeInput|timeRange|uid|validSavedSeason)$"}] -- Named values consumed by sibling browser scripts. */
"use strict";
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const PROGRAMS = ["National", "Armour", "Elite", "Central"];
const FACILITIES = ["Main Athletic Center", "East Fieldhouse", "North Annex"];
const COURTS = [6, 8, 4];
const TODAY = "2026-12-02";
const COACHES = Array.from({ length: 72 }, (_, i) => {
  const first = [
    "Avery",
    "Riley",
    "Morgan",
    "Taylor",
    "Drew",
    "Jordan",
    "Blair",
    "Logan",
    "Casey",
  ];
  const last = [
    "Lane",
    "Reed",
    "Brooks",
    "Vale",
    "Park",
    "Ellis",
    "Hayes",
    "Shaw",
  ];
  return first[i % first.length] + " " + last[Math.floor(i / first.length)];
});
const RESERVED = [
  {
    id: "r1",
    day: 0,
    facility: 0,
    court: 3,
    start: 990,
    end: 1080,
    label: "Skills clinic",
    type: "Reservation",
  },
  {
    id: "r2",
    day: 0,
    facility: 0,
    court: 6,
    start: 1110,
    end: 1230,
    label: "Floor refinishing",
    type: "Court closed",
  },
  {
    id: "r3",
    day: 3,
    facility: 1,
    court: 1,
    start: 960,
    end: 1050,
    label: "Private lessons",
    type: "Reservation",
  },
];
const uid = () => crypto.randomUUID();
const overlaps = (a, b) => a.start < b.end && b.start < a.end;
const pad = (n) => String(n).padStart(2, "0");
const timeInput = (m) =>
  Number.isFinite(m) ? pad(Math.floor(m / 60)) + ":" + pad(m % 60) : "";
function minutes(s) {
  const m = String(s)
    .trim()
    .match(/^(\d{1,2})(?::(\d\d))?\s*(am|pm)?$/i);
  if (!m) return NaN;
  let h = Number(m[1]),
    min = Number(m[2] || 0);
  if (min > 59 || h > 23 || (m[3] && (h < 1 || h > 12))) return NaN;
  if (m[3]) h = (h % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0);
  return h * 60 + min;
}
function clockTime(m, compact = false) {
  const h = Math.floor(m / 60);
  return (
    (h % 12 || 12) +
    (compact && m % 60 === 0 ? "" : ":" + pad(m % 60)) +
    (h >= 12 ? " PM" : " AM")
  );
}
const timeRange = (p) => {
  const start = clockTime(p.start);
  return (
    (p.start < 720 === p.end < 720 ? start.split(" ")[0] : start) +
    "–" +
    clockTime(p.end)
  );
};
const bounds = (day) => (day < 5 ? [900, 1320] : [480, 1200]);
const asDate = (s) => new Date(s + "T12:00:00Z");
const dayOf = (s) => (asDate(s).getUTCDay() + 6) % 7;
const niceDate = (s, year = false) =>
  asDate(s).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    ...(year ? { year: "numeric" } : {}),
  });
function datesBetween(first, last) {
  const dates = [];
  for (
    let d = asDate(first);
    d <= asDate(last);
    d.setUTCDate(d.getUTCDate() + 1)
  )
    dates.push(d.toISOString().slice(0, 10));
  return dates;
}
function checkPractice(p, others, dated = false) {
  const findings = [];
  const add = (kind, message, other = null, warning = false) =>
    findings.push({ kind, message, other, warning });
  const day = dated ? dayOf(p.date) : p.day;
  const [open, close] = bounds(day);
  if (
    !Number.isInteger(p.start) ||
    !Number.isInteger(p.end) ||
    p.end <= p.start
  )
    add("Time", "End time must be after start time.");
  else if (p.start < open || p.end > close)
    add(
      "Hours",
      "Facility hours are " + clockTime(open) + "–" + clockTime(close) + ".",
    );
  if (!COURTS[p.facility] || !(p.court >= 1 && p.court <= COURTS[p.facility]))
    add("Court", "Choose a court at this facility.");
  for (const r of RESERVED)
    if (
      r.day === day &&
      p.facility === r.facility &&
      p.court === r.court &&
      overlaps(p, r)
    )
      add(r.type, r.label, r.id);
  for (const q of others) {
    if (
      p.id === q.id ||
      q.canceled ||
      (dated ? p.date !== q.date : day !== q.day) ||
      !overlaps(p, q)
    )
      continue;
    const sameCourt = p.court === q.court && p.facility === q.facility;
    if (
      p.team === q.team &&
      sameCourt &&
      p.start === q.start &&
      p.end === q.end
    )
      add("Duplicate", "Identical practice", q.id);
    else if (p.team === q.team)
      add("Team overlap", "Team already has a practice", q.id);
    else if (sameCourt) add("Court overlap", "Court is already assigned", q.id);
    if (p.coaches.some((c) => q.coaches.includes(c)))
      add("Coach overlap", "Coach has another practice", q.id, true);
  }
  return findings;
}
function seed(blank = false) {
  const teams = Array.from({ length: 124 }, (_, i) => {
    const program = i % 4,
      group = Math.floor(i / 4);
    const age = 12 + ((group + program * 2) % 7);
    return {
      id: i,
      name:
        age +
        " " +
        PROGRAMS[program] +
        " " +
        ["Black", "Blue", "Orange", "White", "Silver"][Math.floor(group / 7)],
      program,
      expected: program < 2 ? 3 : 2,
      duration:
        group % 11 === 6
          ? 150
          : group % 9 === 4
            ? 60
            : program === 3
              ? 90
              : 120,
      coaches:
        i % 18 === 17 ? [] : i % 13 === 12 ? [i % 72, (i + 23) % 72] : [i % 72],
      included: true,
    };
  });
  const weekly = [];
  function place(
    team,
    day,
    facility,
    court,
    start,
    duration = teams[team].duration,
  ) {
    const p = {
      id: "w" + weekly.length,
      team,
      day,
      facility,
      court,
      start,
      end: start + duration,
      coaches: [...teams[team].coaches],
    };
    weekly.push(p);
    return p;
  }
  if (!blank) {
    [
      [0, 1, 960, 120],
      [5, 2, 930, 90],
      [10, 3, 1080, 120],
      [3, 4, 960, 90],
      [8, 5, 990, 120],
      [13, 6, 945, 120],
      [18, 1, 1100, 90],
      [23, 2, 1080, 120],
      [28, 4, 1080, 120],
      [33, 5, 1140, 120],
    ].forEach(([t, c, s, d]) => place(t, 0, 0, c, s, d));
    for (const t of teams) {
      const count =
        t.id % 13 === 12
          ? 0
          : t.expected - (t.id % 5 === 0 || t.id % 8 === 1 ? 1 : 0);
      for (
        let n = weekly.filter((p) => p.team === t.id).length;
        n < count;
        n++
      ) {
        for (let attempt = 0; attempt < 550; attempt++) {
          const day = (t.id + 2 * n + Math.floor(attempt / 24)) % 7;
          const facility =
            (t.id + Math.floor(t.id / 4) + n + Math.floor(attempt / 8)) % 3;
          const court = 1 + ((t.id * 5 + n * 3 + attempt) % COURTS[facility]);
          const [open, close] = bounds(day);
          const start =
            open +
            ((t.id * 7 + n * 3 + Math.floor(attempt / 3)) %
              Math.floor((close - open - t.duration) / 30 + 1)) *
              30;
          if (
            (day === 0 && facility === 0) ||
            weekly.some((p) => p.team === t.id && p.day === day)
          )
            continue;
          const p = {
            team: t.id,
            day,
            facility,
            court,
            start,
            end: start + t.duration,
            coaches: t.coaches,
          };
          if (checkPractice(p, weekly).length === 0) {
            place(t.id, day, facility, court, start);
            break;
          }
        }
      }
    }
    // One recurring court conflict is deliberately easy to inspect and resolve.
    place(26, 0, 0, 4, 1140, 90);
  }
  const exception = (
    id,
    reason,
    first,
    last,
    facility = -1,
    court = 0,
    start = 0,
    end = 1440,
    teamIds = [],
  ) => ({
    id,
    reason,
    first,
    last,
    facility,
    court,
    start,
    end,
    teams: teamIds,
  });
  return {
    version: 1,
    first: "2026-11-16",
    last: "2027-05-30",
    teams,
    weekly,
    actual: [],
    created: false,
    defaults: PROGRAMS.map((_, i) => ({
      expected: i < 2 ? 3 : 2,
      duration: i === 3 ? 90 : 120,
    })),
    exceptions: [
      exception("e1", "Winter break", "2026-12-24", "2027-01-01"),
      exception("e2", "Thanksgiving closure", "2026-11-26", "2026-11-27"),
      exception(
        "e3",
        "Court maintenance",
        "2027-01-11",
        "2027-01-11",
        0,
        1,
        960,
        1100,
      ),
      exception("e4", "East Fieldhouse closure", "2027-02-15", "2027-02-15", 1),
      exception(
        "e5",
        "Tournament court reservation",
        "2027-03-06",
        "2027-03-07",
        1,
        3,
        480,
        1020,
      ),
      exception(
        "e6",
        "Team tournament travel",
        "2027-04-12",
        "2027-04-12",
        -1,
        0,
        0,
        1440,
        [0],
      ),
    ],
  };
}
function matchException(p, e) {
  return (
    p.date >= e.first &&
    p.date <= e.last &&
    (e.facility < 0 || e.facility === p.facility) &&
    (!e.court || e.court === p.court) &&
    (!e.teams.length || e.teams.includes(p.team)) &&
    overlaps(p, e)
  );
}
function suggest(p, weekly, allDays = false, anyFacility = false) {
  const teamDays = weekly
    .filter((q) => q.team === p.team && q.id !== p.id)
    .map((q) => q.day);
  const days = allDays ? [...Array(7).keys()] : [p.day];
  const options = [];
  for (const day of days) {
    const [open, close] = bounds(day),
      duration = p.end - p.start;
    for (const facility of anyFacility
      ? [p.facility, ...[0, 1, 2].filter((f) => f !== p.facility)]
      : [p.facility]) {
      for (let start = open; start + duration <= close; start += 15) {
        for (let court = 1; court <= COURTS[facility]; court++) {
          const candidate = {
            ...p,
            facility,
            court,
            day,
            start,
            end: start + duration,
          };
          const sameDay = teamDays.includes(day);
          const adjacent = teamDays.some((d) =>
            [1, 6].includes(Math.abs(d - day)),
          );
          const score =
            (sameDay ? 3000 : 0) +
            (adjacent ? 80 : 0) +
            Math.abs(start - p.start) +
            (day !== p.day ? 40 : 0) +
            (facility !== p.facility ? 100 : 0) +
            (court !== p.court ? 1 : 0);
          options.push({ candidate, score });
        }
      }
    }
  }
  options.sort((a, b) => a.score - b.score);
  return (
    options.find(({ candidate }) => !checkPractice(candidate, weekly).length)
      ?.candidate || null
  );
}
function seasonPlan(s) {
  const weekly = s.weekly.filter((w) => s.teams[w.team].included);
  const dates = datesBetween(s.first, s.last),
    byDay = DAYS.map((_, i) => dates.filter((d) => dayOf(d) === i));
  const candidates = [],
    excluded = [],
    pending = [],
    affected = new Map(s.exceptions.map((e) => [e.id, []]));
  const saved = new Map(s.actual.map((p) => [p.id, p]));
  const signature = (p) =>
    [p.team, p.date, p.facility, p.court, p.start, p.end].join("/");
  const existing = new Set(s.actual.filter((p) => !p.canceled).map(signature));
  let matched = 0,
    past = 0,
    canceled = 0;
  for (const w of weekly)
    for (const date of byDay[w.day]) {
      const p = { ...w, date, series: w.id, id: w.id + "@" + date };
      candidates.push(p);
      const reasons = s.exceptions.filter((e) => matchException(p, e));
      if (reasons.length) {
        excluded.push(p);
        reasons.forEach((e) => affected.get(e.id).push(p));
        continue;
      }
      if (saved.get(p.id)?.canceled) {
        canceled++;
        continue;
      }
      if (saved.has(p.id) || existing.has(signature(p))) {
        matched++;
        continue;
      }
      if (s.created && date < TODAY) {
        past++;
        continue;
      }
      pending.push(p);
    }
  const grouped = new Map();
  const byDate = new Map();
  function group(p, f, counterpart) {
    const other = f.other?.split("@")[0] || "";
    const existingRecord = saved.get(f.other);
    const key = [
      f.kind,
      ...[p.series, other].sort(),
      existingRecord
        ? [
            existingRecord.facility,
            existingRecord.court,
            existingRecord.start,
            existingRecord.end,
            existingRecord.coaches.join(","),
          ].join("/")
        : "weekly",
    ].join("/");
    if (!grouped.has(key))
      grouped.set(key, {
        ...f,
        ids: [p.series, other],
        dates: new Set(),
        sample: p,
        counterpart,
        existingId: existingRecord?.id,
      });
    grouped.get(key).dates.add(p.date);
  }
  for (const p of s.actual.filter((p) => !p.canceled)) {
    if (!byDate.has(p.date)) byDate.set(p.date, []);
    byDate.get(p.date).push(p);
  }
  for (const p of pending) {
    const others = byDate.get(p.date) || [];
    checkPractice(p, others, true).forEach((f) =>
      group(
        p,
        f,
        others.find((q) => q.id === f.other),
      ),
    );
    others.push(p);
    byDate.set(p.date, others);
  }
  return {
    weekly,
    candidates,
    excluded,
    pending,
    affected,
    matched,
    past,
    canceled,
    issues: [...grouped.values()],
  };
}
function datedPreview(s, origin, changes, scope) {
  const targets = s.actual.filter(
    (p) =>
      !p.canceled &&
      p.date >= TODAY &&
      (scope === "one"
        ? p.id === origin.id
        : p.date >= origin.date &&
          !p.custom &&
          (scope === "series"
            ? p.series === origin.series
            : p.team === origin.team)),
  );
  const ids = new Set(targets.map((p) => p.id));
  const byDate = new Map();
  for (const p of s.actual.filter((p) => !p.canceled && !ids.has(p.id))) {
    if (!byDate.has(p.date)) byDate.set(p.date, []);
    byDate.get(p.date).push(p);
  }
  const problems = new Set(),
    warnings = new Set();
  const proposed = targets.map((p) => {
    const next = {
      ...p,
      ...changes,
      day: dayOf(changes.date || p.date),
      custom: scope === "one" || p.custom,
    };
    if (next.date < TODAY || next.date < s.first || next.date > s.last)
      problems.add("Choose a remaining date inside the season.");
    for (const e of s.exceptions)
      if (matchException(next, e))
        problems.add(e.reason + " · " + niceDate(next.date));
    const others = byDate.get(next.date) || [];
    for (const f of checkPractice(next, others, true))
      (f.warning ? warnings : problems).add(
        f.message + " · " + niceDate(next.date),
      );
    others.push(next);
    byDate.set(next.date, others);
    return next;
  });
  return { proposed, problems: [...problems], warnings: [...warnings] };
}

function validSavedSeason(s) {
  if (
    !s ||
    s.version !== 1 ||
    !Array.isArray(s.teams) ||
    s.teams.length !== 124 ||
    !Array.isArray(s.defaults) ||
    s.defaults.length !== PROGRAMS.length ||
    !Array.isArray(s.weekly) ||
    !Array.isArray(s.exceptions) ||
    !Array.isArray(s.actual) ||
    typeof s.created !== "boolean"
  )
    return false;
  const civil = (d) =>
    typeof d === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(d) &&
    Number.isFinite(asDate(d).getTime()) &&
    asDate(d).toISOString().slice(0, 10) === d;
  if (
    !civil(s.first) ||
    !civil(s.last) ||
    s.first > s.last ||
    (asDate(s.last) - asDate(s.first)) / 86400000 > 366
  )
    return false;
  const staff = (arr) =>
    Array.isArray(arr) &&
    arr.every((id) => Number.isInteger(id) && id >= 0 && id < COACHES.length);
  const pref = (t) =>
    t &&
    Number.isInteger(t.expected) &&
    t.expected >= 1 &&
    t.expected <= 7 &&
    Number.isInteger(t.duration) &&
    t.duration >= 15 &&
    t.duration <= 420;
  const timing = (p) =>
    Number.isInteger(p.start) &&
    Number.isInteger(p.end) &&
    p.start >= 0 &&
    p.end <= 1440 &&
    p.start < p.end;
  const assignment = (p) =>
    p &&
    typeof p.id === "string" &&
    Number.isInteger(p.team) &&
    s.teams[p.team] &&
    Number.isInteger(p.day) &&
    p.day >= 0 &&
    p.day <= 6 &&
    Number.isInteger(p.facility) &&
    COURTS[p.facility] &&
    Number.isInteger(p.court) &&
    p.court >= 1 &&
    p.court <= COURTS[p.facility] &&
    timing(p) &&
    staff(p.coaches);
  return (
    s.defaults.every(pref) &&
    s.teams.every(
      (t, i) =>
        pref(t) &&
        t.id === i &&
        typeof t.name === "string" &&
        Number.isInteger(t.program) &&
        PROGRAMS[t.program] &&
        staff(t.coaches),
    ) &&
    s.weekly.every(assignment) &&
    s.actual.every(
      (p) => assignment(p) && civil(p.date) && typeof p.series === "string",
    ) &&
    s.exceptions.every(
      (e) =>
        e &&
        typeof e.id === "string" &&
        typeof e.reason === "string" &&
        civil(e.first) &&
        civil(e.last) &&
        e.first <= e.last &&
        timing(e) &&
        Array.isArray(e.teams) &&
        e.teams.every((i) => s.teams[i]),
    )
  );
}
