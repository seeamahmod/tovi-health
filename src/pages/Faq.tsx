import { useState } from "react";
import { Accordion } from "../components/Accordion";
import { EmptyState } from "../components/EmptyState";
import { TextField } from "../components/Fields";
import { PageIntro } from "../components/PageIntro";
import { Section } from "../components/ui";
import { faqGroups } from "../data/faqs";
import { HelpCard } from "../sections/FaqSection";

export function FaqPage() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const groups = faqGroups.map((g) => ({ ...g, items: g.items.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(needle)) })).filter((g) => g.items.length);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageIntro
        current="FAQ"
        title="Ask away,"
        accent="we have heard it before"
        lead="Insurance, bookings, results and records. Type a word, or browse by topic."
        aside={
          <form role="search" onSubmit={(e) => e.preventDefault()} className="lg:w-[400px]">
            <TextField type="search" name="question" label="Search the answers" value={query} onChange={setQuery} autoComplete="off" hint={needle ? `${count} ${count === 1 ? "answer" : "answers"} found` : "Try “refill”, “walk in” or “records”"} />
          </form>
        }
      />
      <Section tone="white" label="Questions and answers" className="pt-14! lg:pt-20!">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-14 desk:grid-cols-[340px_1fr] desk:gap-20">
          <div className="max-lg:order-last">
            <div className="grid gap-8 lg:sticky lg:top-28">
              <nav aria-label="Topics" className="max-lg:hidden">
                <ul>
                  {groups.map((g) => (
                    <li key={g.id}>
                      <a href={`#${g.id}`} className="block py-2.5 font-medium transition-colors duration-500 hover:text-green">
                        {g.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="rounded-tile border-2 border-line">
                <HelpCard />
              </div>
            </div>
          </div>
          <div className="grid content-start gap-14">
            {groups.map((group, i) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="grid gap-6">
                <h2 id={`${group.id}-title`} className="t-title">
                  {group.title}
                </h2>
                <Accordion key={needle} items={group.items} tone="cream" startOpen={i === 0} />
              </section>
            ))}
            {!groups.length && <EmptyState title={`Nothing about “${query.trim()}”`} text="Try a shorter word, or call us. If enough people ask, it ends up on this page." action="Clear the search" onAction={() => setQuery("")} />}
          </div>
        </div>
      </Section>
    </>
  );
}
