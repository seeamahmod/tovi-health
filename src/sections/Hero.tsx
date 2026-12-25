import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { image } from "../data/images";
import { clinics, type ClinicSlug } from "../data/locations";
import { services, type ServiceSlug } from "../data/services";
import { useClientValue } from "../lib/hooks";
import { findOpenings, formatSlot, slotId } from "../lib/openings";
import { CalendarOutline18, PinOutline18, StethoscopeOutline24 } from "../components/icons";
import { Button, Photo, Stars, type Icon } from "../components/ui";

export function Hero() {
  return (
    <section data-section="01" aria-labelledby="hero-title" className="pt-28 pb-16 md:pt-32 lg:pt-37 lg:pb-24">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 desk:gap-20">
          <div className="grid gap-6 md:gap-7 lg:max-w-[780px]">
            <p className="t-small inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 font-medium">
              <span className="live-dot shrink-0 text-live" />
              Accepting new patients in Pearl District & Sellwood
            </p>
            <h1 id="hero-title" data-breathe className="t-display lg:text-[clamp(3.75rem,5.84vw,5.25rem)]">
              Portland family doctors who give you <em>unhurried time.</em>
            </h1>
          </div>
          <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-center lg:w-[340px] lg:shrink-0 lg:grid-cols-1">
            <p className="t-lead">Primary care, pediatrics and same-week diagnostics for the whole family — with 40-minute visits, clear self-pay prices and a doctor who remembers your name.</p>
            <Rating />
          </div>
        </div>
        <div className="relative mt-10 md:mt-14 lg:mt-18">
          <Photo
            name="hero"
            alt="Family doctor in green scrubs talking with an older patient at a wooden table beside a tall window"
            sizes="(width >= 1366px) 1320px, 100vw"
            parallax={0.85}
            priority
            className="aspect-[4/3] rounded-tile sm:aspect-auto sm:h-[clamp(380px,62vw,620px)] md:rounded-panel"
            imgClassName="max-sm:object-[72%_50%]"
          />
          <div className="relative z-10 mx-3 -mt-16 md:mx-6 md:-mt-26 lg:absolute lg:inset-x-6 lg:bottom-6 lg:m-0">
            <BookingBar />
          </div>
        </div>
      </div>
    </section>
  );
}

function Rating() {
  return (
    <div className="flex items-center gap-3.5">
      <span className="flex -space-x-3">
        {(["avatar-1", "avatar-2", "avatar-3"] as const).map((name) => (
          <img key={name} {...image(name)} alt="" className="size-10 rounded-full border-2 border-cream object-cover" />
        ))}
      </span>
      <span className="grid gap-0.5">
        <Stars size={14} className="text-green" />
        <span className="t-small font-medium">4.9 from 2,300+ Google reviews</span>
      </span>
    </div>
  );
}

/** Quick picker. The choices travel to the booking page in the URL. */
function BookingBar() {
  const navigate = useNavigate();
  const ready = useClientValue(() => true);
  const [service, setService] = useState<ServiceSlug>("family-medicine");
  const [clinicSlug, setClinic] = useState<ClinicSlug>("pearl-district");
  const [slot, setSlot] = useState("");

  const openings = useMemo(() => {
    if (!ready) return [];
    const clinic = clinics.find((c) => c.slug === clinicSlug)!;
    return findOpenings({ clinic, service, days: 5 }).flatMap((day) => day.slots.slice(0, 2));
  }, [ready, service, clinicSlug]);
  const selected = openings.some((o) => slotId(o) === slot) ? slot : openings[0] ? slotId(openings[0]) : "";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({ visit: service, clinic: clinicSlug });
    if (selected) query.set("time", selected);
    navigate(`/book?${query}`);
  };

  return (
    <form data-parallax="1.04" aria-label="Find a same-week visit" onSubmit={submit} className="grid gap-2 rounded-tile bg-white p-3 shadow-bar md:grid-cols-2 lg:flex lg:items-center">
      <BarField label="Visit type" icon={StethoscopeOutline24} value={service} onChange={(v) => setService(v as ServiceSlug)} options={services.map((s) => [s.slug, s.name])} />
      <BarRule />
      <BarField label="Clinic" icon={PinOutline18} value={clinicSlug} onChange={(v) => setClinic(v as ClinicSlug)} options={clinics.map((c) => [c.slug, c.area])} />
      <BarRule />
      <BarField
        label="Earliest opening"
        icon={CalendarOutline18}
        value={selected}
        onChange={setSlot}
        options={openings.length ? openings.map((o) => [slotId(o), formatSlot(o)]) : [["", "This week"]]}
      />
      <Button type="submit" className="w-full lg:w-auto lg:shrink-0">
        Find a same-week visit
      </Button>
    </form>
  );
}

const BarRule = () => <span aria-hidden className="hidden h-10 w-0.5 shrink-0 bg-line lg:block" />;

type BarFieldProps = { label: string; icon: Icon; value: string; onChange: (value: string) => void; options: [value: string, text: string][] };

function BarField({ label, icon: Glyph, value, onChange, options }: BarFieldProps) {
  return (
    <label className="relative flex min-w-0 items-center gap-3.5 rounded-xl px-3 py-2 transition-colors duration-500 ease-breath hover:bg-cream has-focus-visible:bg-cream lg:flex-1">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-green">
        <Glyph aria-hidden strokeWidth={Glyph === StethoscopeOutline24 ? 1.7 : 1.5} className="size-[19px]" />
      </span>
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="text-xs leading-4 font-medium tracking-[0.06em] text-faint uppercase">{label}</span>
        <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full cursor-pointer appearance-none truncate bg-transparent font-medium outline-none">
          {options.map(([id, text]) => (
            <option key={id} value={id}>
              {text}
            </option>
          ))}
        </select>
      </span>
    </label>
  );
}
