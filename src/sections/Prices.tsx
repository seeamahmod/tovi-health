import { PriceRows } from "../components/PriceRows";
import { ButtonLink, CheckLine, Eyebrow } from "../components/ui";
import { homePrices } from "../data/prices";

export function Prices() {
  return (
    <section data-section="07" aria-labelledby="prices-title" className="section-y">
      <div className="wrap grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-14 desk:grid-cols-[440px_1fr] desk:gap-20">
        <div className="grid content-start gap-6">
          <Eyebrow index="05">Self-pay prices</Eyebrow>
          <h2 id="prices-title" data-breathe className="t-h2 max-w-[440px]">
            Clear self-pay prices, <em>no surprise bills</em>
          </h2>
          <p className="t-body max-w-[560px]">Uninsured, on a high-deductible plan or simply prefer to know upfront? This is what you pay at the desk in Portland — labs included where noted.</p>
          <div className="grid justify-items-start gap-5 lg:pt-2">
            <ButtonLink to="/prices">See the full price list</ButtonLink>
            <CheckLine className="text-muted">We also bill 20+ insurance plans directly</CheckLine>
          </div>
        </div>
        <div data-reveal>
          <PriceRows items={homePrices} />
        </div>
      </div>
    </section>
  );
}
