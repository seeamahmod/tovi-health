import { CheckOutline18, VideoOutline18, XmarkOutline18 } from "../components/icons";
import { NextOpenings } from "../components/NextOpenings";
import { PageIntro } from "../components/PageIntro";
import { SafetyNote } from "../components/SafetyNote";
import { ButtonLink, Heading, Photo, Section } from "../components/ui";

const works = ["Going over test results", "Adjusting a medicine you already take", "Checking how a treatment is going", "A rash or cold you can show or describe"];
const better = ["Your very first visit", "Ear, chest or belly pain that needs an exam", "Vaccines and blood draws", "Anything your doctor needs to listen to"];
const setup = [
  { title: "Find a door that closes", text: "Privacy matters more than a tidy background. A parked car works well." },
  { title: "Use Wi-Fi if you can", text: "If the picture freezes, we call the number on your booking and carry on by phone." },
  { title: "Keep things within reach", text: "Your medicines, a pen, and a home reading if your doctor asked for one." },
];

export function TelehealthPage() {
  return (
    <>
      <PageIntro
        current="Telehealth"
        title="Sixteen minutes,"
        accent="from your own sofa"
        lead="Video and phone check-ins for patients we have already met in person. $60 if you pay yourself, and many plans cover it."
        aside={<Photo name="service-telehealth" alt="Woman smiling during a phone check-in beside a bright window" sizes="(width >= 1024px) 520px, 100vw" priority className="aspect-[4/3] rounded-panel lg:w-[440px] desk:w-[520px]" imgClassName="object-[50%_30%]" />}
      >
        <ButtonLink to="/book?visit=telehealth">
          Book a check-in
        </ButtonLink>
      </PageIntro>
      <Section tone="white">
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Good on a screen," accent="better in a room" />
          <div className="grid gap-6 md:grid-cols-2">
            <Fit title="Works well by video" items={works} good />
            <Fit title="Come and see us instead" items={better} />
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_400px] lg:gap-14 desk:grid-cols-[1fr_440px] desk:gap-20">
          <div className="grid content-start gap-10">
            <Heading title="Five quiet minutes" accent="of setup" />
            <ol className="grid gap-8">
              {setup.map((step, i) => (
                <li key={step.title} className="flex gap-5 border-t-2 border-line pt-6">
                  <span aria-hidden className="font-medium text-faint">
                    0{i + 1}
                  </span>
                  <div className="grid gap-2">
                    <h3 className="t-h4">{step.title}</h3>
                    <p className="t-body">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid content-start gap-5 self-start rounded-tile bg-white p-6 md:p-8">
            <span className="grid size-11 place-items-center rounded-full bg-mint text-green">
              <VideoOutline18 aria-hidden className="size-5" />
            </span>
            <h2 className="t-h3">Next check-ins</h2>
            <NextOpenings service="telehealth" />
            <p className="t-small text-muted">Sample times. You need to be in Oregon or Washington during the call.</p>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <SafetyNote title="Please do not wait for a video call" text="Chest pain, trouble breathing, one-sided weakness, heavy bleeding or a severe allergic reaction need 911. If you are thinking about harming yourself, call or text 988 at any hour." />
      </Section>
    </>
  );
}

function Fit({ title, items, good = false }: { title: string; items: string[]; good?: boolean }) {
  const Glyph = good ? CheckOutline18 : XmarkOutline18;
  return (
    <div className={`grid content-start gap-6 rounded-tile p-6 md:p-9 ${good ? "bg-mint" : "bg-cream"}`}>
      <h3 className="t-h3">{title}</h3>
      <ul className="grid gap-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <Glyph aria-hidden className={`mt-0.5 size-5 shrink-0 p-px ${good ? "text-green" : "text-faint"}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
