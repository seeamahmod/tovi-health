import { doctorBySlug } from "../../data/doctors";
import { clinicBySlug } from "../../data/locations";
import { serviceBySlug } from "../../data/services";
import { formatSlot } from "../../lib/openings";
import { selectedSlot, visitFacts, type Booking } from "./booking";

export function summaryRows(booking: Booking): [label: string, value: string][] {
  const slot = booking.time ? selectedSlot(booking) : undefined;
  const doctor = doctorBySlug(slot?.doctor ?? booking.doctor ?? undefined);
  const { minutes, price } = visitFacts(booking);
  return [
    ["Visit", serviceBySlug(booking.service)!.name],
    ["Clinic", booking.service === "telehealth" ? `Video, with the ${clinicBySlug(booking.clinic)!.area} team` : clinicBySlug(booking.clinic)!.area],
    ["With", doctor?.name ?? "First available"],
    ["Time", slot ? formatSlot(slot) : "Not chosen yet"],
    ["Length", `${minutes} minutes`],
    ["Self-pay price", `$${price}`],
  ];
}

export function SummaryList({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl>
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-6 border-t-2 border-green/12 py-3.5 first:border-0">
          <dt className="t-small shrink-0 text-muted">{label}</dt>
          <dd key={value} className="settle min-w-0 text-right font-medium wrap-anywhere">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
