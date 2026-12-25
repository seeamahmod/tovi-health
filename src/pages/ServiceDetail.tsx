import { useParams } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { DoctorCard } from "../components/DoctorCard";
import { GuideCard } from "../components/GuideCard";
import { NextOpenings } from "../components/NextOpenings";
import { PageIntro } from "../components/PageIntro";
import { SafetyNote } from "../components/SafetyNote";
import { ButtonLink, cx, Heading, Photo, Section } from "../components/ui";
import { doctors, type Doctor } from "../data/doctors";
import { guideBySlug } from "../data/guides";
import { serviceBySlug, type Service } from "../data/services";
import { BookingCta } from "../sections/BookingCta";
import { NotFound } from "./NotFound";

export function ServiceDetail() {
  const service = serviceBySlug(useParams().slug);
  if (!service) return <NotFound />;
  // Clinicians who mainly do this kind of visit come first.
  const lead = (d: Doctor) => Number(d.services[0] === service.slug);
  const team = doctors.filter((d) => d.services.includes(service.slug)).sort((a, b) => lead(b) - lead(a));
  const guide = guideBySlug(service.guide)!;
  const [plain, accent] = service.heading;

  return (
    <>
      <PageIntro
        current={service.name}
        trail={[{ label: "Services", to: "/services" }]}
        title={plain}
        accent={accent}
        lead={service.intro}
        className="lg:pb-16"
        aside={<Photo name={service.image} alt={service.alt} sizes="(width >= 1024px) 420px, 100vw" priority className="aspect-[4/3] rounded-tile lg:aspect-auto lg:h-[460px] lg:w-[380px] desk:w-[420px]" imgClassName="object-[50%_25%]" />}
      />
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-14 desk:gap-20">
          <div className="grid gap-16 lg:gap-24">
            <div className="grid gap-10">
              <Heading title="What we" accent="help with" />
              <ul data-stagger className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {service.covers.map((item) => (
                  <li key={item.title} className="grid content-start gap-2 border-t-2 border-line pt-5">
                    <h3 className="t-h4">{item.title}</h3>
                    <p className="t-body">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-10">
              <Heading title="How the visit" accent="usually goes" />
              <VisitSteps steps={service.visit} />
            </div>
          </div>
          <SummaryCard service={service} />
        </div>
      </Section>
      <Section>
        <div className="grid gap-14 lg:gap-20">
          <SafetyNote text={service.goElsewhere} />
          <div className="grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-14 desk:grid-cols-[440px_1fr] desk:gap-20">
            <Heading title="Two things people" accent="often ask" />
            <Accordion items={service.faqs} />
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Who you" accent="might see" />
          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {team.slice(0, 3).map((doctor) => (
              <li key={doctor.slug}>
                <DoctorCard doctor={doctor} sizes="(width >= 1024px) 312px, (width >= 640px) 50vw, 100vw" />
              </li>
            ))}
            <li className={cx("border-line max-lg:border-t-2 max-lg:pt-10 lg:border-l-2 lg:pl-6", team.length === 2 && "lg:col-span-2")}>
              <GuideCard guide={guide} />
            </li>
          </ul>
        </div>
      </Section>
      <BookingCta title={<>Book {service.name.toLowerCase()} <em>this week</em></>} text={`${service.duration} with someone who has read your notes first. ${service.price.replace(/^./, (c) => c.toUpperCase())} if you pay yourself.`} to={`/book?visit=${service.slug}`} />
    </>
  );
}

function VisitSteps({ steps }: { steps: string[] }) {
  return (
    <ol className="grid">
      {steps.map((step, i) => (
        <li key={step} className="relative flex gap-5 pb-8 last:pb-0 not-last:before:absolute not-last:before:top-11 not-last:before:bottom-0 not-last:before:left-[21px] not-last:before:w-0.5 not-last:before:bg-line">
          <span aria-hidden className="t-small grid size-11 shrink-0 place-items-center rounded-full bg-cream font-semibold">
            0{i + 1}
          </span>
          <p className="pt-2 text-lg leading-7">{step}</p>
        </li>
      ))}
    </ol>
  );
}

function SummaryCard({ service }: { service: Service }) {
  return (
    <div>
      <div className="grid gap-6 rounded-tile border-2 border-line bg-white p-6 lg:sticky lg:top-28">
        <dl className="grid grid-cols-2 gap-4">
          <div>
            <dt className="t-label text-faint">Length</dt>
            <dd className="t-h4 mt-1">{service.duration}</dd>
          </div>
          <div>
            <dt className="t-label text-faint">Self-pay</dt>
            <dd className="t-h4 mt-1">{service.price}</dd>
          </div>
        </dl>
        <div className="grid gap-3">
          <h2 className="t-label text-faint">Next openings</h2>
          <NextOpenings service={service.slug} count={3} />
        </div>
        <ButtonLink to={`/book?visit=${service.slug}`}>See all times</ButtonLink>
        <p className="t-small text-muted">Sample calendar. Times shown are for demonstration.</p>
      </div>
    </div>
  );
}
