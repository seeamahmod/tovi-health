import { useState } from "react";
import { PlusOutline18, CheckOutline18 } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { Button, ButtonLink, cx, Heading, Section, TextLink } from "../components/ui";
import { priceGroups, priceLabel, type Price } from "../data/prices";

const allPrices = priceGroups.flatMap((g) => g.items);

export function PricesPage() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id]);

  return (
    <>
      <PageIntro current="Prices" title="The price list," accent="all of it" lead="Tap what you expect to need and the estimate adds up beside the list. It is the same list the front desk uses." />
      <Section tone="white" label="Self-pay prices">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-14 desk:grid-cols-[1fr_400px] desk:gap-20">
          <div className="grid gap-16">
            {priceGroups.map((group) => (
              <fieldset key={group.id} id={group.id}>
                <legend className="t-h2 text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)]!">{group.title}</legend>
                <p className="t-body mt-3 mb-6">{group.text}</p>
                {group.items.map((item) => (
                  <PriceOption key={item.id} item={item} checked={picked.includes(item.id)} onToggle={() => toggle(item.id)} />
                ))}
              </fieldset>
            ))}
          </div>
          <Estimate picked={picked} clear={() => setPicked([])} />
        </div>
      </Section>
      <Section>
        <div className="grid gap-10 lg:gap-16">
          <Heading title="How paying" accent="works here" />
          <ol data-stagger className="grid gap-6 md:grid-cols-3">
            <Rule title="Before" text="We confirm the price or your plan’s estimated share when you book. If something changes, you hear it from us first." />
            <Rule title="During" text="If your doctor suggests a test that costs extra, they say the price out loud. You can say no, or not today." />
            <Rule title="After" text="Pay at the desk by card, check or HSA card, or split anything over $200 into three equal parts with no fee." />
          </ol>
          <TextLink to="/insurance" className="w-fit">Using insurance? Check your plan</TextLink>
        </div>
      </Section>
    </>
  );
}

function PriceOption({ item, checked, onToggle }: { item: Price; checked: boolean; onToggle: () => void }) {
  const Glyph = checked ? CheckOutline18 : PlusOutline18;
  return (
    <label className="group flex cursor-pointer items-center gap-4 border-t-2 border-line py-5 has-focus-visible:outline-2 has-focus-visible:outline-green md:gap-6">
      <input type="checkbox" checked={checked} onChange={onToggle} className="sr-only" />
      <span className={cx("grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ease-breath", checked ? "bg-green text-white" : "bg-sand group-hover:bg-mint")}>
        <Glyph aria-hidden className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="t-h4 block">{item.name}</span>
        <span className="t-small block text-muted">{item.note}</span>
      </span>
      <span className="shrink-0 text-2xl tracking-[-0.02em] text-green">{priceLabel(item)}</span>
    </label>
  );
}

function Estimate({ picked, clear }: { picked: string[]; clear: () => void }) {
  const items = allPrices.filter((p) => picked.includes(p.id));
  const total = items.reduce((sum, p) => sum + p.amount, 0);
  const from = items.some((p) => p.from);
  return (
    <div>
      <div className="grid gap-6 rounded-tile bg-mint p-6 md:p-8 lg:sticky lg:top-28">
        <h2 className="t-h3">Your visit estimate</h2>
        {items.length ? (
          <ul className="grid gap-3">
            {items.map((p) => (
              <li key={p.id} className="settle flex justify-between gap-4">
                <span>{p.name}</span>
                <span className="font-medium">{priceLabel(p)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="t-body">Nothing picked yet. A first visit with a basic lab panel is a common place to start.</p>
        )}
        <p aria-live="polite" className="flex items-baseline justify-between gap-4 border-t-2 border-green/15 pt-5">
          <span className="font-medium">Total</span>
          <span className="t-stat text-[clamp(2.25rem,2rem+1vw,3rem)]! text-green">
            {from && <span className="text-2xl">from </span>}${total}
          </span>
        </p>
        <ButtonLink to="/book">Book a visit</ButtonLink>
        {items.length > 0 && (
          <Button tone="light" arrow={false} onClick={clear}>
            Start over
          </Button>
        )}
        <p className="t-small text-muted">An estimate for people paying themselves. Sample prices for a concept clinic.</p>
      </div>
    </div>
  );
}

function Rule({ title, text }: { title: string; text: string }) {
  return (
    <li className="grid content-start gap-3 rounded-tile bg-white p-6 md:p-8">
      <h3 className="t-h3 font-serif text-[28px]! font-normal! text-green italic">{title}</h3>
      <p className="t-body">{text}</p>
    </li>
  );
}
