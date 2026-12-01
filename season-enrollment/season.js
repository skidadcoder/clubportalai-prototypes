"use strict";

// Fictional club terms. All money in cents.
const seasonDocuments = [
  {
    title: "Season participation agreement",
    version: "1.0",
    sections: [
      [
        "Team placement",
        "Jordan Carter has accepted a regular placement on 14 Elite Black for the 2026–27 season. Participating families follow the team schedule and tell the coach when an athlete will miss a practice or event.",
      ],
      [
        "Financial responsibility",
        "The payer reviews the offered prices, season items and payment dates before authorizing a payment method. With a second payer, each person signs and authorizes their own share.",
      ],
      [
        "Refund policy",
        "For this example season, a family requesting a withdrawal or refund contacts the club. A request does not automatically cancel a scheduled payment.",
      ],
    ],
  },
  {
    title: "Family code of conduct",
    version: "1.0",
    sections: [
      [
        "At practices and events",
        "Athletes and families treat teammates, coaches, officials and other families with respect. Follow venue instructions and give athletes space to play.",
      ],
      [
        "Raising a concern",
        "Bring a safety concern to the coach or club staff. Families may contact the club to discuss expectations before signing.",
      ],
    ],
  },
];
const acknowledgments = [
  ["refund", "I understand the club refund policy for this season."],
  [
    "responsibility",
    "I understand the financial responsibility described in the participation agreement.",
  ],
  [
    "conduct",
    "I have reviewed the family code of conduct and agree to follow it.",
  ],
];
const seasonSteps = [
  "Agreement",
  "Payment method",
  "Payment plan",
  "First payment",
];
const paymentRails = { bank: "Check/ACH", card: "Credit/Debit" };
const demoAccounts = {
  primary: {
    first: "Alex",
    last: "Carter",
    email: "alex@example.test",
    phone: "407-555-0142",
    relation: "Parent",
  },
  secondary: {
    first: "Sam",
    last: "Carter",
    email: "sam@example.test",
    phone: "407-555-0153",
    relation: "Legal Guardian",
  },
};
const sampleRates = {
  bank: { tuition: 80000, deposit: 15000, kit: 5000, warmup: 3000 },
  card: { tuition: 83200, deposit: 15600, kit: 5200, warmup: 3120 },
};
function newEnrollment(mode) {
  const secondary = mode === "invited";
  return {
    mode,
    page: secondary
      ? "assignment"
      : mode === "observer"
        ? "observer"
        : "agreement",
    secondary,
    signed: false,
    reviewed: [],
    checks: {},
    signature: "",
    electronic: false,
    contact: { ...demoAccounts[secondary ? "secondary" : "primary"] },
    plan: "installments",
    rail: "bank",
    frequency: "monthly",
    extra: false,
    split: secondary,
    share: 50,
    inviteEmail: secondary ? "sam@example.test" : "",
    inviteName: "",
    depositPolicy: "proportional",
    otherDone: false,
    methodPrepared: false,
    planSaved: false,
    method: "saved",
    authorized: false,
    failedOnce: false,
  };
}
function quote(s, rail = s.rail) {
  const prices = sampleRates[rail];
  const percentage = !s.split ? 100 : s.secondary ? s.share : 100 - s.share;
  function part(cents, deposit = false) {
    if (deposit && s.split && s.depositPolicy === "primary")
      return s.secondary ? 0 : cents;
    // Assign any rounding remainder to the primary payer.
    if (s.split && !s.secondary)
      return cents - Math.round((cents * s.share) / 100);
    return Math.round((cents * percentage) / 100);
  }
  const amounts = {
    tuition: part(prices.tuition),
    deposit: part(
      s.mode === "reduced" ? prices.deposit / 2 : prices.deposit,
      true,
    ),
    kit: part(prices.kit),
    warmup: s.extra ? part(prices.warmup) : 0,
  };
  const total = Object.values(amounts).reduce((sum, value) => sum + value, 0);
  const full = s.plan === "full";
  const now = full ? total : s.mode === "future" ? 0 : amounts.deposit;
  const schedule = [];
  const add = (date, label, cents) => {
    if (cents) schedule.push({ date, label, cents });
  };
  if (full) {
    for (const [key, label] of Object.entries({
      tuition: "Season tuition",
      deposit: "Deposit",
      kit: "Uniform kit",
      warmup: "Warm-up top",
    }))
      add("At enrollment", label, amounts[key]);
  } else {
    add(
      s.mode === "future" ? "Feb 1, 2027" : "At enrollment",
      "Deposit",
      amounts.deposit,
    );
    add("Feb 1, 2027", "Uniform kit", amounts.kit);
    add("Feb 1, 2027", "Warm-up top", amounts.warmup);
    const months = ["Feb", "Mar", "Apr", "May"];
    const dates = months.flatMap((month) =>
      (s.frequency === "twice" ? [1, 15] : [1]).map(
        (day) => month + " " + day + ", 2027",
      ),
    );
    const installment = Math.floor(amounts.tuition / dates.length);
    dates.forEach((date, i) =>
      add(
        date,
        "Tuition · " + (i + 1) + " of " + dates.length,
        i === dates.length - 1
          ? amounts.tuition - installment * i
          : installment,
      ),
    );
  }
  return { amounts, total, now, later: total - now, schedule, percentage };
}
function money(cents) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}
export {
  seasonDocuments,
  acknowledgments,
  seasonSteps,
  paymentRails,
  newEnrollment,
  quote,
  money,
};
