import { doctorBySlug, doctors, type DoctorSlug } from "../../data/doctors";
import { clinicBySlug, type ClinicSlug } from "../../data/locations";
import { serviceBySlug, type ServiceSlug } from "../../data/services";
import { findOpenings, slotId } from "../../lib/openings";
import { isEmail } from "../Fields";

export type Booking = {
  service: ServiceSlug;
  returning: boolean;
  clinic: ClinicSlug;
  /** null means the first available clinician */
  doctor: DoctorSlug | null;
  /** Slot id such as 2027-01-12T10:40 */
  time: string;
  name: string;
  email: string;
  phone: string;
  payment: string;
};
export type BookingErrors = Partial<Record<keyof Booking, string>>;
export type StepProps = { booking: Booking; set: (part: Partial<Booking>) => void; errors: BookingErrors };

export const emptyBooking: Booking = { service: "family-medicine", returning: false, clinic: "pearl-district", doctor: null, time: "", name: "", email: "", phone: "", payment: "" };

export const stepNames = ["Visit", "Clinic", "Time", "Details", "Review"] as const;

export const availableDoctors = (service: ServiceSlug, clinic: ClinicSlug) => doctors.filter((d) => d.accepting && d.services.includes(service) && d.days[clinic]);

export const openingsFor = (b: Booking, days = 8) => findOpenings({ clinic: clinicBySlug(b.clinic)!, service: b.service, doctor: b.doctor, days });
export const selectedSlot = (b: Booking) => openingsFor(b, 28).flatMap((day) => day.slots).find((slot) => slotId(slot) === b.time);

/** Keeps choices that still fit after a change and drops the ones that do not. */
export function reconcile(b: Booking): Booking {
  const doctor = b.doctor && availableDoctors(b.service, b.clinic).some((d) => d.slug === b.doctor) ? b.doctor : null;
  const next = { ...b, doctor };
  return b.time && !selectedSlot(next) ? { ...next, time: "" } : next;
}

/** Reads choices made elsewhere on the site, for example in the bar on the home page. */
export function fromQuery(search: string): Booking {
  const query = new URLSearchParams(search);
  const doctor = doctorBySlug(query.get("doctor") ?? undefined);
  const clinic = clinicBySlug(query.get("clinic") ?? undefined)?.slug ?? doctor?.clinic ?? emptyBooking.clinic;
  const service = serviceBySlug(query.get("visit") ?? undefined)?.slug ?? doctor?.services[0] ?? emptyBooking.service;
  return reconcile({ ...emptyBooking, service, clinic, doctor: doctor?.slug ?? null, time: query.get("time") ?? "", returning: service === "telehealth" });
}

export function visitFacts({ service, returning }: Booking) {
  if (service === "telehealth") return { minutes: 16, price: 60 };
  return returning ? { minutes: 20, price: 90 } : { minutes: 40, price: 140 };
}

export function validateStep(step: number, b: Booking): BookingErrors {
  const errors: BookingErrors = {};
  if (step === 0 && b.service === "telehealth" && !b.returning) errors.service = "Telehealth is for patients we have already met. Please choose an in-person visit for your first time.";
  if (step === 2 && !b.time) errors.time = "Please pick a time to continue.";
  if (step === 3) {
    if (b.name.trim().length < 2) errors.name = "Please enter the patient’s name.";
    if (!isEmail(b.email)) errors.email = "Please enter an email address, like name@example.com.";
    if (b.phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a phone number with area code.";
    if (!b.payment) errors.payment = "Please choose how you would like to pay.";
  }
  return errors;
}
