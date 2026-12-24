import { ClockOutline18, PinOutline18, PhoneOutline18 } from "../components/icons";
import { OpenStatus } from "../components/OpenStatus";
import { Divider, Eyebrow, Photo, TextLink, type Icon } from "../components/ui";
import { clinics, tel, type Clinic } from "../data/locations";

export function Locations() {
  return (
    <section data-section="09" aria-labelledby="locations-title" className="section-y bg-white">
      <div className="wrap grid gap-10 lg:gap-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid gap-5 lg:max-w-[680px]">
            <Eyebrow index="07">Locations</Eyebrow>
            <h2 id="locations-title" data-breathe className="t-h2">
              Two clinics in Pearl District & Sellwood, <em>one open every day</em>
            </h2>
          </div>
          <p data-reveal className="t-body max-w-[560px] lg:w-[360px] lg:shrink-0">
            Walk-ins welcome before noon. Free bike parking at both clinics, and street parking validated for 2 hours.
          </p>
        </div>
        <div data-stagger className="grid gap-6 md:grid-cols-2">
          {clinics.map((clinic) => (
            <ClinicCard key={clinic.slug} clinic={clinic} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClinicCard({ clinic, level: Heading = "h3" }: { clinic: Clinic; level?: "h2" | "h3" }) {
  return (
    <article className="overflow-hidden rounded-tile bg-cream">
      <Photo name={clinic.image} alt={clinic.alt} sizes="(width >= 768px) 650px, 100vw" parallax={0.9} className="aspect-[588/400] lg:aspect-auto lg:h-90" />
      <div className="grid gap-5 p-5 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Heading className="t-title max-lg:text-2xl">{clinic.name}</Heading>
          <OpenStatus clinic={clinic} />
        </div>
        <ClinicFacts clinic={clinic} />
        <Divider />
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <TextLink to={`/locations/${clinic.slug}#directions`}>Get directions</TextLink>
          <TextLink to={`/book?clinic=${clinic.slug}`}>Book at this clinic</TextLink>
        </div>
      </div>
    </article>
  );
}

export function ClinicFacts({ clinic }: { clinic: Clinic }) {
  return (
    <ul className="grid gap-5 text-muted">
      <Fact icon={PinOutline18}>{clinic.address}</Fact>
      <Fact icon={ClockOutline18}>{clinic.hoursText}</Fact>
      <Fact icon={PhoneOutline18}>
        <a href={tel(clinic.phone)} className="transition-colors duration-500 hover:text-green">
          {clinic.phone}
        </a>
      </Fact>
    </ul>
  );
}

function Fact({ icon: Glyph, children }: { icon: Icon; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <Glyph aria-hidden className="mt-0.5 size-5 shrink-0 p-px" />
      <span>{children}</span>
    </li>
  );
}
