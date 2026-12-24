import { priceLabel, type Price } from "../data/prices";
import { cx } from "./ui";

export function PriceRows({ items }: { items: Price[] }) {
  return (
    <dl className="rounded-tile bg-white px-5 py-2 md:px-9">
      {items.map((item, i) => (
        <div key={item.id} className={cx("flex items-center justify-between gap-6 py-5 md:py-6", i > 0 && "border-t-2 border-line")}>
          <dt>
            <span className="t-h4 block">{item.name}</span>
            <span className="t-small mt-1 block text-faint">{item.note}</span>
          </dt>
          <dd className="shrink-0 text-2xl leading-8 tracking-[-0.02em] text-green md:text-[28px]">{priceLabel(item)}</dd>
        </div>
      ))}
    </dl>
  );
}
