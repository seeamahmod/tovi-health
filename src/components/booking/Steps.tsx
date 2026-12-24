import type { ReactNode } from "react";
import { doctorBySlug } from "../../data/doctors";
import { plans } from "../../data/insurance";
import { clinics } from "../../data/locations";
import { services } from "../../data/services";
import { formatDate, formatTime, slotId } from "../../lib/openings";
import { SelectField, TextField } from "../Fields";
import { cx } from "../ui";
import { availableDoctors, openingsFor, type StepProps } from "./booking";

function Choice({ name, checked, onChange, title, text, className }: { name: string; checked: boolean; onChange: () => void; title: string; text?: string; className?: string }) {
  return (
    <label
      className={cx(
        "flex min-h-13 cursor-pointer items-center gap-4 rounded-tile border-2 p-4 transition-colors duration-500 ease-breath has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-green md:p-5",
        checked ? "border-green bg-mint" : "border-line bg-white hover:border-faint",
        className,
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span aria-hidden className={cx("grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors duration-500", checked ? "border-green" : "border-faint")}>
        <span className={cx("size-2.5 rounded-full bg-green transition-transform duration-500 ease-breath", !checked && "scale-0")} />
      </span>
      <span>
        <span className="block font-medium">{title}</span>
        {text && <span className="t-small block text-muted">{text}</span>}
      </span>
    </label>
  );
}

function Group({ legend, error, className, children }: { legend: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="t-label pb-4 text-faint">{legend}</legend>
      <div className={cx("grid gap-3", className)}>{children}</div>
      {error && (
        <p role="alert" className="pt-4 font-medium text-clay">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function VisitStep({ booking, set, errors }: StepProps) {
  return (
    <>
      <Group legend="Have you been to Tovi before?" className="sm:grid-cols-2">
        <Choice name="returning" checked={!booking.returning} onChange={() => set({ returning: false })} title="No, this is my first visit" text="40 minutes" />
        <Choice name="returning" checked={booking.returning} onChange={() => set({ returning: true })} title="Yes, I am a patient" text="20 minutes" />
      </Group>
      <Group legend="What kind of visit?" className="sm:grid-cols-2" error={errors.service}>
        {services.map((s) => (
          <Choice key={s.slug} name="service" checked={booking.service === s.slug} onChange={() => set({ service: s.slug })} title={s.name} text={s.tags.slice(0, 2).join(", ")} />
        ))}
      </Group>
    </>
  );
}

export function ClinicStep({ booking, set }: StepProps) {
  return (
    <>
      <Group legend="Which clinic?" className="sm:grid-cols-2">
        {clinics.map((c) => (
          <Choice key={c.slug} name="clinic" checked={booking.clinic === c.slug} onChange={() => set({ clinic: c.slug })} title={c.area} text={c.hoursText} />
        ))}
      </Group>
      <Group legend="Who would you like to see?" className="sm:grid-cols-2">
        <Choice name="doctor" checked={!booking.doctor} onChange={() => set({ doctor: null })} title="First available" text="Shows the earliest times" />
        {availableDoctors(booking.service, booking.clinic).map((d) => (
          <Choice key={d.slug} name="doctor" checked={booking.doctor === d.slug} onChange={() => set({ doctor: d.slug })} title={d.name} text={`${d.specialty}, speaks ${d.languages.join(" & ")}`} />
        ))}
      </Group>
    </>
  );
}

export function TimeStep({ booking, set, errors }: StepProps) {
  const days = openingsFor(booking);
  if (!days.length) return <p className="t-lead">There are no online times for this combination. Go back one step and try “First available” or the other clinic.</p>;
  return (
    <div className="grid gap-8">
      {errors.time && (
        <p role="alert" className="font-medium text-clay">
          {errors.time}
        </p>
      )}
      {days.map((day) => (
        <fieldset key={day.date} className="grid gap-3 border-t-2 border-line pt-5 md:grid-cols-[200px_1fr]">
          <legend className="sr-only">{formatDate(day.date, "long")}</legend>
          <p aria-hidden className="font-medium md:pt-2.5">
            {formatDate(day.date, "long")}
          </p>
          <div className="flex flex-wrap gap-2">
            {day.slots.map((slot) => {
              const id = slotId(slot);
              return (
                <label key={id} className={cx("grid min-h-11 min-w-23 cursor-pointer place-items-center rounded-full px-4 font-medium transition-colors duration-500 ease-breath has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-green", booking.time === id ? "bg-green text-white" : "bg-sand hover:bg-mint")}>
                  <input type="radio" name="time" checked={booking.time === id} onChange={() => set({ time: id })} aria-label={`${formatTime(slot.minutes)} with ${doctorBySlug(slot.doctor)!.short}`} className="sr-only" />
                  <span aria-hidden>{formatTime(slot.minutes)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

const paymentOptions: [string, string][] = [["", "Choose one"], ["I pay myself", "I pay myself"], ...plans.map((p): [string, string] => [p.name, p.name]), ["Another plan", "Another plan, please check"]];

export function DetailsStep({ booking, set, errors }: StepProps) {
  const field = (name: "name" | "email" | "phone" | "payment") => ({ name, value: booking[name], error: errors[name], onChange: (value: string) => set({ [name]: value }) });
  return (
    <div className="grid gap-6">
      <TextField label="Patient’s name" autoComplete="name" {...field("name")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
        <TextField label="Mobile phone" type="tel" autoComplete="tel" {...field("phone")} />
      </div>
      <SelectField label="Insurance or self-pay" hint="Only the plan name. We never ask for card or member numbers online." options={paymentOptions} {...field("payment")} />
      <p className="t-small rounded-tile bg-cream p-5 text-muted">We do not ask about your health here on purpose. That conversation belongs in the room, with your doctor.</p>
    </div>
  );
}
