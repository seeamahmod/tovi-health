import { doctors, type DoctorSlug } from "../data/doctors";
import type { Clinic, ClinicSlug } from "../data/locations";
import type { ServiceSlug } from "../data/services";

/** All dates are Portland calendar days ("2027-01-12") plus minutes after midnight, so a visitor's own time zone never shifts them. */
export type Slot = { date: string; minutes: number; doctor: DoctorSlug };
export type DayOpenings = { date: string; slots: Slot[] };

const DAY = 86_400_000;
const utc = (date: string) => new Date(`${date}T00:00:00Z`);
export const weekday = (date: string) => utc(date).getUTCDay();
const addDays = (date: string, days: number) => new Date(utc(date).getTime() + days * DAY).toISOString().slice(0, 10);

export function portlandNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

/** New Year’s Day, July 4, Thanksgiving and Christmas Day */
export function isHoliday(date: string) {
  const [, month, day] = date.split("-").map(Number);
  if ((month === 1 && day === 1) || (month === 7 && day === 4) || (month === 12 && day === 25)) return true;
  return month === 11 && weekday(date) === 4 && day >= 22 && day <= 28;
}

export const hoursOn = (clinic: Clinic, date: string) => (isHoliday(date) ? null : clinic.hours[weekday(date)]);

export function openStatus(clinic: Clinic): { open: boolean; label: string } {
  const now = portlandNow();
  const today = hoursOn(clinic, now.date);
  if (today && now.minutes >= today[0] && now.minutes < today[1]) return { open: true, label: "Open now" };
  if (today && now.minutes < today[0]) return { open: false, label: `Opens ${formatTime(today[0])}` };
  for (let i = 1; i < 8; i++) {
    const date = addDays(now.date, i);
    const next = hoursOn(clinic, date);
    if (next) return { open: false, label: `Opens ${i === 1 ? "tomorrow" : formatDate(date, "weekday")} ${formatTime(next[0])}` };
  }
  return { open: false, label: "Closed" };
}

/** Stable pseudo-random number, so the demo calendar stays the same on every visit that day. */
const seeded = (text: string) => {
  let hash = 7;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash % 100;
};

type Query = { clinic: Clinic; service: ServiceSlug; doctor?: DoctorSlug | null; days?: number };

/** Demo openings built from real clinic hours and each clinician’s working days. Nothing here is a live calendar. */
export function findOpenings({ clinic, service, doctor, days = 10 }: Query): DayOpenings[] {
  const now = portlandNow();
  const result: DayOpenings[] = [];
  for (let i = 0; result.length < days && i < 28; i++) {
    const date = addDays(now.date, i);
    const hours = hoursOn(clinic, date);
    if (!hours) continue;
    const onDuty = doctors.filter(
      (d) => d.accepting && d.services.includes(service) && d.days[clinic.slug as ClinicSlug]?.includes(weekday(date)) && (!doctor || d.slug === doctor),
    );
    const slots: Slot[] = [];
    for (let minutes = hours[0]; minutes <= hours[1] - 40; minutes += 20) {
      if (i === 0 && minutes < now.minutes + 60) continue;
      const free = onDuty.find((d) => seeded(`${date}${minutes}${d.slug}${service}`) < 14);
      if (free) slots.push({ date, minutes, doctor: free.slug });
    }
    if (slots.length) result.push({ date, slots });
  }
  return result;
}

export const slotId = (slot: Slot) => `${slot.date}T${String(Math.floor(slot.minutes / 60)).padStart(2, "0")}:${String(slot.minutes % 60).padStart(2, "0")}`;

export function formatTime(minutes: number) {
  const hour = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, "0")}` : ""}${hour < 12 ? "am" : "pm"}`;
}

const dateStyles = {
  weekday: { weekday: "short" },
  short: { weekday: "short", month: "short", day: "numeric" },
  long: { weekday: "long", month: "long", day: "numeric" },
} as const;

export const formatDate = (date: string, style: keyof typeof dateStyles = "short") =>
  new Intl.DateTimeFormat("en-US", { ...dateStyles[style], timeZone: "UTC" }).format(utc(date));

/** "Wed, Dec 9 · 10:40 am", as written in the design */
export function formatSlot(slot: Slot) {
  const hour = Math.floor(slot.minutes / 60);
  return `${formatDate(slot.date)} · ${hour % 12 || 12}:${String(slot.minutes % 60).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
}

export const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
