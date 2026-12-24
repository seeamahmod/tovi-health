import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { isEmail, SelectField, TextArea, TextField } from "../components/Fields";
import { CheckOutline18 } from "../components/icons";
import { OpenStatus } from "../components/OpenStatus";
import { PageIntro } from "../components/PageIntro";
import { SafetyNote } from "../components/SafetyNote";
import { Button, Section, TextLink } from "../components/ui";
import { clinics } from "../data/locations";
import { ClinicFacts } from "../sections/Locations";

const topics: [string, string][] = [
  ["general", "A general question"],
  ["billing", "Prices or insurance"],
  ["records", "Medical records"],
  ["careers", "Working at Tovi"],
  ["website", "This website"],
];
const empty = { topic: "general", name: "", email: "", message: "" };
type Values = typeof empty;

function validate(v: Values) {
  const errors: Partial<Values> = {};
  if (v.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (!isEmail(v.email)) errors.email = "Please enter an email address, like name@example.com.";
  if (v.message.trim().length < 10) errors.message = "A few more words, please. Ten characters is enough.";
  return errors;
}

export function ContactPage() {
  return (
    <>
      <PageIntro current="Contact" title="A person" accent="picks up" lead="For anything about today, calling is fastest. For everything else, leave a note and we reply within one business day." />
      <Section tone="white" label="Contact" className="pt-14! lg:pt-20!">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-14 desk:gap-20">
          <ul className="grid content-start gap-6">
            {clinics.map((clinic) => (
              <li key={clinic.slug} className="grid gap-6 rounded-tile bg-cream p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="t-h3">{clinic.area}</h2>
                  <OpenStatus clinic={clinic} />
                </div>
                <ClinicFacts clinic={clinic} />
                <TextLink to={`/locations/${clinic.slug}`}>Clinic details</TextLink>
              </li>
            ))}
          </ul>
          <ContactForm />
        </div>
      </Section>
      <Section>
        <SafetyNote title="Not for urgent health problems" text="Messages are read during opening hours only. In an emergency call 911. For a health question about yourself, call the clinic or book a visit instead of writing it here." />
      </Section>
    </>
  );
}

function ContactForm() {
  const { search } = useLocation();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const topic = new URLSearchParams(search).get("topic");
    if (topics.some(([id]) => id === topic)) setValues((v) => ({ ...v, topic: topic! }));
  }, [search]);
  useEffect(() => {
    if (sent) result.current?.focus();
  }, [sent]);

  const field = (name: keyof Values) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (value: string) => {
      setValues({ ...values, [name]: value });
      setErrors({ ...errors, [name]: undefined });
    },
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    else setSent(true);
  };

  if (sent) {
    return (
      <div ref={result} tabIndex={-1} className="settle grid content-center justify-items-start gap-5 rounded-tile bg-mint p-7 outline-none md:p-12">
        <span className="grid size-13 place-items-center rounded-full bg-green text-white">
          <CheckOutline18 aria-hidden className="size-6" />
        </span>
        <h2 className="t-h2">
          Thank you, <em>{values.name.trim().split(" ")[0]}</em>
        </h2>
        <p className="t-lead">Demo form: nothing was sent and nothing was saved. On a real clinic site, the front desk would reply to {values.email.trim()} within one business day.</p>
        <Button
          tone="light"
          arrow={false}
          onClick={() => {
            setValues(empty);
            setSent(false);
          }}
        >
          Write another
        </Button>
      </div>
    );
  }

  return (
    <form ref={form} noValidate onSubmit={submit} className="grid content-start gap-6">
      <h2 className="t-title">Leave a note</h2>
      <SelectField label="What is it about?" options={topics} {...field("topic")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Your name" autoComplete="name" {...field("name")} />
        <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
      </div>
      <TextArea label="Message" hint="Please leave out symptoms, diagnoses and other health details." {...field("message")} />
      <Button type="submit" className="w-full sm:w-fit">
        Send the note
      </Button>
      <p className="t-small text-muted">This is a demo form on a concept website. It checks your entries and sends nothing.</p>
    </form>
  );
}
