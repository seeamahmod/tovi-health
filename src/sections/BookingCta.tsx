import type { ImageName } from "../data/images";
import { ButtonLink, CheckLine, cx, Eyebrow, Photo } from "../components/ui";
import { mainPhone, tel } from "../data/locations";

type Props = { index?: string; eyebrow?: string; title?: React.ReactNode; text?: string; to?: string; photo?: { image: ImageName; alt: string } };

const family = { image: "cta-family", alt: "Father holding a laughing toddler outside the clinic entrance" } as const;

/** Closing card on the home page. Inner pages reuse it with their own words. */
export function BookingCta({
  index,
  eyebrow = "Book today",
  title = (
    <>
      Book a <em>same-week visit</em> with a Portland family doctor
    </>
  ),
  text = "New patients of every age are welcome. Pick a time online in two minutes — no referral, no waiting room marathon.",
  to = "/book",
  photo = family,
}: Props) {
  return (
    <section data-section={index ? "11" : undefined} aria-labelledby="cta-title" className="section-y">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-panel bg-mint lg:grid-cols-[1fr_400px] desk:grid-cols-[1fr_480px]">
          <div className="grid content-center gap-6 p-6 md:p-12 lg:gap-7 lg:p-16">
            <Eyebrow index={index}>{eyebrow}</Eyebrow>
            <h2 id="cta-title" data-breathe className={cx("t-h2 max-w-[592px]", !index && "text-balance")}>
              {title}
            </h2>
            <p className="t-lead max-w-[592px]">{text}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink to={to}>Book a visit</ButtonLink>
              <ButtonLink to={tel(mainPhone)} tone="light">
                Call {mainPhone}
              </ButtonLink>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <CheckLine>No referral needed</CheckLine>
              <CheckLine>Kids & adults</CheckLine>
              <CheckLine>20+ insurance plans</CheckLine>
            </div>
          </div>
          <Photo
            name={photo.image}
            alt={photo.alt}
            sizes="(width >= 1024px) 480px, 100vw"
            parallax={0.85}
            className="aspect-square max-lg:order-first md:max-lg:aspect-video lg:aspect-auto"
            imgClassName="max-lg:object-[50%_25%]"
          />
        </div>
      </div>
    </section>
  );
}
