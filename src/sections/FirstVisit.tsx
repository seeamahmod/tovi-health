import { useRef } from "react";
import { ClockOutline18 } from "../components/icons";
import { PulseConnector, usePulse } from "../components/PulseLine";
import { ButtonLink, cx, Eyebrow } from "../components/ui";

const steps = [
  { title: "Book online or by phone", text: "Pick a doctor, a clinic and a time that suits you. New patients are usually seen within five days.", meta: "About 2 minutes" },
  { title: "Meet your doctor for 40 minutes", text: "We review your history, run quick labs on site and agree on a plan together — nobody rushes you out the door.", meta: "40-minute first visit" },
  { title: "Stay in touch between visits", text: "Results, refills and questions go through the Tovi app and are answered by your own care team.", meta: "Replies within 1 business day" },
];

export function FirstVisit() {
  const list = useRef<HTMLOListElement>(null);
  usePulse(list);
  return (
    <section data-section="05" aria-labelledby="steps-title" className="section-y">
      <div className="wrap grid gap-10 lg:gap-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="grid gap-5 lg:max-w-[680px]">
            <Eyebrow index="03">How it works</Eyebrow>
            <h2 id="steps-title" data-breathe className="t-h2">
              Your first visit at Tovi, <em>from booking to follow-up</em>
            </h2>
          </div>
          <ButtonLink to="/book" tone="secondary" className="w-fit shrink-0">
            Book online in 2 minutes
          </ButtonLink>
        </div>
        <ol ref={list} className="grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="grid content-start gap-5 md:gap-6">
              <div aria-hidden className="flex items-center gap-4">
                <span data-pulse-dot className={cx("t-small grid size-11 shrink-0 place-items-center rounded-full font-semibold", i === 0 ? "bg-green text-white" : "bg-white")}>
                  0{i + 1}
                </span>
                <PulseConnector />
              </div>
              <div data-reveal data-delay={i * 0.18} className="grid gap-5 md:gap-6">
                <div className="grid gap-3 lg:pr-8">
                  <h3 className="t-h3 md:max-lg:text-xl md:max-lg:leading-7">{step.title}</h3>
                  <p className="t-body">{step.text}</p>
                </div>
                <p className="t-small flex items-center gap-2 font-medium text-green">
                  <ClockOutline18 aria-hidden className="size-5 p-px" />
                  {step.meta}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
