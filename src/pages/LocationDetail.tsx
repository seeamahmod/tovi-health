import { useParams } from "react-router-dom";
import { DoctorCard } from "../components/DoctorCard";
import { HoursTable } from "../components/HoursTable";
import { NextOpenings } from "../components/NextOpenings";
import { OpenStatus } from "../components/OpenStatus";
import { PageIntro } from "../components/PageIntro";
import { ButtonLink, CheckList, Heading, Photo, Section, TextLink } from "../components/ui";
import { doctors } from "../data/doctors";
import { clinicBySlug, clinics, tel } from "../data/locations";
import { ClinicFacts } from "../sections/Locations";
import { NotFound } from "./NotFound";

export function LocationDetail() {
  const clinic = clinicBySlug(useParams().slug);
  if (!clinic) return <NotFound />;
  const other = clinics.find((c) => c !== clinic)!;
  const team = doctors.filter((d) => d.days[clinic.slug]);

  return (
    <>
      <PageIntro
        current={clinic.area}
        trail={[{ label: "Locations", to: "/locations" }]}
        title="Tovi"
        accent={clinic.area}
        lead={clinic.intro}
        className="lg:pb-16"
        aside={
          <div className="grid gap-6 lg:w-[360px]">
            <OpenStatus clinic={clinic} />
            <ClinicFacts clinic={clinic} />
          </div>
        }
      >
        <div className="mt-2 flex flex-col gap-3 max-sm:w-full sm:flex-row">
          <ButtonLink to={`/book?clinic=${clinic.slug}`}>Book at this clinic</ButtonLink>
          <ButtonLink to={tel(clinic.phone)} tone="secondary">
            Call {clinic.phone}
          </ButtonLink>
        </div>
      </PageIntro>
      <div className="wrap">
        <Photo name={clinic.image} alt={clinic.alt} sizes="(width >= 1366px) 1320px, 100vw" parallax={0.85} priority className="h-[clamp(260px,48vw,620px)] rounded-tile md:rounded-panel" />
      </div>
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid content-start gap-8">
            <Heading title="Opening" accent="hours" text="Walk-ins are welcome before noon on any open day." />
            <div className="rounded-tile bg-white p-5 md:p-8">
              <HoursTable clinics={[clinic]} />
            </div>
          </div>
          <div className="grid content-start gap-8">
            <Heading title="Soonest" accent="openings" text="A sample of family medicine times at this clinic." />
            <div className="rounded-tile bg-white p-5 md:p-8">
              <NextOpenings service="family-medicine" clinic={clinic.slug} count={5} />
            </div>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div id="directions" className="grid gap-10 lg:gap-16">
          <Heading title="Getting" accent="here" text={clinic.address} />
          <ul data-stagger className="grid gap-6 md:grid-cols-3">
            {clinic.directions.map((way) => (
              <li key={way.mode} className="grid content-start gap-3 rounded-tile bg-cream p-6 md:p-8">
                <h3 className="t-h3">{way.mode}</h3>
                <p className="t-body">{way.text}</p>
              </li>
            ))}
          </ul>
          <div className="grid gap-8 border-t-2 border-line pt-10 lg:grid-cols-2 lg:gap-20">
            <div className="grid content-start gap-3">
              <h3 className="t-h3">Once you are inside</h3>
              <p className="t-body max-w-[520px]">{clinic.building}</p>
            </div>
            <CheckList items={clinic.amenities} className="sm:grid-cols-2" />
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Faces you will see" accent={`in ${clinic.area}`} />
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr">
            {team.map((doctor) => (
              <li key={doctor.slug}>
                <DoctorCard doctor={doctor} sizes="(width >= 1024px) 430px, (width >= 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
          <TextLink to={`/locations/${other.slug}`} className="w-fit">
            Closer to {other.area}? See that clinic
          </TextLink>
        </div>
      </Section>
    </>
  );
}
