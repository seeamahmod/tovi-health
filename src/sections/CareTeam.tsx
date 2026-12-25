import { DoctorRail } from "../components/DoctorRail";
import { Eyebrow } from "../components/ui";
import { doctors } from "../data/doctors";

export function CareTeam() {
  return (
    <section data-section="06" aria-labelledby="team-title" className="section-y overflow-hidden bg-white">
      <div className="wrap">
        <DoctorRail doctors={doctors}>
          <div className="grid gap-5 lg:max-w-[680px]">
            <Eyebrow index="04">Care team</Eyebrow>
            <h2 id="team-title" data-breathe className="t-h2">
              Meet the Portland doctors who’ll <em>know you by name</em>
            </h2>
          </div>
        </DoctorRail>
      </div>
    </section>
  );
}
