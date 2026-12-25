import { PageIntro } from "../components/PageIntro";
import { Heading, Photo, Section, TextLink } from "../components/ui";
import { doctors, languages } from "../data/doctors";
import { image } from "../data/images";
import { Link } from "react-router-dom";
import { stories } from "../data/stories";
import { BookingCta } from "../sections/BookingCta";
import { Stats } from "../sections/Why";

const promises = [
  { title: "Time is the treatment plan’s first line", text: "We cap how many people each clinician looks after. It is the least clever idea we have, and the one everything else depends on." },
  { title: "Prices belong on the wall", text: "You should know what a visit costs before you worry about it. So the list is public, and the front desk reads from the same page." },
  { title: "Plain words, or try again", text: "If a patient leaves with a term they cannot explain at dinner, we have not finished the job." },
  { title: "Small enough to notice", text: "Two clinics, not twenty. When somebody misses a check-up, a person calls, not a system." },
];

const numbers = [
  { value: "2", label: "Clinics, one set of notes" },
  { value: String(doctors.length), label: "Clinicians you can name" },
  { value: String(languages.length), label: "Languages spoken by the team" },
  { value: "3", label: "Rings before we answer, at most" },
];

export function AboutPage() {
  return (
    <>
      <PageIntro current="About" title="We started with" accent="a longer appointment" lead="Tovi began with a simple question between two colleagues: what would a clinic look like if the day were planned around the conversation?" />
      <div className="wrap">
        <Photo name="about-team" alt="Doctor and two colleagues in scrubs going over notes together" sizes="(width >= 1366px) 1320px, 100vw" parallax={0.85} priority className="h-[clamp(280px,48vw,620px)] rounded-tile md:rounded-panel" imgClassName="object-[50%_30%]" />
      </div>
      <Section>
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-20">
          <h2 className="t-label text-green">How we got here</h2>
          <div className="grid max-w-[840px] gap-6">
            <p data-breathe className="t-statement">
              Ordinary clinics are full of good people in a hurry. We kept the people and <em>removed the hurry.</em>
            </p>
            <p className="t-body max-w-[640px]">That meant fewer patients per doctor, a lab down the hall instead of across town, and a front desk that can answer a money question without transferring you. None of it is new. It just rarely happens in the same building.</p>
            <p className="t-body max-w-[640px]">The Pearl District came first, in an old warehouse that needed light more than walls. Sellwood followed when enough families asked for something closer to school.</p>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-14 lg:gap-22">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <Heading title="Four things we" accent="will not trade" className="lg:sticky lg:top-28" />
            </div>
            <ol className="grid gap-10">
              {promises.map((item) => (
                <li key={item.title} data-reveal className="grid gap-3 border-t-2 border-line pt-7">
                  <h3 className="t-service">{item.title}</h3>
                  <p className="t-body max-w-[600px]">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <Stats items={numbers} />
        </div>
      </Section>
      <Section>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="grid justify-items-start gap-6">
            <Heading title="The people" accent="behind the door" text="Every clinician here chose fewer, longer visits over a fuller calendar." />
            <TextLink to="/careers">Work with us</TextLink>
          </div>
          <ul className="grid w-fit grid-cols-4 gap-y-3 pr-5 md:pr-8">
            {doctors.map((d) => (
              <li key={d.slug} className="-mr-5 transition-transform duration-700 ease-breath hover:-translate-y-2 md:-mr-8">
                <Link to={`/doctors/${d.slug}`} aria-label={d.name} className="block rounded-full">
                  <img {...image(d.image)} alt="" sizes="144px" loading="lazy" decoding="async" className="size-[26vw] max-h-36 max-w-36 rounded-full border-4 border-cream object-cover object-top" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <BookingCta photo={stories[2]} eyebrow="Come and see" title={<>The best way to know us <em>is a visit</em></>} text="Bring the question you have been saving. We have set aside the time." />
    </>
  );
}
