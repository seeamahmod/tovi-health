import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Doctor } from "../data/doctors";
import { DoctorCard } from "./DoctorCard";
import { ArrowLeftOutline18, ArrowRightOutline18 } from "./icons";
import { cx, RoundButton, TextLink } from "./ui";

const cardWidth = "w-[74vw] max-w-[312px] md:w-[282px] desk:w-[312px]";

/** Swipeable row of clinicians. The heading is passed as children and shares its row with the arrows. On a cream section the closing card turns white. */
export function DoctorRail({ doctors, onCream = false, children }: { doctors: Doctor[]; onCream?: boolean; children: ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current!;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  /** Moves by as many whole cards as fit in view. */
  const move = (direction: 1 | -1) => {
    const el = rail.current!;
    const [first, second] = Array.from(el.children) as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    el.scrollBy({ left: direction * step * Math.max(1, Math.floor((el.clientWidth + step - first.offsetWidth) / step)), behavior: "smooth" });
  };

  const buttons = (className: string) => (
    <div className={cx("shrink-0 gap-3", className)}>
      <RoundButton icon={ArrowLeftOutline18} label="Previous doctors" tone={edge.end ? "green" : "sand"} disabled={edge.start} onClick={() => move(-1)} />
      <RoundButton icon={ArrowRightOutline18} label="More of the care team" tone={edge.end ? "sand" : "green"} disabled={edge.end} onClick={() => move(1)} />
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:gap-16">
      <div className="flex items-end justify-between gap-6">
        {children}
        {buttons("hidden md:flex")}
      </div>
      <ul ref={rail} data-stagger className="rail -mx-5 gap-4 px-5 [scroll-padding-inline:20px] md:-mx-8 md:gap-6 md:px-8 md:[scroll-padding-inline:32px] lg:-mx-10 lg:px-10 lg:[scroll-padding-inline:40px] desk:mx-0 desk:px-0 desk:[scroll-padding-inline:0]">
        {doctors.map((doctor) => (
          <li key={doctor.slug} className={cardWidth}>
            <DoctorCard doctor={doctor} sizes="312px" />
          </li>
        ))}
        <li className={cardWidth}>
          <div className={cx("flex h-full min-h-90 flex-col justify-between gap-8 rounded-tile p-7", onCream ? "bg-white" : "bg-cream")}>
            <p className="t-h3">Not sure who to see? Start with what you need, and we match you.</p>
            <div className="grid justify-items-start gap-3">
              <TextLink to="/doctors">Compare the care team</TextLink>
              <TextLink to="/book">First available</TextLink>
            </div>
          </div>
        </li>
      </ul>
      {buttons("flex md:hidden")}
    </div>
  );
}
