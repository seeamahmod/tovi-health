import { useId, useState } from "react";
import type { Faq } from "../data/faqs";
import { MinusOutline18, PlusOutline18 } from "./icons";
import { cx } from "./ui";

/** Height eases open with a grid row, so the closed text stays in the HTML for search engines. */
export function Collapse({ open, id, className, children }: { open: boolean; id: string; className?: string; children: React.ReactNode }) {
  return (
    <div id={id} inert={!open} className={cx("grid transition-[grid-template-rows] duration-700 ease-breath", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]", className)}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

export function Accordion({ items, tone = "white", startOpen = true, level: Heading = "h3" }: { items: Faq[]; tone?: "white" | "cream"; startOpen?: boolean; level?: "h2" | "h3" }) {
  const [open, setOpen] = useState(startOpen ? 0 : -1);
  const base = useId();
  return (
    <div className="grid gap-3">
      {items.map((item, i) => {
        const active = i === open;
        const Glyph = active ? MinusOutline18 : PlusOutline18;
        return (
          <div key={item.q} className={cx("rounded-tile px-5 py-4 md:px-7 md:py-6", tone === "white" ? "bg-white" : "bg-cream")}>
            <Heading>
              <button type="button" aria-expanded={active} aria-controls={`${base}-${i}`} onClick={() => setOpen(active ? -1 : i)} className="group flex w-full items-center gap-4 text-left md:gap-6">
                <span className="t-h4 flex-1 max-md:text-lg max-md:leading-6">{item.q}</span>
                <span className={cx("grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ease-breath", active ? "bg-green text-white" : "bg-sand group-hover:bg-mint")}>
                  <Glyph aria-hidden className="size-5" />
                </span>
              </button>
            </Heading>
            <Collapse open={active} id={`${base}-${i}`}>
              <p className="t-body max-w-[624px] pt-3">{item.a}</p>
            </Collapse>
          </div>
        );
      })}
    </div>
  );
}
