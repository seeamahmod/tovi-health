export type PlanType = "PPO" | "HMO" | "Medicare Advantage" | "EPO";
export type Plan = { name: string; type: PlanType; states: ("OR" | "WA")[] };

/** Fictional plan names, in line with the logos in the design. */
export const plans: Plan[] = [
  { name: "Cascadia Mutual Choice", type: "PPO", states: ["OR", "WA"] },
  { name: "Cascadia Mutual Senior", type: "Medicare Advantage", states: ["OR", "WA"] },
  { name: "Cascadia Mutual Local", type: "HMO", states: ["OR"] },
  { name: "Pinebridge Open", type: "PPO", states: ["OR", "WA"] },
  { name: "Pinebridge Family", type: "EPO", states: ["OR"] },
  { name: "Pinebridge 65", type: "Medicare Advantage", states: ["OR"] },
  { name: "Willamette Care Network", type: "HMO", states: ["OR"] },
  { name: "Willamette Care Plus", type: "PPO", states: ["OR"] },
  { name: "Willamette Care Advantage", type: "Medicare Advantage", states: ["OR"] },
  { name: "evergreen plan Everyday", type: "PPO", states: ["WA"] },
  { name: "evergreen plan Connect", type: "EPO", states: ["OR", "WA"] },
  { name: "evergreen plan Silver Years", type: "Medicare Advantage", states: ["WA"] },
  { name: "Summitline Select", type: "PPO", states: ["OR", "WA"] },
  { name: "Summitline Value", type: "HMO", states: ["WA"] },
  { name: "Summitline Medicare", type: "Medicare Advantage", states: ["OR", "WA"] },
  { name: "Deschutes Employers PPO", type: "PPO", states: ["OR"] },
  { name: "Alder & Oak Group", type: "PPO", states: ["OR", "WA"] },
  { name: "Tidewater Teachers", type: "EPO", states: ["OR"] },
  { name: "Rosewood Community", type: "HMO", states: ["OR"] },
  { name: "North Sound Trades", type: "PPO", states: ["WA"] },
  { name: "Bridgetown Freelancers", type: "EPO", states: ["OR"] },
  { name: "Mount Tabor Benefit", type: "PPO", states: ["OR"] },
];

export const planTypes: PlanType[] = ["PPO", "HMO", "EPO", "Medicare Advantage"];

/** Wordmarks in the home page strip, styled as drawn. */
export const planMarks: { name: string; className: string }[] = [
  { name: "Cascadia Mutual", className: "text-[22px] font-semibold tracking-[-0.02em]" },
  { name: "Pinebridge", className: "font-serif text-[28px]" },
  { name: "Willamette Care", className: "text-[22px] font-semibold tracking-[-0.02em]" },
  { name: "evergreen plan", className: "text-[22px] font-medium tracking-[-0.02em]" },
  { name: "Summitline", className: "font-serif text-[28px]" },
];

export const insuranceTerms = [
  { term: "Copay", text: "A set amount you pay at the visit. Your plan pays the rest." },
  { term: "Deductible", text: "What you pay each year before your plan starts sharing costs." },
  { term: "Coinsurance", text: "Your share of the cost after the deductible, shown as a percentage." },
  { term: "In-network", text: "We have agreed prices with your plan, so your share is lower and predictable." },
];
