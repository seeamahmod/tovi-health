import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { emptyBooking, fromQuery, reconcile, stepNames, validateStep, type Booking, type BookingErrors } from "../components/booking/booking";
import { ClinicStep, DetailsStep, TimeStep, VisitStep } from "../components/booking/Steps";
import { SummaryList, summaryRows } from "../components/booking/Summary";
import { CheckOutline18 } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { Button, ButtonLink, cx, Section, TextLink } from "../components/ui";
import { mainPhone, tel } from "../data/locations";

const questions = ["What brings you in?", "Where and with whom?", "When suits you?", "Who is the visit for?", "Does this look right?"];
const REVIEW = stepNames.length - 1;

export function BookPage() {
  return (
    <>
      <PageIntro current="Book a visit" title="Two minutes," accent="five small steps" lead="Pick a visit, a clinic and a time. No account, no referral and no health questions on this page." className="lg:pb-14" />
      <Section tone="white" label="Booking" className="pt-12! lg:pt-16!">
        <BookingFlow />
      </Section>
      <Section>
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          <Note title="Prefer to talk?">
            <p className="t-body">The front desk can book for you, and for the whole family in one call.</p>
            <TextLink to={tel(mainPhone)}>Call {mainPhone}</TextLink>
          </Note>
          <Note title="Need to be seen today?">
            <p className="t-body">Call before noon, or walk in. In an emergency, call 911 instead.</p>
            <TextLink to="/locations">Find a clinic</TextLink>
          </Note>
          <Note title="First time here?">
            <p className="t-body">See how the forty minutes are spent and what is worth bringing.</p>
            <TextLink to="/first-visit">Your first visit</TextLink>
          </Note>
        </div>
      </Section>
    </>
  );
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid content-start justify-items-start gap-3 border-t-2 border-line pt-6">
      <h2 className="t-h4">{title}</h2>
      {children}
    </div>
  );
}

function BookingFlow() {
  const { search } = useLocation();
  const [booking, setBooking] = useState<Booking>(emptyBooking);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  // Choices from the URL are read after mount, so the static HTML always matches.
  useEffect(() => setBooking(fromQuery(search)), [search]);
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, [step, done]);

  const set = (part: Partial<Booking>) => {
    setBooking((b) => ({ ...reconcile({ ...b, ...part }) }));
    setErrors({});
  };
  const goTo = (next: number) => {
    moved.current = true;
    setErrors({});
    setStep(next);
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateStep(step, booking);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (panel.current?.elements.namedItem(first) as HTMLElement | null)?.focus?.();
    if (step < REVIEW) return goTo(step + 1);
    moved.current = true;
    setDone(true);
  };
  const restart = () => {
    setBooking(emptyBooking);
    setDone(false);
    goTo(0);
  };

  if (done) {
    return (
      <div className="settle grid gap-10 rounded-panel bg-mint p-6 md:p-12 lg:grid-cols-2 lg:gap-20 lg:p-16">
        <div className="grid content-start justify-items-start gap-5">
          <span className="grid size-13 place-items-center rounded-full bg-green text-white">
            <CheckOutline18 aria-hidden className="size-6" />
          </span>
          <h2 ref={heading} tabIndex={-1} className="t-h2 outline-none">
            That is the whole form, <em>{booking.name.trim().split(" ")[0]}</em>
          </h2>
          <p className="t-lead">Demo booking: nothing was sent, saved or reserved. At a real clinic you would now get a text with the time and the address.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/first-visit">See what to expect</ButtonLink>
            <Button tone="light" arrow={false} onClick={restart}>
              Start again
            </Button>
          </div>
        </div>
        <SummaryList rows={summaryRows(booking)} />
      </div>
    );
  }

  const props = { booking, set, errors };
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14 desk:grid-cols-[1fr_400px] desk:gap-20">
      <form ref={panel} noValidate onSubmit={submit} className="grid content-start gap-8 lg:gap-10">
        <Progress step={step} goTo={goTo} />
        <h2 ref={heading} tabIndex={-1} className="t-h2 text-[clamp(1.875rem,1.5rem+1.6vw,2.75rem)]! outline-none">
          {questions[step]}
        </h2>
        <div key={step} className="settle grid gap-10">
          {step === 0 && <VisitStep {...props} />}
          {step === 1 && <ClinicStep {...props} />}
          {step === 2 && <TimeStep {...props} />}
          {step === 3 && <DetailsStep {...props} />}
          {step === REVIEW && (
            <div className="rounded-tile bg-cream p-5 md:p-8">
              <SummaryList rows={[["Name", booking.name], ["Email", booking.email], ["Phone", booking.phone], ["Paying with", booking.payment]]} />
            </div>
          )}
        </div>
        <div className="flex flex-col-reverse gap-3 border-t-2 border-line pt-8 sm:flex-row sm:justify-between">
          {step > 0 ? (
            <Button tone="secondary" arrow={false} onClick={() => goTo(step - 1)}>
              Back
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit">{step === REVIEW ? "Confirm demo booking" : `Continue to ${stepNames[step + 1].toLowerCase()}`}</Button>
        </div>
      </form>
      <aside aria-label="Your visit so far" className={cx(step === REVIEW && "max-lg:order-first")}>
        <div className="grid gap-4 rounded-tile bg-mint p-6 md:p-8 lg:sticky lg:top-28">
          <h2 className="t-h3">Your visit so far</h2>
          <SummaryList rows={summaryRows(booking)} />
          <p className="t-small text-muted">Demo booking on a concept website. The calendar is a sample and nothing is sent.</p>
        </div>
      </aside>
    </div>
  );
}

function Progress({ step, goTo }: { step: number; goTo: (step: number) => void }) {
  return (
    <ol className="grid grid-cols-5 gap-2">
      {stepNames.map((name, i) => (
        <li key={name}>
          <button type="button" disabled={i >= step} aria-current={i === step ? "step" : undefined} onClick={() => goTo(i)} className="block min-h-11 w-full pt-3 text-left">
            <span aria-hidden className="block h-1 overflow-hidden rounded-full bg-sand">
              <span className={cx("block h-full origin-left bg-green transition-transform duration-1000 ease-breath", i > step && "scale-x-0")} />
            </span>
            <span className={cx("t-small block pt-2 font-medium max-[420px]:text-xs", i === step ? "text-green" : "text-muted")}>{name}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}
