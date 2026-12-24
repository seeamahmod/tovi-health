import { useLocation } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { Section, TextLink } from "../components/ui";
import { legalByPath } from "../data/legal";
import { legalNav } from "../data/nav";

export function LegalPage() {
  const page = legalByPath(useLocation().pathname.replace(/\/+$/, ""));
  return (
    <>
      <PageIntro current={legalNav.find((l) => l.to === page.path)!.label} title={page.title} lead={page.intro} />
      <Section tone="white" className="pt-14! lg:pt-20!">
        <div className="grid gap-12 lg:grid-cols-[280px_minmax(0,760px)] lg:gap-20">
          <nav aria-label="Legal pages" className="self-start max-lg:order-last lg:sticky lg:top-28">
            <ul className="grid gap-3">
              {legalNav
                .filter((l) => l.to !== page.path)
                .map((l) => (
                  <li key={l.to}>
                    <TextLink to={l.to}>{l.label}</TextLink>
                  </li>
                ))}
            </ul>
          </nav>
          <div className="article">
            {page.sections.map((section, i) => (
              <section key={section.heading}>
                <h2 className={i ? "mt-14!" : "mt-0!"}>{section.heading}</h2>
                {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
