import { HeartPulseOutline18 } from "./icons";

/** Where to go when a clinic visit is the wrong answer. */
export function SafetyNote({ title = "When a visit is not enough", text }: { title?: string; text: string }) {
  return (
    <aside aria-label={title} className="flex flex-col gap-4 rounded-tile bg-green p-6 text-white md:flex-row md:gap-6 md:p-8">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 text-mint">
        <HeartPulseOutline18 aria-hidden className="size-5" />
      </span>
      <div className="grid gap-2">
        <p className="t-h4">{title}</p>
        <p className="max-w-[760px] leading-[26px] text-mint">{text}</p>
      </div>
    </aside>
  );
}
