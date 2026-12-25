import { useState } from "react";
import { Link } from "react-router-dom";
import { Collapse } from "../components/Accordion";
import { ArrowLeftOutline18, ArrowRightOutline18 } from "../components/icons";
import { ArrowIcon, cx, Divider, Eyebrow, RoundButton, Tag, TextLink } from "../components/ui";
import { focusStyle, image } from "../data/images";
import { services } from "../data/services";

const OPEN_FIRST = 1;
/** Rows in view on desktop, as in the design. The arrows shift the list to its last rows. Phones and tablets list every row. */
const ROWS = 6;
const LAST_START = Math.max(0, services.length - ROWS);

export function Services() {
  const [open, setOpen] = useState(OPEN_FIRST);
  const [hovered, setHovered] = useState<number | null>(null);
  const [start, setStart] = useState(0);
  const showRows = (next: number) => {
    setStart(next);
    setHovered(null);
    setOpen(next ? ROWS : OPEN_FIRST);
  };
  const shown = hovered ?? (open < 0 ? OPEN_FIRST : open);

  return (
    <section data-section="04" aria-labelledby="services-title" className="section-y bg-white">
      <div className="wrap grid gap-10 lg:gap-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid gap-5 lg:max-w-[680px]">
            <Eyebrow index="02">Services</Eyebrow>
            <h2 id="services-title" data-breathe className="t-h2">
              Primary care, pediatrics & diagnostics in Portland, <em>under one roof</em>
            </h2>
          </div>
          <div data-reveal className="grid max-w-[560px] gap-5 lg:w-[360px] lg:shrink-0">
            <p className="t-body">One care team for every age — from a newborn’s first check-up to managing blood pressure at 70. Most visits are booked within the week, most labs are drawn on site.</p>
            <div className="flex items-center justify-between gap-6">
              <TextLink to="/services">Explore all services</TextLink>
              <div className="-my-3.5 hidden gap-3 lg:flex">
                <RoundButton icon={ArrowLeftOutline18} label="Previous services" tone={start ? "green" : "sand"} disabled={start === 0} onClick={() => showRows(0)} />
                <RoundButton icon={ArrowRightOutline18} label="More services" tone={start ? "sand" : "green"} disabled={start === LAST_START} onClick={() => showRows(LAST_START)} />
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-12 desk:gap-20">
          <ul className="min-w-0 flex-1" onPointerLeave={() => setHovered(null)}>
            {services.map((service, i) => (
              <li key={service.slug} className={cx((i < start || i >= start + ROWS) && "lg:hidden")} onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}>
                <Divider />
                <ServiceRow index={i} open={open === i} toggle={() => setOpen(open === i ? -1 : i)} />
              </li>
            ))}
            <li aria-hidden>
              <Divider />
            </li>
          </ul>
          <ServicePhotos shown={shown} />
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ index, open, toggle }: { index: number; open: boolean; toggle: () => void }) {
  const service = services[index];
  const id = `service-${service.slug}`;
  return (
    <div className="group/row py-5 lg:py-7">
      <div className="flex items-center gap-4 md:gap-6">
        <h3 className="min-w-0 flex-1">
          <button type="button" aria-expanded={open} aria-controls={id} onClick={toggle} className="flex min-h-11 w-full items-center gap-4 text-left md:gap-6">
            <span aria-hidden className="font-medium text-faint">
              0{index + 1}
            </span>
            <span className={cx("t-service transition-colors duration-500 ease-breath group-hover/row:text-green", open && "text-green")}>{service.title}</span>
          </button>
        </h3>
        <Link
          to={`/services/${service.slug}`}
          aria-label={`${service.name}: read more`}
          className={cx("group grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ease-breath", open ? "bg-green text-white hover:bg-green-deep" : "bg-sand hover:bg-mint")}
        >
          <ArrowIcon />
        </Link>
      </div>
      <Collapse open={open} id={id}>
        <div className="grid gap-5 pt-4 md:pr-17 md:pl-12">
          <Photo43 index={index} />
          <p className="t-body max-w-[524px]">{service.summary}</p>
          <ul className="flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <li key={tag}>
                <Tag className="px-3.5! py-2!">{tag}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </Collapse>
    </div>
  );
}

/** On phones and tablets the photo sits inside the open row. */
function Photo43({ index }: { index: number }) {
  const { image: name, alt } = services[index];
  return <img {...image(name)} style={focusStyle(name)} alt={alt} sizes="(width >= 768px) 600px, 100vw" loading="lazy" decoding="async" className="aspect-4/3 w-full rounded-tile object-cover object-[50%_25%] lg:hidden" />;
}

/** Sticky photo. A new one opens from the centre like a slow breath in. */
function ServicePhotos({ shown }: { shown: number }) {
  return (
    <div className="hidden w-[420px] shrink-0 lg:block desk:w-[480px]">
      <div className="sticky top-28 h-[640px] overflow-hidden rounded-tile bg-sand">
        {services.map((service, i) => (
          <img
            key={service.slug}
            {...image(service.image)}
            style={focusStyle(service.image)}
            alt={i === shown ? service.alt : ""}
            sizes="480px"
            loading="lazy"
            decoding="async"
            className={cx(
              "absolute inset-0 size-full object-cover transition-[clip-path,scale] ease-breath",
              i === shown ? "z-10 scale-100 [clip-path:circle(75%_at_50%_50%)] duration-[1400ms]" : "scale-105 [clip-path:circle(0%_at_50%_50%)] delay-[1400ms] duration-0",
            )}
          />
        ))}
      </div>
    </div>
  );
}
