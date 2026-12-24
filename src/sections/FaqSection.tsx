import { Accordion } from "../components/Accordion";
import { Eyebrow, TextLink } from "../components/ui";
import { homeFaqs } from "../data/faqs";
import { mainPhone, tel } from "../data/locations";

export function FaqSection() {
  return (
    <section data-section="10" aria-labelledby="faq-title" className="section-y">
      <div className="wrap grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-14 desk:grid-cols-[440px_1fr] desk:gap-20">
        <div className="grid content-start gap-6">
          <Eyebrow index="08">FAQ</Eyebrow>
          <h2 id="faq-title" data-breathe className="t-h2 max-w-[440px]">
            Questions patients ask <em>before their first visit</em>
          </h2>
          <HelpCard />
        </div>
        <div data-reveal>
          <Accordion items={homeFaqs} />
        </div>
      </div>
    </section>
  );
}

export function HelpCard() {
  return (
    <div className="grid justify-items-start gap-3 rounded-tile bg-white p-6 lg:p-7">
      <p className="t-h4">Still have a question?</p>
      <p className="t-body">Our Portland front desk picks up from 7am to 7pm on weekdays and 9am to 3pm on weekends.</p>
      <TextLink to={tel(mainPhone)}>Call {mainPhone}</TextLink>
    </div>
  );
}
