import { useState } from "react";
import { Collapse } from "../components/Accordion";
import { MinusOutline18, PlusOutline18 } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { ButtonLink, CheckList, cx, Heading, Photo, Section, Tag } from "../components/ui";
import { jobs, type Job } from "../data/careers";

const perks = [
  { title: "Charting inside working hours", text: "Notes are part of the visit, so they get their own time in the calendar." },
  { title: "Lunch, away from a screen", text: "Both clinics stop booking for an hour. The kitchen in Sellwood has the better view." },
  { title: "Four weeks off, properly off", text: "Your panel is covered while you are away, and nobody will text you." },
  { title: "A budget to learn", text: "Courses, conferences or a day shadowing someone whose work you admire." },
];

export function CareersPage() {
  const [open, setOpen] = useState(jobs[0].id);
  return (
    <>
      <PageIntro
        current="Careers"
        title="Good work,"
        accent="at a human pace"
        lead="If you became a clinician or joined a front desk because you like people, you should get to spend time with them."
        aside={<Photo name="careers-nurse" alt="Smiling nurse in blue scrubs with a stethoscope around her neck" sizes="(width >= 1024px) 420px, 100vw" priority className="aspect-[4/3] rounded-panel lg:aspect-[7/8] lg:w-[380px] desk:w-[420px]" imgClassName="object-[50%_25%]" />}
      />
      <Section tone="white">
        <div className="grid gap-10 lg:gap-16">
          <Heading title="What the job" accent="gives back" />
          <ul data-stagger className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk) => (
              <li key={perk.title} className="grid content-start gap-3 border-t-2 border-line pt-5">
                <h3 className="t-h4">{perk.title}</h3>
                <p className="t-body">{perk.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section>
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Sample" accent="roles" text="Tovi is a concept, so these are examples of how we would write a job post. No real position is open." />
          <ul className="grid gap-3">
            {jobs.map((job) => (
              <JobRow key={job.id} job={job} open={open === job.id} toggle={() => setOpen(open === job.id ? "" : job.id)} />
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

function JobRow({ job, open, toggle }: { job: Job; open: boolean; toggle: () => void }) {
  const Glyph = open ? MinusOutline18 : PlusOutline18;
  return (
    <li className="rounded-tile bg-white px-5 py-5 md:px-9 md:py-7">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={job.id} onClick={toggle} className="group flex w-full items-center gap-4 text-left md:gap-8">
          <span className="t-service min-w-0 flex-1">{job.title}</span>
          <span className="t-small w-60 shrink-0 text-muted max-lg:hidden">
            {job.clinic} · {job.hours}
          </span>
          <span className="w-24 shrink-0 max-sm:hidden">
            <Tag>{job.team}</Tag>
          </span>
          <span className={cx("grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ease-breath", open ? "bg-green text-white" : "bg-sand group-hover:bg-mint")}>
            <Glyph aria-hidden className="size-5" />
          </span>
        </button>
      </h3>
      <Collapse open={open} id={job.id}>
        <div className="grid gap-8 pt-6">
          <div className="grid gap-2">
            <p className="t-small font-medium text-green lg:hidden">
              {job.clinic} · {job.hours}
            </p>
            <p className="t-lead max-w-[640px]">{job.text}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="grid content-start gap-4">
              <h4 className="t-label text-faint">You will</h4>
              <CheckList items={job.tasks} />
            </div>
            <div className="grid content-start gap-4">
              <h4 className="t-label text-faint">You bring</h4>
              <CheckList items={job.bring} />
            </div>
          </div>
          <ButtonLink to="/contact?topic=careers" className="w-fit">
            Say hello
          </ButtonLink>
        </div>
      </Collapse>
    </li>
  );
}
