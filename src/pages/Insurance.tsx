import { useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { FilterPills, SelectField, TextField } from "../components/Fields";
import { CheckOutline18 } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { Heading, Section, Tag, TextLink } from "../components/ui";
import { insuranceTerms, plans, planTypes, type PlanType } from "../data/insurance";
import { stories } from "../data/stories";
import { BookingCta } from "../sections/BookingCta";

type State = "all" | "OR" | "WA";

export function InsurancePage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<PlanType | "">("");
  const [state, setState] = useState<State>("all");
  const found = plans.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()) && (!type || p.type === type) && (state === "all" || p.states.includes(state)));
  const reset = () => {
    setQuery("");
    setType("");
    setState("all");
  };

  return (
    <>
      <PageIntro current="Insurance" title="Is my plan" accent="on the list?" lead="Search by the name printed on your card. If it is here, we bill your plan directly and you pay only your share." />
      <Section tone="white" label="Plan checker" className="pt-14! lg:pt-20!">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-14 desk:gap-20">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="grid content-start gap-5 rounded-tile bg-cream p-6 lg:sticky lg:top-28 lg:self-start">
            <TextField type="search" name="plan" label="Plan name" value={query} onChange={setQuery} autoComplete="off" hint="For example Pinebridge or Summitline" />
            <SelectField name="type" label="Plan type" value={type} onChange={(v) => setType(v as PlanType | "")} options={[["", "Any type"], ...planTypes.map((t): [string, string] => [t, t])]} />
            <FilterPills
              label="State"
              value={state}
              onChange={setState}
              options={[
                { value: "all", label: "Both" },
                { value: "OR", label: "Oregon" },
                { value: "WA", label: "Washington" },
              ]}
            />
          </form>
          <div className="grid content-start gap-6">
            <p role="status" className="t-small font-medium text-muted">
              {found.length} of {plans.length} plans
            </p>
            {found.length ? (
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {found.map((plan) => (
                  <li key={plan.name} className="flex items-center gap-4 border-t-2 border-line py-4">
                    <CheckOutline18 aria-hidden className="size-5 shrink-0 text-green" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{plan.name}</span>
                      <span className="t-small block text-muted">{plan.states.map((s) => (s === "OR" ? "Oregon" : "Washington")).join(" & ")}</span>
                    </span>
                    <Tag tone="sand">{plan.type}</Tag>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="We do not see that plan" text="It may use a different name on the card. Call the front desk and we look it up with you, or see our self-pay prices." action="Show every plan" onAction={reset} />
            )}
            <p className="t-small text-muted">Plan names on this page are invented for a concept clinic.</p>
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-10 lg:gap-16">
          <Heading title="Four words that" accent="explain most bills" />
          <dl data-stagger className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {insuranceTerms.map((item) => (
              <div key={item.term} className="grid content-start gap-3 border-t-2 border-line pt-5">
                <dt className="font-serif text-[32px] leading-9 text-green italic">{item.term}</dt>
                <dd className="t-body">{item.text}</dd>
              </div>
            ))}
          </dl>
          <TextLink to="/prices" className="w-fit">Compare with self-pay prices</TextLink>
        </div>
      </Section>
      <BookingCta photo={stories[3]} eyebrow="Covered?" title={<>Name your plan <em>when you book</em></>} text="We check coverage before you arrive and tell you what your share is likely to be." />
    </>
  );
}
