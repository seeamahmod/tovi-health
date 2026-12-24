import { Divider, Eyebrow } from "../components/ui";

const stats = [
  { value: "40 min", label: "Average length of a new-patient visit" },
  { value: "4.9/5", label: "From 2,300+ verified Google reviews" },
  { value: "96%", label: "Of patients seen within the same week" },
  { value: "6,800+", label: "Portland families under our care" },
];

export function Why() {
  return (
    <section data-section="03" aria-labelledby="why-title" className="section-y">
      <div className="wrap grid gap-14 lg:gap-22">
        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-20">
          <Eyebrow index="01">Why Tovi</Eyebrow>
          <h2 id="why-title" data-breathe className="t-statement max-w-[840px]">
            We built Tovi for the appointment you actually need — the one where a doctor has time to listen, explain your results and plan the next steps <em>with you, not for you.</em>
          </h2>
        </div>
        <Stats items={stats} />
      </div>
    </section>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      {items.map((stat) => (
        <li key={stat.label} className="flex flex-col gap-3 md:gap-4">
          <Divider />
          <strong data-count className="t-stat font-normal">
            {stat.value}
          </strong>
          <span className="text-muted">{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}
