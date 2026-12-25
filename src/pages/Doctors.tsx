import { useState } from "react";
import { DoctorCard } from "../components/DoctorCard";
import { EmptyState } from "../components/EmptyState";
import { FilterPills, SelectField } from "../components/Fields";
import { PageIntro } from "../components/PageIntro";
import { Heading, Section, TextLink } from "../components/ui";
import { doctors, languages } from "../data/doctors";
import { clinics, type ClinicSlug } from "../data/locations";
import { services, type ServiceSlug } from "../data/services";
import { stories } from "../data/stories";
import { BookingCta } from "../sections/BookingCta";

const noFilter = { clinic: "all" as ClinicSlug | "all", service: "" as ServiceSlug | "", language: "", accepting: "all" as "all" | "yes" };

export function DoctorsPage() {
  const [filter, setFilter] = useState(noFilter);
  const set = (part: Partial<typeof noFilter>) => setFilter({ ...filter, ...part });
  const found = doctors.filter(
    (d) =>
      (filter.clinic === "all" || d.days[filter.clinic]) &&
      (!filter.service || d.services.includes(filter.service)) &&
      (!filter.language || d.languages.includes(filter.language)) &&
      (filter.accepting === "all" || d.accepting),
  );

  return (
    <>
      <PageIntro current="Doctors" title="A small team," accent="on purpose" lead="Eight clinicians, two clinics, one shared set of notes. Small enough that whoever picks up the phone knows who you mean." />
      <Section tone="white" label="Care team">
        <div className="grid gap-10 lg:gap-14">
          <div className="grid gap-6 rounded-tile bg-cream p-5 md:p-7 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
            <SelectField name="service" label="I need help with" value={filter.service} onChange={(v) => set({ service: v as ServiceSlug | "" })} options={[["", "Any type of visit"], ...services.map((s): [string, string] => [s.slug, s.name])]} />
            <SelectField name="language" label="Language" value={filter.language} onChange={(language) => set({ language })} options={[["", "Any language"], ...languages.map((l): [string, string] => [l, l])]} />
            <FilterPills
              label="Availability"
              value={filter.accepting}
              onChange={(accepting) => set({ accepting })}
              options={[
                { value: "all", label: "Everyone" },
                { value: "yes", label: "Accepting new patients" },
              ]}
            />
            <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-3">
              <FilterPills label="Clinic" value={filter.clinic} onChange={(clinic) => set({ clinic })} options={[{ value: "all", label: "Both clinics" }, ...clinics.map((c) => ({ value: c.slug, label: c.area }))]} />
              <p role="status" className="t-small font-medium text-muted">
                {found.length === 1 ? "1 clinician matches" : `${found.length} clinicians match`}
              </p>
            </div>
          </div>
          {found.length ? (
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {found.map((doctor) => (
                <li key={doctor.slug} className="settle">
                  <DoctorCard doctor={doctor} level="h2" sizes="(width >= 1024px) 312px, (width >= 640px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Nobody fits all of that yet" text="Try a different clinic or language. We also offer phone interpreters for every visit, at no cost." action="Clear filters" onAction={() => setFilter(noFilter)} />
          )}
        </div>
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Heading title="How to choose," accent="if you are torn" />
          <div className="grid justify-items-start gap-8">
            <dl className="grid gap-8">
            <Tip title="You want one doctor for the whole family">Dr. Raman sees every age, from newborns to grandparents.</Tip>
            <Tip title="You live with a long-term condition">Dr. Ellery runs the chronic care clinic and likes complicated medication lists.</Tip>
            <Tip title="The patient is under 18">Dr. Cho is a pediatrician. Bring the favorite toy, it gets examined too.</Tip>
            <Tip title="A spot, a rash or a stubborn wart">Dr. Lin looks at skin most of the week and can treat small things on the day.</Tip>
            <Tip title="Worry or low mood is the reason">Ines Duarte has time set aside for exactly that. No referral needed.</Tip>
            </dl>
            <TextLink to="/book">Or take the first opening</TextLink>
          </div>
        </div>
      </Section>
      <BookingCta photo={stories[1]} eyebrow="Meet someone new" title={<>Found your doctor? <em>Pick a time</em></>} text="First visits last forty minutes, so there is room for the long version of the story." />
    </>
  );
}

function Tip({ title, children }: { title: string; children: string }) {
  return (
    <div className="grid gap-2 border-t-2 border-line pt-5">
      <dt className="t-h4">{title}</dt>
      <dd className="t-body">{children}</dd>
    </div>
  );
}
