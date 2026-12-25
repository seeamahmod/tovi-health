import { useState } from "react";
import { FilterPills } from "../components/Fields";
import { GuideCard, GuideMeta } from "../components/GuideCard";
import { PageIntro } from "../components/PageIntro";
import { SafetyNote } from "../components/SafetyNote";
import { ButtonLink, Photo, Section, TextLink } from "../components/ui";
import { guides, guideTopics, type GuideTopic } from "../data/guides";

export function GuidesPage() {
  const [topic, setTopic] = useState<GuideTopic | "All">("All");
  const [featured, ...rest] = guides;
  const shown = topic === "All" ? rest : guides.filter((g) => g.topic === topic);

  return (
    <>
      <PageIntro current="Health guides" title="Things we explain" accent="every single week" lead="Short, calm answers to common questions, written for the kitchen table. They help you prepare. They do not replace a visit." />
      <div className="wrap">
        <article className="grid overflow-hidden rounded-panel bg-white lg:grid-cols-2">
          <Photo name={featured.image} alt={featured.alt} sizes="(width >= 1024px) 660px, 100vw" parallax={0.9} priority className="aspect-[4/3] lg:aspect-auto lg:min-h-[480px]" />
          <div className="grid content-center justify-items-start gap-5 p-6 md:p-10 lg:p-16">
            <GuideMeta guide={featured} />
            <h2 className="t-h2 text-[clamp(1.875rem,1.5rem+1.6vw,2.75rem)]!">{featured.title}</h2>
            <p className="t-body">{featured.excerpt}</p>
            <ButtonLink to={`/guides/${featured.slug}`} className="mt-2">
              Read the guide
            </ButtonLink>
          </div>
        </article>
      </div>
      <Section>
        <div className="grid gap-10 lg:gap-14">
          <FilterPills label="Topic" value={topic} onChange={setTopic} options={["All" as const, ...guideTopics].map((t) => ({ value: t, label: t }))} />
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((guide) => (
              <li key={guide.slug} className="settle">
                <GuideCard guide={guide} />
              </li>
            ))}
            {topic === "All" && (
              <li className="grid content-between justify-items-start gap-10 rounded-tile bg-mint p-6 md:p-8 lg:col-span-2">
                <p className="t-h3">Is there something you wish a doctor would explain slowly?</p>
                <TextLink to="/contact">Suggest a guide</TextLink>
              </li>
            )}
          </ul>
          <SafetyNote title="Reading this because something feels wrong now?" text="Stop here and call. For an emergency dial 911. For anything else that worries you today, our front desk can put you through to a clinician during opening hours." />
        </div>
      </Section>
    </>
  );
}
