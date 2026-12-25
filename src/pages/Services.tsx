import { PageIntro } from "../components/PageIntro";
import { ClockOutline18 } from "../components/icons";
import { ButtonLink, CheckList, cx, Photo, Section, TextLink } from "../components/ui";
import { services } from "../data/services";
import { BookingCta } from "../sections/BookingCta";

export function ServicesPage() {
  return (
    <>
      <PageIntro
        current="Services"
        title="Eight services,"
        accent="one team that talks to each other"
        lead="Most visits at Tovi touch more than one of these. Pick the closest match and we sort out the rest when you arrive."
        aside={
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:w-[340px] lg:grid-cols-1">
            {services.map((s) => (
              <li key={s.slug} className="border-t-2 border-line">
                <a href={`#${s.slug}`} className="block py-3 font-medium transition-colors duration-500 hover:text-green">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        }
      />
      <Section tone="white">
        <div className="grid gap-20 lg:gap-30">
          {services.map((service, i) => (
            <article key={service.slug} id={service.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
              <Photo name={service.image} alt={service.alt} sizes="(width >= 1024px) 620px, 100vw" parallax={0.9} className={cx("aspect-[4/3] rounded-tile lg:aspect-[31/26]", i % 2 === 1 && "lg:order-last")} imgClassName="object-[50%_30%]" />
              <div className="grid justify-items-start gap-5">
                <p className="font-medium text-faint">0{i + 1}</p>
                <h2 data-breathe className="t-h2 max-w-[520px] text-[clamp(2rem,1.6rem+1.6vw,2.75rem)]!">
                  {service.title}
                </h2>
                <p className="t-body max-w-[520px]">{service.intro}</p>
                <CheckList items={service.covers.map((c) => c.title)} className="sm:grid-cols-2 sm:gap-x-8" />
                <p className="t-small flex items-center gap-2 font-medium text-green">
                  <ClockOutline18 aria-hidden className="size-5 p-px" />
                  {service.duration} · {service.price}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <ButtonLink to={`/services/${service.slug}`} tone="secondary">
                    {service.name} in detail
                  </ButtonLink>
                  <TextLink to={`/book?visit=${service.slug}`}>Book this visit</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <BookingCta eyebrow="Not sure which one?" title={<>Tell us what is going on, <em>we find the right room</em></>} text="Choose family medicine if nothing else fits. Your doctor can bring in a colleague during the same visit." />
    </>
  );
}
