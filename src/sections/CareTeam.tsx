import { useEffect, useRef, useState } from "react";
import { DoctorCard } from "../components/DoctorCard";
import { ArrowLeftOutline18, ArrowRightOutline18 } from "../components/icons";
import { Eyebrow, RoundButton, TextLink } from "../components/ui";
import { doctors } from "../data/doctors";

export function CareTeam() {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current!;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, []);

  const move = (direction: 1 | -1) => {
    const el = rail.current!;
    el.scrollBy({ left: direction * (el.firstElementChild as HTMLElement).offsetWidth, behavior: "smooth" });
  };

  return (
    <section data-section="06" aria-labelledby="team-title" className="section-y overflow-hidden bg-white">
      <div className="wrap grid gap-10 lg:gap-16">
        <div className="flex items-end justify-between gap-6">
          <div className="grid gap-5 lg:max-w-[680px]">
            <Eyebrow index="04">Care team</Eyebrow>
            <h2 id="team-title" data-breathe className="t-h2">
              Meet the Portland doctors who’ll <em>know you by name</em>
            </h2>
          </div>
          <div className="hidden shrink-0 gap-3 md:flex">
            <RoundButton icon={ArrowLeftOutline18} label="Previous doctors" tone={edge.end ? "green" : "sand"} disabled={edge.start} onClick={() => move(-1)} />
            <RoundButton icon={ArrowRightOutline18} label="More of the care team" tone={edge.end ? "sand" : "green"} disabled={edge.end} onClick={() => move(1)} />
          </div>
        </div>
        <ul ref={rail} data-stagger className="rail -mx-5 gap-4 px-5 [scroll-padding-inline:20px] md:-mx-8 md:gap-6 md:px-8 md:[scroll-padding-inline:32px] lg:-mx-10 lg:px-10 lg:[scroll-padding-inline:40px] desk:mx-0 desk:px-0 desk:[scroll-padding-inline:0]">
          {doctors.map((doctor) => (
            <li key={doctor.slug} className="w-[74vw] max-w-[312px] md:w-[282px] desk:w-[312px]">
              <DoctorCard doctor={doctor} sizes="312px" />
            </li>
          ))}
          <li className="w-[74vw] max-w-[312px] md:w-[282px] desk:w-[312px]">
            <div className="flex h-full min-h-90 flex-col justify-between gap-8 rounded-tile bg-cream p-7">
              <p className="t-h3">Not sure who to see? Start with what you need, and we match you.</p>
              <div className="grid justify-items-start gap-3">
                <TextLink to="/doctors">Compare the care team</TextLink>
                <TextLink to="/book">First available</TextLink>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
