import { HoursTable } from "../components/HoursTable";
import { PageIntro } from "../components/PageIntro";
import { Heading, Section, TextLink } from "../components/ui";
import { doctors } from "../data/doctors";
import { clinics } from "../data/locations";
import { BookingCta } from "../sections/BookingCta";
import { ClinicCard } from "../sections/Locations";

export function LocationsPage() {
  return (
    <>
      <PageIntro current="Locations" title="One river," accent="a clinic on each side" lead="Your notes are the same in both places, so use whichever is closer today. Pearl District is open every day, Sellwood from Monday to Saturday." />
      <Section tone="white" label="Our clinics" className="pt-14! lg:pt-20!">
        <ul className="grid gap-6 md:grid-cols-2">
          {clinics.map((clinic) => (
            <li key={clinic.slug} className="grid gap-5">
              <ClinicCard clinic={clinic} level="h2" />
              <TextLink to={`/locations/${clinic.slug}`} className="w-fit">
                Look inside {clinic.area}
              </TextLink>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[400px_1fr] lg:gap-14 desk:grid-cols-[440px_1fr] desk:gap-20">
          <Heading title="Hours," accent="side by side" text="Both clinics close on New Year’s Day, July 4, Thanksgiving and Christmas Day." />
          <div className="rounded-tile bg-white p-5 md:p-9">
            <HoursTable clinics={clinics} />
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Who works" accent="where" />
          <ul className="grid gap-6 md:grid-cols-2">
            {clinics.map((clinic) => (
              <li key={clinic.slug} className="grid content-start gap-6 border-t-2 border-line pt-6">
                <h3 className="t-h3">{clinic.area}</h3>
                <ul className="flex flex-wrap gap-x-8 gap-y-3">
                  {doctors
                    .filter((d) => d.days[clinic.slug])
                    .map((d) => (
                      <li key={d.slug}>
                        <TextLink to={`/doctors/${d.slug}`}>{d.short}</TextLink>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <BookingCta photo={clinics[0]} eyebrow="Either side of the river" title={<>See the next times <em>at both clinics</em></>} text="Choose a clinic while booking, or let the earliest opening decide for you." />
    </>
  );
}
