import { planMarks } from "../data/insurance";
import { cx } from "../components/ui";

export function Plans() {
  return (
    <section data-section="02" aria-label="Insurance plans" className="bg-sand py-8 lg:py-10">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
        <p className="t-small max-w-[260px] shrink-0 font-medium text-muted md:w-[220px]">In-network with 20+ Oregon & Washington health plans</p>
        <span aria-hidden className="hidden h-10 w-0.5 shrink-0 bg-line md:block" />
        <div className="drift-frame min-w-0 flex-1 overflow-hidden">
          <div className="drift flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex gap-12 pr-12 text-plan lg:gap-16 lg:pr-16">
                {[...planMarks, ...planMarks].map((mark, i) => (
                  <li key={i} aria-hidden={i >= planMarks.length || undefined} className={cx("leading-8 whitespace-nowrap", mark.className)}>
                    {mark.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
