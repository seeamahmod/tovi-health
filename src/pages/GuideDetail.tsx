import { useParams } from "react-router-dom";
import { GuideCard, GuideMeta } from "../components/GuideCard";
import { PageIntro } from "../components/PageIntro";
import { SafetyNote } from "../components/SafetyNote";
import { ButtonLink, Heading, Photo, Section } from "../components/ui";
import { image } from "../data/images";
import { anchorId, guideBySlug, guides } from "../data/guides";
import { serviceBySlug } from "../data/services";
import { NotFound } from "./NotFound";

export function GuideDetail() {
  const guide = guideBySlug(useParams().slug);
  if (!guide) return <NotFound />;
  const service = serviceBySlug(guide.service)!;
  const at = guides.indexOf(guide);
  const { width, height } = image(guide.image);
  const tall = height > width; // upright photos get a narrower frame, so faces stay whole
  const more = [1, 2, 3].map((n) => guides[(at + n) % guides.length]);

  return (
    <>
      <PageIntro current={guide.topic} trail={[{ label: "Health guides", to: "/guides" }]} title={guide.title} lead={guide.excerpt}>
        <GuideMeta guide={guide} />
      </PageIntro>
      <div className="wrap">
        <Photo name={guide.image} alt={guide.alt} sizes="(width >= 1366px) 1320px, 100vw" parallax={0.88} priority className={`rounded-tile md:rounded-panel ${tall ? "mx-auto aspect-[4/3] max-w-[860px] md:aspect-[8/5]" : "h-[clamp(240px,42vw,540px)]"}`} imgClassName="object-[50%_35%]" />
      </div>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,720px)] lg:justify-between lg:gap-14 desk:grid-cols-[280px_minmax(0,720px)_200px]">
          <nav aria-label="On this page" className="self-start rounded-tile bg-white p-5 lg:sticky lg:top-28 lg:bg-transparent lg:p-0">
            <p className="t-label pb-3 text-faint">On this page</p>
            <ul>
              {guide.blocks.map((block) => (
                <li key={block.heading}>
                  <a href={`#${anchorId(block.heading)}`} className="block py-2 text-muted transition-colors duration-500 hover:text-green">
                    {block.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-12">
            <article className="article">
              {guide.blocks.map((block) => (
                <section key={block.heading}>
                  <h2 id={anchorId(block.heading)} className={block === guide.blocks[0] ? "mt-0!" : "mt-14!"}>
                    {block.heading}
                  </h2>
                  {block.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                  {block.list && (
                    <ul>
                      {block.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {block.after && <p>{block.after}</p>}
                </section>
              ))}
            </article>
            <SafetyNote title="When to get help" text={guide.getHelp} />
            <div className="grid justify-items-start gap-5 border-t-2 border-line pt-8">
              <p className="t-body">This guide is general information. It cannot diagnose you, and it does not know your history. Please talk to a clinician about your own situation.</p>
              <ButtonLink to={`/services/${service.slug}`} tone="secondary">
                About {service.name.toLowerCase().replace(/checks$/, "check")} visits
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Keep" accent="reading" />
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((g) => (
              <li key={g.slug}>
                <GuideCard guide={g} />
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
