export type Price = { id: string; name: string; note: string; amount: number; from?: boolean };
export type PriceGroup = { id: string; title: string; text: string; items: Price[] };

export const priceLabel = (p: Pick<Price, "amount" | "from">) => `${p.from ? "from " : ""}$${p.amount}`;

export const priceGroups: PriceGroup[] = [
  {
    id: "visits",
    title: "Visits",
    text: "Time with a clinician, in person or by video. Skin and mental health visits cost the same as any other.",
    items: [
      { id: "new-patient", name: "New patient visit", note: "40 minutes · includes your care plan", amount: 140 },
      { id: "follow-up", name: "Follow-up visit", note: "20 minutes · in person", amount: 90 },
      { id: "physical", name: "Annual physical", note: "40 minutes · basic labs included", amount: 180 },
      { id: "sick", name: "Same-day sick visit", note: "Adults & kids · booked by noon", amount: 120 },
      { id: "telehealth", name: "Telehealth check-in", note: "16 minutes · video or phone", amount: 60 },
    ],
  },
  {
    id: "children",
    title: "Children",
    text: "Well-child checks and the paperwork that comes with them.",
    items: [
      { id: "well-child", name: "Well-child visit", note: "20 to 40 minutes · by age", amount: 110 },
      { id: "sports", name: "Sports or camp physical", note: "20 minutes · form included", amount: 65 },
      { id: "vaccine-visit", name: "Vaccine visit", note: "10 minutes · vaccine priced separately", amount: 25 },
    ],
  },
  {
    id: "lab",
    title: "Lab & diagnostics",
    text: "Drawn or done on site, on a clinician’s order.",
    items: [
      { id: "basic-lab", name: "Basic lab panel", note: "CBC, metabolic & lipid panel", amount: 38, from: true },
      { id: "thyroid", name: "Thyroid panel", note: "TSH and free T4", amount: 42 },
      { id: "a1c", name: "A1C", note: "Three-month blood sugar average", amount: 24 },
      { id: "rapid", name: "Rapid strep, flu or COVID-19 swab", note: "Per test · result before you leave", amount: 28 },
      { id: "ecg", name: "ECG", note: "10 minutes · read the same day", amount: 55 },
    ],
  },
  {
    id: "procedures",
    title: "Skin & minor procedures",
    text: "Added to a visit, and only after you have agreed to it.",
    items: [
      { id: "freezing", name: "Wart or skin tag freezing", note: "Up to three spots", amount: 60 },
      { id: "biopsy", name: "Skin biopsy", note: "Outside pathology lab bills separately", amount: 150, from: true },
      { id: "stitches", name: "Stitches for a small cut", note: "Removal visit included", amount: 130, from: true },
    ],
  },
];

const byId = (id: string) => priceGroups.flatMap((g) => g.items).find((p) => p.id === id)!;

/** The six rows on the home page, in the order of the design. */
export const homePrices = ["new-patient", "follow-up", "physical", "sick", "basic-lab", "telehealth"].map(byId);
