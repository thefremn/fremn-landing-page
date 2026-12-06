/* Deterministic fake data for the FREMN demo dashboard.
   Everything is seeded from clinic + doctor so the same link always shows
   the same numbers. No Math.random() or Date.now() is used for data. */

export type CallStatus = "Whatsapp sent" | "need callback" | "booked";

export type CallEntry = {
  time: string; // "10:15 AM"
  caller: string; // "Aarav S."
  status: CallStatus;
};

export type AppointmentStatus =
  | "Confirmed"
  | "Reminder sent"
  | "Awaiting reply"
  | "Refilled from waitlist";

export type AppointmentEntry = {
  time: string; // "9:30 AM"
  name: string; // "Aarav S."
  status: AppointmentStatus;
};

export type DayTotals = {
  day: string; // "Mon"
  missedAnswered: number;
  routedToStaff: number;
};

export type ReminderStats = {
  sent: number;
  confirmed: number;
  noResponse: number;
};

export type DemoSnapshot = {
  missedCallsAnsweredToday: number;
  avgReplyTimeSec: number;
  appointmentsBookedThisWeek: number;
  remindersSentThisWeek: number;
  patientsConfirmed: number;
  cancelledSlotsRefilled: number;
  callLog: CallEntry[];
  appointments: AppointmentEntry[];
  weeklyTotals: DayTotals[];
  reminderStats: ReminderStats;
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIMES = [
  "9:15 AM",
  "10:05 AM",
  "11:30 AM",
  "12:20 PM",
  "2:05 PM",
  "3:10 PM",
  "4:15 PM",
  "5:05 PM",
];
const FIRST_NAMES = [
  "Aarav", "Diya", "Kabir", "Ishaan", "Anaya", "Vihaan", "Saanvi", "Aditya",
  "Myra", "Arjun", "Kiara", "Reyansh", "Aadhya", "Krish", "Avni",
];
const LAST_NAMES = [
  "Sharma", "Verma", "Gupta", "Iyer", "Reddy", "Patel", "Khan", "Singh",
  "Das", "Joshi", "Nair", "Rao", "Malik", "Pillai", "Chowdhury",
];

/* ---------- seeded PRNG (mulberry32) ---------- */

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

class Mulberry32 {
  private state: number;
  constructor(seed: number) {
    this.state = seed >>> 0;
  }
  next(): number {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(min: number, max: number): number {
    return min + Math.floor(this.next() * (max - min + 1));
  }
  pick<T>(arr: T[]): T {
    return arr[this.int(0, arr.length - 1)];
  }
  bool(p: number): boolean {
    return this.next() < p;
  }
}

function callerName(rng: Mulberry32): string {
  const first = rng.pick(FIRST_NAMES);
  const last = rng.pick(LAST_NAMES);
  return `${first} ${last.charAt(0)}.`;
}

function initials(rng: Mulberry32): string {
  const first = rng.pick(FIRST_NAMES);
  const last = rng.pick(LAST_NAMES);
  return `${first.charAt(0)}${last.charAt(0)}.`;
}

/* ---------- single snapshot generator ---------- */

export function generateDemoSnapshot({
  clinic,
  doctor,
  city,
  phone,
  reminderTiming,
}: {
  clinic: string;
  doctor: string;
  city?: string;
  phone?: string;
  reminderTiming: "24h" | "2h" | "both";
}): DemoSnapshot {
  const seed = hashString(`${clinic}|${doctor}`);
  const rng = new Mulberry32(seed);

  const callCount = rng.int(8, 12);
  const callLog: CallEntry[] = [];
  for (let i = 0; i < callCount; i++) {
    const time = rng.pick(TIMES);
    const caller = callerName(rng);
    const roll = rng.next();
    let status: CallStatus;
    if (roll < 0.80) {
      status = "booked";
    } else if (roll < 0.95) {
      status = "Whatsapp sent";
    } else {
      status = "need callback";
    }
    callLog.push({ time, caller, status });
  }

  const missedCallsAnsweredToday = callLog.length;
  const avgReplyTimeSec = rng.int(28, 55);

  const appointmentCount = rng.int(5, 7);
  const appointments: AppointmentEntry[] = [];
  const statuses: AppointmentStatus[] = [
    "Confirmed",
    "Reminder sent",
    "Awaiting reply",
    "Refilled from waitlist",
  ];
  for (let i = 0; i < appointmentCount; i++) {
    appointments.push({
      time: rng.pick(TIMES),
      name: callerName(rng),
      status: rng.pick(statuses),
    });
  }
  // guarantee one awaiting-reply row so the reminder feature is visible
  if (!appointments.some((a) => a.status === "Awaiting reply")) {
    appointments[0].status = "Awaiting reply";
  }

  const appointmentsBookedThisWeek = rng.int(20, 35);
  const remindersSentThisWeek = rng.int(85, 110);
  const confirmationRate =
    reminderTiming === "both"
      ? 0.88
      : reminderTiming === "24h"
        ? 0.80
        : 0.68;
  const patientsConfirmed = Math.round(remindersSentThisWeek * confirmationRate);
  const cancelledSlotsRefilled = rng.int(2, 6);

  const weeklyTotals: DayTotals[] = DAYS.map((day) => ({
    day,
    missedAnswered: rng.int(10, 22),
    routedToStaff: rng.int(1, 5),
  }));

  const noResponse = remindersSentThisWeek - patientsConfirmed;

  return {
    missedCallsAnsweredToday,
    avgReplyTimeSec,
    appointmentsBookedThisWeek,
    remindersSentThisWeek,
    patientsConfirmed,
    cancelledSlotsRefilled,
    callLog,
    appointments,
    weeklyTotals,
    reminderStats: {
      sent: remindersSentThisWeek,
      confirmed: patientsConfirmed,
      noResponse,
    },
  };
}
