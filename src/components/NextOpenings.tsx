import { Link } from "react-router-dom";
import { clinics, type ClinicSlug } from "../data/locations";
import type { DoctorSlug } from "../data/doctors";
import type { ServiceSlug } from "../data/services";
import { useClientValue } from "../lib/hooks";
import { findOpenings, formatDate, formatTime, slotId, type Slot } from "../lib/openings";

type Props = { service: ServiceSlug; clinic?: ClinicSlug; doctor?: DoctorSlug; count?: number };

/** The next few demo openings, read in the browser so they are never out of date. */
export function NextOpenings({ service, clinic, doctor, count = 4 }: Props) {
  const next = useClientValue(() =>
    clinics
      .filter((c) => !clinic || c.slug === clinic)
      .flatMap((c) => findOpenings({ clinic: c, service, doctor, days: 4 }).map((day) => ({ clinic: c, slot: day.slots[0] })))
      .sort((a, b) => slotId(a.slot).localeCompare(slotId(b.slot)))
      .slice(0, count),
  );
  const link = (slot: Slot, slug: ClinicSlug) => `/book?${new URLSearchParams({ visit: service, clinic: slug, time: slotId(slot), ...(doctor && { doctor }) })}`;

  if (!next) return <p className="t-body">Openings are shown for the coming days, in Portland time.</p>;
  if (!next.length) return <p className="t-body">No online openings in the next weeks. Please call the front desk.</p>;
  return (
    <ul className="settle grid gap-2">
      {next.map(({ clinic: c, slot }) => (
        <li key={slotId(slot) + c.slug}>
          <Link to={link(slot, c.slug)} className="flex min-h-13 items-center justify-between gap-4 rounded-xl bg-cream px-4 py-2.5 transition-colors duration-500 ease-breath hover:bg-mint">
            <span>
              <span className="block font-medium">{formatDate(slot.date)}</span>
              <span className="t-small block text-muted">{c.area}</span>
            </span>
            <span className="font-semibold text-green">{formatTime(slot.minutes)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
