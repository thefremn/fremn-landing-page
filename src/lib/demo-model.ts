/* Pure, unit-testable calculations for the FREMN personalized demo.
   Everything derives from a single Controls model so no number is duplicated. */

export type Controls = {
  appointmentValue: number; // per appointment
  currency: string; // "₹" | "$" | "£"
  openingHour: number; // 0-23
  closingHour: number; // 0-23
  callsPerDay: number; // slider
  missedCallRate: number; // percent 0-100
  includeAfterHours: boolean;
  showStaffTimeSaved: boolean;
  minutesPerCall: number; // editable staff minutes per call
  reminderTiming: "24h" | "2h" | "both" | "off";
};

export type TimelineEntry = {
  hour: number; // 0-23 simulated hour
  missed: boolean;
  replySeconds: number;
  booked: boolean;
  patient: string;
};

export type KPIs = {
  noShowRateBefore: number; // percent
  noShowRateAfter: number; // percent
  appointmentsRecovered: number; // this month
  revenueRecovered: number; // ₹
};

export type WeeklyRate = { week: string; before: number; after: number };

export type HighRiskPatient = {
  name: string;
  appointment: string;
  reason: string;
  risk: "high" | "medium";
};

/* ---------- deterministic seeding ---------- */

function seedFromString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296; // [0,1)
}

class SeededRandom {
  private state: number;
  constructor(seed: number) {
    this.state = seed;
  }
  next(): number {
    // xorshift32
    let x = this.state;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.state = x >>> 0;
    return (this.state >>> 0) / 4294967296;
  }
  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }
  int(min: number, max: number): number {
    return Math.floor(this.range(min, max + 1));
  }
  pick<T>(arr: T[]): T {
    return arr[this.int(0, arr.length - 1)];
  }
}

/* ---------- patient name pool (illustrative only) ---------- */

const FIRST_NAMES = [
  "Aarav", "Diya", "Kabir", "Ishaan", "Anaya", "Vihaan", "Saanvi", "Aditya",
  "Myra", "Arjun", "Kiara", "Reyansh", "Aadhya", "Krish", "Avni",
];
const LAST_NAMES = [
  "Sharma", "Verma", "Gupta", "Iyer", "Reddy", "Patel", "Khan", "Singh",
  "Das", "Joshi", "Nair", "Rao", "Malik", "Pillai", "Chowdhury",
];

function patientName(rng: SeededRandom): string {
  return `${rng.pick(FIRST_NAMES)} ${rng.pick(LAST_NAMES)}`;
}

/* ---------- timeline ---------- */

export function computeTimeline(
  clinicName: string,
  controls: Controls,
  count = 14,
): TimelineEntry[] {
  const rng = new SeededRandom(seedFromString(clinicName));
  const entries: TimelineEntry[] = [];
  const startHour = Math.max(6, Math.min(22, controls.openingHour));
  const endHour = Math.max(startHour + 2, Math.min(23, controls.closingHour));

  let hourCursor = startHour;
  for (let i = 0; i < count; i++) {
    // spread entries across opening hours
    hourCursor = startHour + rng.int(0, Math.max(0, endHour - startHour - 1));
    const afterHours = hourCursor < startHour || hourCursor >= endHour;
    const considerAfterHours = controls.includeAfterHours || !afterHours;
    if (!considerAfterHours) {
      // skip after-hours when toggle is off; still advance cursor
      continue;
    }

    const missed = rng.next() < controls.missedCallRate / 100;
    const replySeconds = missed
      ? Math.round(rng.range(20, 55)) // under 60s
      : 0;
    const booked = missed ? rng.next() < 0.62 : false;
    entries.push({
      hour: hourCursor,
      missed,
      replySeconds,
      booked,
      patient: patientName(rng),
    });
  }

  // keep deterministic order by hour
  entries.sort((a, b) => a.hour - b.hour);
  return entries;
}

/* ---------- KPIs ---------- */

const BASE_NO_SHOW_BEFORE = 22; // percent before FREMN
const RECOVERED_PER_MONTH_PER_100_CALLS = 18;

export function computeKPIs(
  clinicName: string,
  controls: Controls,
): KPIs {
  const rng = new SeededRandom(seedFromString(clinicName + "kpi"));
  const missedCallsPerMonth =
    controls.callsPerDay * (controls.missedCallRate / 100) * 30;

  // No-show after depends on reminder timing effectiveness
  let reduction = 0;
  if (controls.reminderTiming === "off") reduction = 5;
  else if (controls.reminderTiming === "24h") reduction = 22;
  else if (controls.reminderTiming === "2h") reduction = 18;
  else if (controls.reminderTiming === "both") reduction = 35;

  const noShowRateAfter = Math.max(
    4,
    BASE_NO_SHOW_BEFORE - reduction + rng.int(-3, 3),
  );
  const noShowRateBefore = BASE_NO_SHOW_BEFORE + rng.int(-2, 2);

  const appointmentsRecovered = Math.round(
    (missedCallsPerMonth / 100) * RECOVERED_PER_MONTH_PER_100_CALLS *
      (reduction / 35),
  );
  const revenueRecovered = appointmentsRecovered * controls.appointmentValue;

  return {
    noShowRateBefore: Math.round(noShowRateBefore * 10) / 10,
    noShowRateAfter: Math.round(noShowRateAfter * 10) / 10,
    appointmentsRecovered: Math.max(0, appointmentsRecovered),
    revenueRecovered: Math.round(revenueRecovered),
  };
}

/* ---------- weekly rates (12 weeks) ---------- */

export function computeWeeklyRates(
  clinicName: string,
  controls: Controls,
): WeeklyRate[] {
  const rng = new SeededRandom(seedFromString(clinicName + "weekly"));
  let before = BASE_NO_SHOW_BEFORE + rng.int(-2, 2);
  let after =
    BASE_NO_SHOW_BEFORE -
    (controls.reminderTiming === "both"
      ? 35
      : controls.reminderTiming === "24h"
        ? 22
        : controls.reminderTiming === "2h"
          ? 18
          : 5) +
    rng.int(-2, 2);
  after = Math.max(4, after);

  const rates: WeeklyRate[] = [];
  for (let i = 0; i < 12; i++) {
    const week = `W${12 - i}`;
    rates.unshift({
      week,
      before: Math.round((before + rng.int(-2, 2)) * 10) / 10,
      after: Math.round((after + rng.int(-2, 2)) * 10) / 10,
    });
    before += rng.range(-0.8, 0.8);
    after += rng.range(-0.6, 0.6);
  }
  return rates;
}

/* ---------- staff time saved ---------- */

export function computeStaffTimeSaved(
  controls: Controls,
  missedCallsPerDay?: number,
): { callsHandledPerWeek: number; hoursSavedPerWeek: number } {
  const missedPerDay =
    missedCallsPerDay ?? controls.callsPerDay * (controls.missedCallRate / 100);
  const callsHandledPerWeek = missedPerDay * 7;
  const hoursSavedPerWeek =
    (callsHandledPerWeek * controls.minutesPerCall) / 60;
  return {
    callsHandledPerWeek: Math.round(callsHandledPerWeek),
    hoursSavedPerWeek: Math.round(hoursSavedPerWeek * 10) / 10,
  };
}

/* ---------- high-risk patients ---------- */

export function computeHighRiskPatients(
  clinicName: string,
  count = 4,
): HighRiskPatient[] {
  const rng = new SeededRandom(seedFromString(clinicName + "risk"));
  const reasons = [
    "Booked 18 days out",
    "Booked 22 days out",
    "Previous no-show",
    "Booked 16 days out + previous no-show",
    "Booked 20 days out",
  ];
  const patients: HighRiskPatient[] = [];
  for (let i = 0; i < count; i++) {
    patients.push({
      name: patientName(rng),
      appointment: `Mon, ${9 + i}:00 AM`,
      reason: rng.pick(reasons),
      risk: i % 3 === 0 ? "high" : "medium",
    });
  }
  return patients;
}

/* ---------- reminder simulation ---------- */

export type ReminderOutcome = "confirmed" | "rescheduled" | "ghosted";

export function simulateReminder(
  clinicName: string,
  reminderTiming: Controls["reminderTiming"],
): { outcome: ReminderOutcome; message: string; waitlistFilled: boolean } {
  const rng = new SeededRandom(seedFromString(clinicName + "reminder"));
  const roll = rng.next();
  const effective =
    reminderTiming === "off" ? 0.3 : reminderTiming === "both" ? 0.85 : 0.6;

  let outcome: ReminderOutcome;
  let message: string;
  if (roll < effective * 0.6) {
    outcome = "confirmed";
    message = "Confirmed! See you at your appointment.";
  } else if (roll < effective * 0.85) {
    outcome = "rescheduled";
    message = "Rescheduled to Thursday 11:00 AM.";
  } else {
    outcome = "ghosted";
    message = "No response. Slot released to waitlist.";
  }

  const waitlistFilled = outcome === "ghosted" && rng.next() < 0.7;
  return { outcome, message, waitlistFilled };
}
