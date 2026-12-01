/* global icon */
import {
  seasonDocuments,
  acknowledgments,
  seasonSteps,
  paymentRails,
  newEnrollment,
  quote,
  money,
} from "./season.js";
const main = document.querySelector("#main");
const reader = document.querySelector("#reader");
const picker = document.querySelector("#example");
const requested = new URLSearchParams(location.search).get("demo");
const knownModes = Array.from(picker.options, (option) => option.value);
const storageKey = "weekbook-season-enrollment-v1";
let s = newEnrollment(knownModes.includes(requested) ? requested : "standard");
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (
    saved &&
    knownModes.includes(saved.mode) &&
    (!requested || requested === saved.mode)
  )
    s = saved;
} catch {
  /* Demo can also run in memory. */
}
// Earlier drafts kept plan selection ahead of method entry.
if (s.methodPrepared === undefined) {
  s.methodPrepared =
    s.authorized || ["review", "pending", "done"].includes(s.page);
  if (!s.methodPrepared && s.page === "plan") s.page = "details";
  if (!s.methodPrepared && s.page === "paused" && s.resume === "plan")
    s.resume = "details";
}
let openDocument = 0;
let error = "";
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const fullName = () =>
  [s.contact.first.trim(), s.contact.last.trim()].filter(Boolean).join(" ");
const checked = (value) => (value ? "checked" : "");
const selected = (value, current) => (value === current ? "selected" : "");
const act = (label, action, cls = "link", tail = "") =>
  `<button type="button" class="${cls}" data-act="${action}">${esc(label)}${tail}</button>`;
const submit = (label) =>
  `<button class="primary" type="submit">${esc(label)} ${icon("arrow")}</button>`;
const form = (body, label) =>
  `<form id="task">${body}<div role="alert" id="error" tabindex="-1" class="notice">${esc(error)}</div><div class="actions">${submit(label)}</div></form>`;
const field = (label, name, value = "", attrs = "required") =>
  `<label class="field">${esc(label)}<input name="${name}" value="${esc(value)}" ${attrs}></label>`;
const select = (label, name, current, options) =>
  `<label class="field">${esc(label)}<select name="${name}">${options.map(([value, text]) => `<option value="${value}" ${selected(value, current)}>${esc(text)}</option>`).join("")}</select></label>`;
const check = (label, name, on = false) =>
  `<label class="check"><input type="checkbox" name="${name}" required ${checked(on)}><span>${esc(label)}</span></label>`;
const radio = (name, value, current, label, help) =>
  `<label class="option"><input type="radio" name="${name}" value="${value}" ${checked(value === current)}><span><b>${esc(label)}</b><small>${esc(help)}</small></span></label>`;
const line = (label, value) =>
  `<div class="ledger-row"><span>${esc(label)}</span><b>${esc(value)}</b></div>`;
const heading = (title, sub = "") =>
  `<h2 tabindex="-1" id="task-title">${esc(title)}</h2>${sub ? '<p class="lead">' + esc(sub) + "</p>" : ""}`;
const methodLabel = () =>
  s.rail === "bank"
    ? s.method === "new"
      ? (s.bankType || "Checking") + " •• 6789"
      : "Checking •• 3091"
    : "Visa •• " + (s.method === "new" ? "1111" : "4242");
const stepsByPage = {
  agreement: 0,
  assignment: 0,
  contact: 1,
  plan: 2,
  details: 1,
  review: 3,
  pending: 3,
  done: 4,
};
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(s));
  } catch {
    /* Storage is optional. */
  }
}
function go(page) {
  error = "";
  s.page = page;
  save();
  render();
  window.scrollTo(0, 0);
  document.querySelector("#task-title")?.focus({ preventScroll: true });
}
function tell(text) {
  error = text;
  const box = document.querySelector("#error");
  if (box) {
    box.textContent = text;
    box.focus();
  }
}
function tracker() {
  const active = stepsByPage[s.page] ?? 0;
  return `<ol class="tracker" aria-label="Enrollment progress">${seasonSteps
    .map(
      (step, i) =>
        `<li class="${i < active ? "past" : ""}" ${i === active ? 'aria-current="step"' : ""}><span>${i < active ? icon("check") : i + 1}</span>${i === 3 && quote(s).now === 0 ? "Finish" : step}</li>`,
    )
    .join("")}</ol>`;
}
function offerCard() {
  return `<section class="placement" aria-label="Accepted offer"><div class="placement-head"><span>${icon("check")} Offer accepted</span><span>2026–27</span></div>
    <div class="athlete"><img src="../weekbook-registration/assets/jordan.jpg" alt=""><div><h2>Jordan Carter</h2><p>14 Elite Black</p></div></div>
    <div class="placement-foot"><span>Girls volleyball</span><span>Regular placement</span></div></section>`;
}
function schedule() {
  const q = quote(s);
  return `<details class="schedule"><summary>View payment schedule</summary>${q.schedule.map((row) => line(row.date + " · " + row.label, money(row.cents))).join("")}</details>`;
}
function summary() {
  const q = quote(s);
  const initial = ["agreement", "assignment", "contact", "details"].includes(
    s.page,
  );
  if (initial && !s.planSaved) {
    return `<section class="cost"><h2>Season cost</h2>${line("Check/ACH", money(quote(s, "bank").total))}${s.mode !== "fixed" ? line("Credit/Debit", money(quote(s, "card").total)) : ""}
      <p class="sub">${s.secondary ? "Prices shown for your assigned share." : "Includes tuition, deposit and uniform kit."} ${s.mode === "fixed" ? "Your offer specifies Check/ACH." : "Your final total depends on your payment method and optional items."}</p></section>`;
  }
  const finished = s.page === "done";
  return `<section class="cost"><h2>${s.split ? "Your share · " + q.percentage + "%" : "Your season cost"}</h2>
    ${line("Season tuition", money(q.amounts.tuition))}${line("Deposit", money(q.amounts.deposit))}${line("Uniform kit · required", money(q.amounts.kit))}
    ${s.extra ? line("Warm-up top", money(q.amounts.warmup)) : ""}${line("Season total", money(q.total))}
    <div class="due"><span>${finished ? "Paid at enrollment" : "At enrollment"}</span><b>${money(q.now)}</b></div>
    ${line("Scheduled balance", money(q.later))}${schedule()}</section>`;
}
function documentRows() {
  return `<div class="documents">${seasonDocuments.map((doc, i) => `<button type="button" class="doc" data-act="doc-${i}"><span class="paper-icon">${docIcon()}</span><span><b>${esc(doc.title)}</b><small>Version ${doc.version} · ${s.reviewed.includes(i) ? "Reviewed" : "Review required"}</small></span>${icon(s.reviewed.includes(i) ? "check" : "arrow")}</button>`).join("")}</div>`;
}
function docIcon() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></svg>';
}
function agreement() {
  if (s.mode === "unready")
    return heading(
      "Your agreement is being prepared",
      "Your offer is accepted. Check back here when the club has prepared the season documents.",
    );
  if (s.signed)
    return (
      heading(
        "Your signed agreement",
        "Signed electronically by " + s.signature + ".",
      ) +
      documentRows() +
      act("Return to payment plan", "plan", "primary")
    );
  const left = seasonDocuments.findIndex((_, i) => !s.reviewed.includes(i));
  const signing = left < 0;
  return (
    heading(
      "Review your agreements",
      "Read the club’s two season documents, then sign for Jordan.",
    ) +
    documentRows() +
    (signing
      ? form(
          `<h3 class="group">Acknowledgments</h3>${acknowledgments.map(([key, label]) => check(label, key, s.checks[key])).join("")}
    <h3 class="group">Electronic signature</h3>${field("Full legal name", "signature", s.signature || fullName())}<p class="sub">Use the name on your account, ${esc(fullName())}.</p>
    ${check("I agree to use electronic records and electronic signatures for this participation agreement.", "electronic", s.electronic)}`,
          "Agree and sign",
        )
      : `<div class="actions">${act(s.reviewed.length ? "Review next document" : "Review first document", "doc-" + left, "primary", icon("arrow"))}<span class="sub">${s.reviewed.length} of 2 reviewed</span></div>`)
  );
}
function showDoc(i) {
  openDocument = i;
  const doc = seasonDocuments[i];
  reader.innerHTML = `<div class="reader-top"><span>Document ${i + 1} of ${seasonDocuments.length} · Version ${doc.version}</span>${act("Close", "close")}</div>
  <h2 id="reader-title">${doc.title}</h2><p class="sub">Illustrative season document · Winter Park Volleyball Club</p>
  ${doc.sections.map(([title, body]) => `<h3>${title}</h3><p>${body}</p>`).join("")}
  <div class="actions">${s.signed ? act("Close document", "close", "secondary") : act("Mark reviewed & continue", "read", "primary", icon("arrow"))}</div>`;
  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
  reader.querySelector("button").focus();
}
function contact() {
  return (
    heading(
      "Confirm your information",
      "These details identify the person accepting the payer share.",
    ) +
    form(
      `<div class="grid">
    ${field("First name", "first", s.contact.first)}${field("Last name", "last", s.contact.last)}
    ${field("Phone", "phone", s.contact.phone, 'type="tel" required')}
    ${select(
      "Relationship to Jordan",
      "relation",
      s.contact.relation,
      [
        "Parent",
        "Legal Guardian",
        "Grandparent",
        "Other Family Member",
        "Family Friend",
        "Self",
      ].map((x) => [x, x]),
    )}</div>`,
      "Confirm and continue",
    )
  );
}
function splitFields() {
  if (s.secondary) return line("Assigned responsibility", s.share + "%");
  if (s.planSaved)
    return (
      line(
        "Payment responsibility",
        s.split ? "You cover " + (100 - s.share) + "%" : "You cover 100%",
      ) +
      (s.split
        ? line("Assigned second payer", s.inviteEmail + " · " + s.share + "%") +
          '<p class="sub">Contact the club to correct a saved payer assignment.</p>'
        : "")
    );
  return `<details class="split" ${s.split ? "open" : ""}><summary>Share costs with another payer</summary>
  <label class="check"><input type="checkbox" name="split" ${checked(s.split)}>Add a second payer</label>
  ${
    s.split
      ? `<div class="grid">${field("Second payer email", "inviteEmail", s.inviteEmail, 'type="email" placeholder="sam@example.test" required')}
  ${field("Name (optional)", "inviteName", s.inviteName, "")}${field("Second payer share (%)", "share", s.share, 'type="number" min="1" max="99" step="1" required')}
  ${select("Deposit responsibility", "depositPolicy", s.depositPolicy, [
    ["proportional", "Split by percentage"],
    ["primary", "I pay the full deposit"],
  ])}</div>
  <div id="assignment-preview">${assignmentPreview()}</div><p class="sub">Saving the plan fixes this assignment. Each payer signs and authorizes their own share. Both must finish for Jordan to be enrolled.</p>`
      : ""
  }</details>`;
}
function assignmentPreview() {
  const other = { ...s, secondary: true };
  return (
    line("Assigned account", s.inviteEmail.trim() || "Enter an email above") +
    line(
      "Second payer’s season share",
      s.share +
        "% · " +
        money(quote(other, "bank").total) +
        " Check/ACH" +
        (s.mode === "fixed"
          ? ""
          : " or " + money(quote(other, "card").total) + " Credit/Debit"),
    )
  );
}
function plan() {
  const q = quote(s);
  return (
    heading(
      "Choose your payment plan",
      "Review your share and season items, then decide how much to pay and when.",
    ) +
    form(
      `${line("Payment method", methodLabel())}${act("Change payment method", "edit-details")}
      ${splitFields()}
      <fieldset><legend>Season items</legend>${line("Uniform kit · required", money(q.amounts.kit))}
    ${s.secondary ? line("Warm-up top", s.extra ? "Included" : "Not selected by primary payer") : `<label class="check item"><input type="checkbox" name="extra" ${checked(s.extra)}><span>Warm-up top <small>Optional</small></span><b>${money(quote({ ...s, extra: true }).amounts.warmup)}</b></label>`}</fieldset>
    ${s.mode === "reduced" ? '<p class="notice">Your club approved a 50% deposit reduction. The reduced amount is included in your total.</p>' : ""}
      <fieldset><legend>How would you like to pay?</legend><div class="tiles">${radio("plan", "installments", s.plan, "Deposit + installments", money(quote({ ...s, plan: "installments" }).now) + " at enrollment")}${radio("plan", "full", s.plan, "Pay in full", money(q.total) + " at enrollment")}</div></fieldset>
    ${
      s.plan === "installments"
        ? select("Tuition frequency", "frequency", s.frequency, [
            ["monthly", "Monthly · 4 installments"],
            ["twice", "Twice monthly · 8 installments"],
          ])
        : ""
    }
      <div class="inline-amount">${line("At enrollment", money(q.now))}${line("Scheduled balance", money(q.later))}</div>
      ${schedule()}
      <h3 class="group">Payment authorization</h3>
      ${check("I authorize Winter Park Volleyball Club to automatically charge this payment method for fees due under my participation agreement on their scheduled due dates.", "authorize", s.authorized)}
      <p class="sub">${q.now ? "You’ll confirm the first payment on the next screen." : "Nothing is due at enrollment. Saving completes your part today."}</p>`,
      q.now ? "Save plan and review first payment" : "Save plan and finish",
    )
  );
}
function sampleFields() {
  return s.rail === "bank"
    ? [
        ["holder", "Name on account", fullName()],
        ["bank", "Bank name (optional)", "Example Bank"],
        ["routing", "Routing number", "021000021"],
        ["account", "Account number", "123456789"],
        ["confirm", "Confirm account number", "123456789"],
      ]
    : [
        ["cardFirst", "Cardholder first name", s.contact.first],
        ["cardLast", "Cardholder last name", s.contact.last],
        ["card", "Card number", "4111111111111111"],
        ["month", "Expiration month", "12"],
        ["year", "Expiration year", "2029"],
        ["code", "Security code", "123"],
        ["zip", "Billing ZIP", "32789"],
      ];
}
function newMethod() {
  return `<div class="sample-entry"><p class="sub">Use the fictional payment details provided for this demo.</p>
    ${act("Fill sample details", "fill-method")}<div class="grid">
    ${sampleFields()
      .map(([key, label]) =>
        field(
          label,
          key,
          "",
          (key === "bank" ? "" : "required ") +
            (key === "code" ? 'type="password" ' : "") +
            'autocomplete="off"',
        ),
      )
      .join("")}
    ${
      s.rail === "bank"
        ? select(
            "Account type",
            "bankType",
            s.bankType || "Checking",
            ["Checking", "Savings", "Business checking"].map((x) => [x, x]),
          ) +
          select(
            "Account holder type",
            "holderType",
            s.holderType || "Personal",
            [
              ["Personal", "Personal"],
              ["Business", "Business"],
            ],
          )
        : ""
    }</div></div>`;
}
function details() {
  return (
    heading(
      "Choose your payment method",
      s.mode === "fixed"
        ? "Your offer uses Check/ACH. Choose the bank account to use."
        : "Compare bank and card prices. You’ll choose your payment schedule next.",
    ) +
    `<details class="signed"><summary>Agreement signed by ${esc(s.signature)}</summary>${documentRows()}</details>` +
    form(
      `<fieldset><legend>Payment method pricing</legend>${
        s.mode === "fixed"
          ? line("Offered method", "Check/ACH")
          : `<div class="tiles">${Object.entries(paymentRails)
              .map(([value, label]) =>
                radio(
                  "rail",
                  value,
                  s.rail,
                  label,
                  money(quote(s, value).total) + " total",
                ),
              )
              .join("")}</div>`
      }</fieldset>
      <fieldset><legend>Payment details</legend><div class="method-list">${radio("method", "saved", s.method, s.rail === "bank" ? "Checking •• 3091" : "Visa •• 4242", "Saved demo method · " + fullName())}
      ${radio("method", "new", s.method, s.rail === "bank" ? "Use another bank account" : "Use another card", "Sample payment details")}</div></fieldset>
      ${s.method === "new" ? (s.methodPrepared ? line("Prepared method", methodLabel()) + act("Re-enter sample details", "reenter-method") : newMethod()) : ""}`,
      "Continue to payment plan",
    )
  );
}
function review() {
  const q = quote(s);
  return (
    heading(
      "Review your first payment",
      "Check the amount and method before confirming.",
    ) +
    form(
      `<div class="payment-slip"><span>Pay at enrollment</span><b>${money(q.now)}</b></div>
    ${q.schedule
      .filter((row) => row.date === "At enrollment")
      .map((row) => line(row.label, money(row.cents)))
      .join("")}
    ${line("Payment plan", s.plan === "full" ? "Pay in full" : s.frequency === "twice" ? "Deposit + twice-monthly installments" : "Deposit + monthly installments")}${line("Payment method", methodLabel())}${line("Payer", fullName())}${line("Receipt email", s.contact.email)}${line("Remaining scheduled", money(q.later))}
    ${schedule()}${act("Change payment plan", "edit-plan")}`,
      "Pay " + money(q.now) + " and confirm",
    )
  );
}
function receipt() {
  const q = quote(s);
  const next = q.schedule.filter((row) => row.date !== "At enrollment");
  return (
    heading(
      s.split && !s.otherDone ? "Your part is complete" : "Jordan is enrolled",
      s.split && !s.otherDone
        ? "Enrollment is waiting on " +
            (s.secondary
              ? "the primary payer."
              : s.inviteEmail + " to finish their share.")
        : "Jordan’s placement on 14 Elite Black is confirmed for the 2026–27 season.",
    ) +
    `<div class="confirmation">${icon("check")} ${q.now ? money(q.now) + " paid at enrollment" : "No payment due at enrollment"}</div>
    ${next.length ? `<h3 class="group">Next scheduled payment</h3>${line(next[0].date, money(next.filter((row) => row.date === next[0].date).reduce((a, row) => a + row.cents, 0)))}${schedule()}` : "<p>Your season balance is paid in full.</p>"}
    <details><summary>${q.now ? "View sample receipt" : "View enrollment record"}</summary>${line("Player", "Jordan Carter")}${line("Payer", fullName())}${line("Receipt email", s.contact.email)}${line("Method", methodLabel())}
    ${q.schedule
      .filter((row) => row.date === "At enrollment")
      .map((row) => line(row.label, money(row.cents)))
      .join(
        "",
      )}${line("Paid", money(q.now))}${line("Agreement signed by", s.signature)}</details>`
  );
}
function content() {
  switch (s.page) {
    case "agreement":
      return agreement();
    case "assignment":
      return (
        heading(
          "You’ve been added as a payer",
          "Review your assignment for Jordan Carter before accepting financial responsibility.",
        ) +
        line("Signed-in demo account", fullName() + " · " + s.contact.email) +
        (s.inviteName ? line("Name on invitation", s.inviteName) : "") +
        line("Your season share", s.share + "%") +
        line(
          "Deposit",
          s.depositPolicy === "primary"
            ? "Covered by primary payer"
            : "Split by responsibility",
        ) +
        act("Continue enrollment", "accept-share", "primary")
      );
    case "contact":
      return contact();
    case "plan":
      return plan();
    case "details":
      return details();
    case "review":
      return review();
    case "done":
      return receipt();
    case "pending":
      return (
        heading(
          "Your payment is processing",
          "Keep this reference: WP-DEMO-1048. Your payment has been submitted. Check its status here before taking any further action.",
        ) + act("Check demo payment status", "status", "secondary")
      );
    case "paused":
      return (
        heading(
          "Continue Jordan’s enrollment",
          "Return in this browser to pick up where you left off.",
        ) + act("Resume enrollment", "resume", "primary")
      );
    default:
      return heading(
        "Enrollment in progress",
        "Jordan’s accepted placement is being completed by the assigned payer.",
      );
  }
}
function render() {
  const active = stepsByPage[s.page];
  const privateView = s.page === "observer";
  picker.value = s.mode;
  document.querySelector("#switch-payer").hidden = !(
    s.page === "done" &&
    s.split &&
    !s.secondary
  );
  main.innerHTML = `<div class="trail"><span>Family portal</span>${icon("arrow")}<span>Jordan Carter</span>${icon("arrow")}<b>Enrollment</b></div>
    <div class="page-title"><h1>Season enrollment</h1>${active !== undefined && active < 4 && s.page !== "pending" && s.mode !== "unready" ? act("Save and exit", "pause") : ""}</div>
    ${active !== undefined ? tracker() : ""}
    ${active !== undefined ? `<details class="mobile-cost"><summary>${active <= 1 ? "Accepted offer & season prices" : active === 4 ? "Offer & payment summary" : "Your cost · " + money(quote(s).now) + " at enrollment"}</summary>${offerCard()}${summary()}</details>` : ""}
    <div class="layout enrollment"><article class="work">${content()}</article><aside class="aside">${offerCard()}
    ${privateView || s.page === "paused" ? "" : summary()}</aside></div>`;
}
function handleAction(action) {
  if (action.startsWith("doc-")) {
    showDoc(Number(action.slice(4)));
    return;
  }
  switch (action) {
    case "close":
      reader.close();
      break;
    case "reenter-method":
      s.methodPrepared = false;
      s.authorized = false;
      go("details");
      break;
    case "fill-method":
      for (const [key, , value] of sampleFields())
        main.querySelector('[name="' + key + '"]').value = value;
      s.authorized = false;

      save();
      break;
    case "read": {
      if (!s.reviewed.includes(openDocument)) s.reviewed.push(openDocument);
      reader.close();
      save();
      render();
      const next = seasonDocuments.findIndex((_, i) => !s.reviewed.includes(i));
      if (next >= 0) showDoc(next);
      else document.querySelector('[name="refund"]')?.focus();
      break;
    }
    case "accept-share":
      go("agreement");
      break;
    case "pause":
      s.resume = s.page;
      go("paused");
      break;
    case "resume":
      go(s.resume || "agreement");
      break;
    case "edit-plan":
      s.authorized = false;
      go("plan");
      break;
    case "edit-details":
      s.authorized = false;
      go("details");
      break;
    case "status":
      go("done");
      break;
    case "plan":
      go("plan");
      break;
  }
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-act]");
  if (button) handleAction(button.dataset.act);
});
main.addEventListener("input", (e) => {
  const { name, value, type, checked: on } = e.target;
  if (s.page === "agreement") {
    if (name === "signature") s.signature = value;
    else if (name === "electronic") s.electronic = on;
    else if (acknowledgments.some(([key]) => key === name)) s.checks[name] = on;
  }
  if (s.page === "contact" && Object.hasOwn(s.contact, name))
    s.contact[name] = value;
  if (s.page === "plan" && ["inviteName", "inviteEmail"].includes(name)) {
    s[name] = value;
    if (name === "inviteEmail") {
      s.authorized = false;
      main.querySelector('[name="authorize"]').checked = false;
      document.querySelector("#assignment-preview").innerHTML =
        assignmentPreview();
    }
  }
  if (s.page === "plan" && name === "authorize") s.authorized = on;
  if (
    s.page === "details" &&
    s.method === "new" &&
    sampleFields().some(([key]) => name === key)
  ) {
    s.authorized = false;
  }
  if (type !== "radio") save();
});
main.addEventListener("change", (e) => {
  const { name, value, checked: on } = e.target;
  const changes = [
    "rail",
    "plan",
    "frequency",
    "extra",
    "split",
    "share",
    "depositPolicy",
    "method",
    "bankType",
    "holderType",
  ];
  if (!changes.includes(name)) return;
  if (name === "bankType" || name === "holderType") {
    s[name] = value;
    s.authorized = false;

    save();
    return;
  }
  if (name === "share" && (!e.target.validity.valid || !value)) return;
  s[name] = ["extra", "split"].includes(name)
    ? on
    : name === "share"
      ? Number(value)
      : value;
  if (name === "rail") s.method = "saved";
  if (name === "rail" || name === "method") s.methodPrepared = false;
  s.authorized = false;
  save();
  render();
  const fields = [...main.querySelectorAll('[name="' + name + '"]')];
  (fields.find((el) => el.value === value) || fields[0])?.focus({
    preventScroll: true,
  });
});
main.addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.target.id !== "task") return;
  const data = new FormData(event.target);
  switch (s.page) {
    case "agreement": {
      const name = String(data.get("signature") || "").trim();
      if (name.toLowerCase().replace(/\s+/g, " ") !== fullName().toLowerCase())
        return tell(
          "Enter the full legal name on your account: " + fullName() + ".",
        );
      if (
        s.reviewed.length !== seasonDocuments.length ||
        !acknowledgments.every(([key]) => data.has(key)) ||
        !data.has("electronic")
      )
        return tell(
          "Review both documents and select each required acknowledgment.",
        );
      s.signature = name;
      s.signed = true;
      go(s.secondary ? "contact" : "details");
      break;
    }
    case "contact":
      if (
        !s.contact.first.trim() ||
        !s.contact.last.trim() ||
        s.contact.phone.replace(/\D/g, "").length !== 10
      )
        return tell("Enter a first and last name and a 10-digit phone number.");
      go("details");
      break;
    case "plan":
      if (
        s.split &&
        !s.secondary &&
        s.inviteEmail.trim().toLowerCase() === s.contact.email
      )
        return tell("Use the other payer’s email address.");
      if (!s.methodPrepared) {
        go("details");
        return;
      }
      if (!data.has("authorize"))
        return tell("Authorize the payment schedule to continue.");
      s.planSaved = true;
      s.authorized = true;
      go(quote(s).now ? "review" : "done");
      break;
    case "details":
      if (
        s.method === "new" &&
        !s.methodPrepared &&
        sampleFields().some(
          ([key, , value]) => key !== "bank" && data.get(key) !== value,
        )
      ) {
        return tell(
          "Use Fill sample details to enter the demo payment information, then continue to your plan.",
        );
      }
      s.methodPrepared = true;
      s.authorized = false;
      go("plan");
      break;
    case "review":
      if (!s.authorized) {
        go("plan");
        return;
      }
      if (s.mode === "decline" && !s.failedOnce) {
        s.failedOnce = true;
        save();
        tell(
          "Payment declined. Nothing was collected. Review your method or try the demo payment again.",
        );
        return;
      }
      go(s.mode === "pending" ? "pending" : "done");
      break;
  }
});
function reset(mode) {
  s = newEnrollment(mode);
  const url = new URL(location.href);
  url.searchParams.set("demo", mode);
  history.replaceState(null, "", url);
  go(s.page);
}
picker.addEventListener("change", () => reset(picker.value));
document.querySelector("#reset").addEventListener("click", () => reset(s.mode));
document.querySelector("#switch-payer").addEventListener("click", () => {
  const primary = s;
  s = newEnrollment(primary.mode);
  const contact = {
    ...newEnrollment("invited").contact,
    email: primary.inviteEmail,
  };
  Object.assign(s, {
    secondary: true,
    split: true,
    otherDone: true,
    share: primary.share,
    extra: primary.extra,
    inviteName: primary.inviteName,
    depositPolicy: primary.depositPolicy,
    contact,
  });
  go("assignment");
});
render();
