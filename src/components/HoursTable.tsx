import type { Clinic, WeekHours } from "../data/locations";
import { useClientValue } from "../lib/hooks";
import { formatTime, portlandNow, weekday, weekdayNames } from "../lib/openings";
import { cx } from "./ui";

const mondayFirst = [1, 2, 3, 4, 5, 6, 0];
const hoursLabel = (hours: WeekHours[number]) => (hours ? `${formatTime(hours[0])} to ${formatTime(hours[1])}` : "Closed");

/** Opening hours for one clinic, or side by side. Today is marked once the page runs in the browser. */
export function HoursTable({ clinics }: { clinics: Clinic[] }) {
  const today = useClientValue(() => weekday(portlandNow().date));
  return (
    <table className="w-full text-left">
      <caption className="sr-only">Opening hours by day</caption>
      <thead className={clinics.length === 1 ? "sr-only" : "t-label text-faint"}>
        <tr>
          <th scope="col" className="pb-4 font-medium">
            Day
          </th>
          {clinics.map((clinic) => (
            <th key={clinic.slug} scope="col" className="pb-4 pl-4 font-medium">
              {clinic.area}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {mondayFirst.map((day) => (
          <tr key={day} className={cx("border-t-2 border-line", day === today && "font-semibold text-green")}>
            <th scope="row" className="py-3.5 pr-2 font-[inherit]">
              {weekdayNames[day]}
              {day === today && <span className="t-small ml-2 font-medium max-sm:hidden">Today</span>}
            </th>
            {clinics.map((clinic) => (
              <td key={clinic.slug} className={cx("py-3.5 pl-4", clinics.length === 1 && "text-right", !clinic.hours[day] && "text-faint")}>
                {hoursLabel(clinic.hours[day])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
