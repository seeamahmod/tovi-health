import { useState } from "react";
import { BreathingPause } from "../components/BreathingPause";
import { CheckOutline18 } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { ButtonLink, cx, Heading, Photo, Section, TextLink } from "../components/ui";
import { stories } from "../data/stories";
import { BookingCta } from "../sections/BookingCta";

const plan = [
  { time: "Before", title: "You book, we read", text: "Tell us who you are and which clinic suits you. If you have records elsewhere, we help you request them so the visit does not start from zero." },
  { time: "0 min", title: "Hello, and a real chair", text: "A medical assistant shows you in and takes blood pressure and pulse. You stay dressed and you keep your coffee." },
  { time: "5 min", title: "The long version", text: "Your doctor sits down and asks what brought you in. You talk, they listen. Most of the forty minutes belongs to this part." },
  { time: "25 min", title: "A look, if it helps", text: "Any exam is explained first and done only if it adds something. Quick labs are drawn a few doors away." },
  { time: "35 min", title: "The plan, in writing", text: "You agree on what happens next, and what can wait. It is printed or sent to the app, in words you would use yourself." },
  { time: "After", title: "We check in", text: "Results come with a note. If you think of the one thing you forgot to ask, send it. That is what the app is for." },
];

const toBring = ["Photo ID", "Insurance card, if you use one", "Medicine names, or photos of the labels", "Your top three questions", "Dates of past operations, roughly", "Someone you trust, if you like company"];

export function FirstVisitPage() {
  return (
    <>
      <PageIntro
        current="Your first visit"
        title="Forty minutes,"
        accent="minute by minute"
        lead="New places are easier when you know what happens. Here is the whole visit, from booking to the message you send us later."
        aside={<Photo name="guide-first-visit" alt="Doctor with a clipboard talking to a seated patient" sizes="(width >= 1024px) 420px, 100vw" priority className="aspect-[4/3] rounded-tile lg:aspect-auto lg:h-[420px] lg:w-[380px] desk:w-[420px]" />}
      />
      <Section tone="white" label="The visit, step by step">
        <ol className="grid">
          {plan.map((step, i) => (
            <li key={step.title} data-reveal className="grid gap-x-8 gap-y-2 border-t-2 border-line py-8 md:grid-cols-[160px_1fr] lg:grid-cols-[240px_1fr_1.2fr] lg:gap-x-14 lg:py-11">
              <p className={cx("font-serif text-[32px] leading-9 italic", i === 0 || i === plan.length - 1 ? "text-faint" : "text-green")}>{step.time}</p>
              <h2 className="t-service">{step.title}</h2>
              <p className="t-body max-w-[560px] md:col-start-2 lg:col-start-3">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Checklist />
          <div className="grid content-center gap-8 rounded-panel bg-mint px-5 py-10 md:p-12">
            <div className="grid gap-3 text-center">
              <h2 className="t-h3">Nervous? Start here</h2>
              <p className="t-body">Plenty of people are. Try this in the car or in the lobby.</p>
            </div>
            <BreathingPause />
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Heading title="Coming with" accent="someone else?" />
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="grid content-start justify-items-start gap-3">
              <h3 className="t-h4">With a child</h3>
              <p className="t-body">Bring the vaccine record and a snack for afterwards. A parent or guardian needs to be there for the first visit.</p>
              <TextLink to="/services/pediatrics">Pediatrics</TextLink>
            </div>
            <div className="grid content-start justify-items-start gap-3">
              <h3 className="t-h4">With an interpreter</h3>
              <p className="t-body">Tell us your language when you book and we arrange a phone interpreter, free of charge.</p>
              <TextLink to="/contact">Ask the front desk</TextLink>
            </div>
          </div>
        </div>
      </Section>
      <BookingCta photo={stories[0]} eyebrow="Ready?" title={<>Now you know. <em>Pick a day</em></>} text="New patients are usually seen within five days, often sooner if you can come to either clinic." />
    </>
  );
}

/** Lives only in this browser tab. Nothing is saved. */
function Checklist() {
  const [packed, setPacked] = useState<string[]>([]);
  const done = packed.length === toBring.length;
  return (
    <div className="grid content-start gap-6 rounded-panel bg-white p-6 md:p-12">
      <div className="flex items-end justify-between gap-4">
        <h2 className="t-h3">What to bring</h2>
        <p role="status" className="t-small font-medium text-green">
          {done ? "All packed" : `${packed.length} of ${toBring.length} ready`}
        </p>
      </div>
      <span aria-hidden className="block h-1 overflow-hidden rounded-full bg-sand">
        <span className="block h-full origin-left bg-green transition-transform duration-1000 ease-breath" style={{ transform: `scaleX(${packed.length / toBring.length})` }} />
      </span>
      <ul>
        {toBring.map((item) => {
          const checked = packed.includes(item);
          return (
            <li key={item}>
              <label className="flex min-h-13 cursor-pointer items-center gap-4 py-2 has-focus-visible:outline-2 has-focus-visible:outline-green">
                <input type="checkbox" className="sr-only" checked={checked} onChange={() => setPacked(checked ? packed.filter((p) => p !== item) : [...packed, item])} />
                <span className={cx("grid size-7 shrink-0 place-items-center rounded-lg border-2 transition-colors duration-500 ease-breath", checked ? "border-green bg-green text-white" : "border-line")}>
                  {checked && <CheckOutline18 aria-hidden className="size-4" />}
                </span>
                <span className={cx("transition-colors duration-500", checked && "text-faint")}>{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <p className="t-body">Forgot half of it? Come anyway.</p>
      <ButtonLink to="/guides/prepare-for-your-first-doctor-visit" tone="secondary" className="w-fit">
        Read the full guide
      </ButtonLink>
    </div>
  );
}
