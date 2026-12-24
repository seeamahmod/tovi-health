import { useParams } from "react-router-dom";
import { AcceptingTag, DoctorCard } from "../components/DoctorCard";
import { ChatBubbleOutline18, HeartOutline18 } from "../components/icons";
import { NextOpenings } from "../components/NextOpenings";
import { PageIntro } from "../components/PageIntro";
import { ButtonLink, CheckList, Divider, Heading, Photo, Section, Tag, TextLink } from "../components/ui";
import { doctorBySlug, doctors, type Doctor } from "../data/doctors";
import { clinics } from "../data/locations";
import { services } from "../data/services";
import { weekdayNames } from "../lib/openings";
import { NotFound } from "./NotFound";

export function DoctorDetail() {
  const doctor = doctorBySlug(useParams().slug);
  if (!doctor) return <NotFound />;
  const others = doctors.filter((d) => d !== doctor);

  return (
    <>
      <PageIntro
        current={doctor.short}
        trail={[{ label: "Doctors", to: "/doctors" }]}
        title={doctor.name}
        lead={doctor.lead}
        aside={<Photo name={doctor.image} alt={doctor.alt} sizes="(width >= 1024px) 440px, 100vw" priority className="aspect-[4/5] rounded-panel sm:max-w-[440px] lg:w-[380px] desk:w-[440px]" imgClassName="object-top" />}
      >
        <div className="flex flex-wrap gap-2">
          <AcceptingTag doctor={doctor} />
          <Tag tone="sand">{doctor.specialty}</Tag>
          <Tag tone="sand">Speaks {doctor.languages.join(" & ")}</Tag>
        </div>
        <ButtonLink to={doctor.accepting ? `/book?doctor=${doctor.slug}` : `/book?visit=${doctor.services[0]}`} className="mt-2">
          {doctor.accepting ? `Book with ${doctor.short}` : "See a colleague sooner"}
        </ButtonLink>
      </PageIntro>
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-14 desk:grid-cols-[1fr_440px] desk:gap-20">
          <div className="grid content-start gap-12">
            <div className="grid gap-6">
              {doctor.bio.map((text) => (
                <p key={text} data-reveal className="t-statement max-w-[760px] text-[clamp(1.25rem,1.1rem+0.7vw,1.75rem)]!">
                  {text}
                </p>
              ))}
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Aside icon={<ChatBubbleOutline18 aria-hidden className="size-5" />} title="Ask me about" text={doctor.askAbout} />
              <Aside icon={<HeartOutline18 aria-hidden className="size-5" />} title="Off duty" text={doctor.offDuty} />
            </div>
          </div>
          <Schedule doctor={doctor} />
        </div>
      </Section>
      <Section>
        <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
          <div className="grid content-start gap-8">
            <Heading title="Areas of" accent="focus" />
            <CheckList items={doctor.focus} className="text-lg" />
          </div>
          <div className="grid content-start gap-8">
            <Heading title="Visits you can" accent="book" />
            <ul className="flex flex-wrap gap-x-8 gap-y-4">
              {services
                .filter((s) => doctor.services.includes(s.slug))
                .map((s) => (
                  <li key={s.slug}>
                    <TextLink to={`/services/${s.slug}`}>{s.name}</TextLink>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-10 lg:gap-16">
          <Heading title="The rest of" accent="the team" />
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <DoctorCard doctor={other} sizes="(width >= 1024px) 430px, (width >= 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

function Aside({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="grid content-start gap-4 rounded-tile bg-cream p-6">
      <span className="grid size-11 place-items-center rounded-full bg-mint text-green">{icon}</span>
      <h2 className="t-h4">{title}</h2>
      <p className="t-body">{text}</p>
    </div>
  );
}

function Schedule({ doctor }: { doctor: Doctor }) {
  return (
    <div className="grid content-start gap-6 rounded-tile border-2 border-line p-6 md:p-8">
      <h2 className="t-h3">Where and when</h2>
      <dl className="grid gap-4">
        {clinics
          .filter((c) => doctor.days[c.slug])
          .map((c) => (
            <div key={c.slug}>
              <dt className="font-medium">{c.area}</dt>
              <dd className="text-muted">{[...doctor.days[c.slug]!].sort().map((d) => weekdayNames[d]).join(", ")}</dd>
            </div>
          ))}
      </dl>
      <Divider />
      {doctor.accepting ? (
        <div className="grid gap-3">
          <h3 className="t-label text-faint">Next openings</h3>
          <NextOpenings service={doctor.services[0]} doctor={doctor.slug} />
          <p className="t-small text-muted">Sample calendar, for demonstration.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          <h3 className="t-h4">{doctor.status}</h3>
          <p className="t-body">Current patients can still book by phone. New patients are welcome with Dr. Raman in the meantime.</p>
          <TextLink to="/doctors/priya-raman">Meet Dr. Raman</TextLink>
        </div>
      )}
    </div>
  );
}
