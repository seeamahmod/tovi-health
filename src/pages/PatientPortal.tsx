import type { ReactNode } from "react";
import { CalendarOutline18, ChatBubbleOutline18, ClipboardDocumentOutline18, FlaskOutline18, ShieldCheckOutline18, SyringeOutline18 } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { ButtonLink, CheckList, Heading, Section, TextLink, type Icon } from "../components/ui";

const features: { icon: Icon; title: string; text: string }[] = [
  { icon: FlaskOutline18, title: "Results, translated", text: "Each number arrives with a sentence from your doctor about what it means for you." },
  { icon: ChatBubbleOutline18, title: "Messages", text: "Write to your own care team. Replies come within one business day, from people who know you." },
  { icon: ClipboardDocumentOutline18, title: "Visit summaries", text: "The plan you agreed on, ready to reread when you have forgotten step two." },
  { icon: SyringeOutline18, title: "Refills and vaccines", text: "Ask for a refill, or download the vaccine record school wants by Friday." },
];

export function PatientPortalPage() {
  return (
    <>
      <PageIntro
        current="Patient portal"
        title="Your care,"
        accent="between visits"
        lead="The Tovi app is where the plan, the results and the small questions live once you have gone home."
        className="lg:pb-24"
        aside={<PhonePreview />}
      >
        <p className="t-small flex items-start gap-3 rounded-tile bg-white p-5 text-muted">
          <ShieldCheckOutline18 aria-hidden className="size-5 shrink-0 text-green" />
          This page is information only. There is no sign-in here, because Tovi is a concept clinic without real accounts.
        </p>
      </PageIntro>
      <Section tone="white">
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Four things people" accent="use it for" />
          <ul data-stagger className="grid gap-6 sm:grid-cols-2">
            {features.map(({ icon: Glyph, title, text }) => (
              <li key={title} className="flex flex-col gap-5 rounded-tile bg-cream p-6 md:flex-row md:p-8">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-green">
                  <Glyph aria-hidden className="size-5" />
                </span>
                <div className="grid content-start gap-2">
                  <h3 className="t-h4">{title}</h3>
                  <p className="t-body">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid content-start justify-items-start gap-8">
            <Heading title="How you would" accent="get access" />
            <p className="t-body max-w-[520px]">Access is set up in person at the end of your first visit. The front desk checks who you are and sends one invitation to the phone number you confirm.</p>
            <ButtonLink to="/book" tone="secondary">
              Book a first visit
            </ButtonLink>
          </div>
          <div className="grid content-start gap-8 rounded-tile bg-white p-6 md:p-9">
            <h3 className="t-h3">Sharing with family</h3>
            <CheckList items={["Parents see a child’s record until the child turns 15.", "Teens get their own view, with private messages.", "Adults can invite a partner or caregiver, and end it at any time."]} />
            <TextLink to="/hipaa" className="w-fit">
              Read the HIPAA notice
            </TextLink>
          </div>
        </div>
      </Section>
    </>
  );
}

/** Drawn preview of the app, not a working screen. */
function PhonePreview() {
  return (
    <div role="img" aria-label="Preview of the Tovi app showing a lab result note, a message and a follow-up visit" className="mx-auto w-full max-w-[340px] rounded-[44px] bg-ink p-2.5 lg:w-[340px]">
      <div aria-hidden className="grid gap-3 rounded-[34px] bg-cream p-4 pt-9">
        <p className="px-1 text-2xl tracking-[-0.02em]">
          Good morning, <em>Sam</em>
        </p>
        <Tile icon={FlaskOutline18} title="Your lab results are in" tone="bg-mint">
          <p className="t-small text-muted">“All steady. See you in spring.”</p>
          <span className="mt-3 flex items-end gap-1.5">
            {[42, 58, 50, 66, 60, 72, 64].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-green/70" style={{ height: h * 0.6 }} />
            ))}
          </span>
        </Tile>
        <Tile icon={ChatBubbleOutline18} title="Dr. Raman replied">
          <p className="t-small text-muted">Yes, taking it with breakfast is fine.</p>
        </Tile>
        <Tile icon={CalendarOutline18} title="Follow-up visit">
          <p className="t-small text-muted">20 minutes, Pearl District</p>
        </Tile>
      </div>
    </div>
  );
}

function Tile({ icon: Glyph, title, tone = "bg-white", children }: { icon: Icon; title: string; tone?: string; children: ReactNode }) {
  return (
    <div className={`rounded-tile p-4 ${tone}`}>
      <p className="flex items-center gap-2.5 pb-1 font-medium">
        <Glyph className="size-5 text-green" />
        {title}
      </p>
      {children}
    </div>
  );
}
