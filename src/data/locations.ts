import type { ImageName } from "./images";

export type ClinicSlug = "pearl-district" | "sellwood";
/** Opening and closing time in minutes after midnight, Sunday first. null means closed. */
export type WeekHours = ([open: number, close: number] | null)[];

export type Clinic = {
  slug: ClinicSlug;
  /** Neighborhood name */
  area: string;
  name: string;
  image: ImageName;
  alt: string;
  address: string;
  hoursText: string;
  hours: WeekHours;
  phone: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  building: string;
  directions: { mode: string; text: string }[];
  amenities: string[];
};

const h = (n: number) => n * 60;

export const clinics: Clinic[] = [
  {
    slug: "pearl-district",
    area: "Pearl District",
    name: "Tovi Pearl District",
    image: "clinic-pearl-district",
    alt: "Pearl District clinic lobby with brick walls, tall windows and a curved oak front desk",
    address: "1124 NW 11th Ave, Portland, OR 97209",
    hoursText: "Mon–Fri 7am–7pm · Sat–Sun 9am–3pm",
    hours: [[h(9), h(15)], ...Array.from({ length: 5 }, (): [number, number] => [h(7), h(19)]), [h(9), h(15)]],
    phone: "(503) 555-0148",
    metaTitle: "Pearl District Family Doctor & Clinic, NW Portland",
    metaDescription: "Family medicine, women’s health and on-site lab at our Pearl District clinic in NW Portland. Open seven days, walk-ins before noon. Hours and directions.",
    intro: "A former warehouse with tall windows, a long oak desk and more plants than strictly necessary. This is our larger clinic, open every day of the week.",
    building: "Step-free entrance on NW 11th, elevator to all floors, and a quiet waiting nook to the left of the front desk.",
    directions: [
      { mode: "By streetcar", text: "The nearest stop is a short, level walk from the front door. Allow five minutes at an easy pace." },
      { mode: "By bike", text: "Free covered racks stand beside the entrance. Spare locks are kept at the front desk." },
      { mode: "By car", text: "Park on the street and bring your ticket or plate number. We validate two hours." },
    ],
    amenities: ["On-site lab and ECG", "Step-free entrance", "Lactation room", "Interpreter by phone"],
  },
  {
    slug: "sellwood",
    area: "Sellwood",
    name: "Tovi Sellwood",
    image: "clinic-sellwood",
    alt: "Sellwood clinic room with an arched window, terracotta floor and a nurse greeting an older patient",
    address: "8016 SE 13th Ave, Portland, OR 97202",
    hoursText: "Mon–Sat 8am–6pm · Sun closed",
    hours: [null, ...Array.from({ length: 6 }, (): [number, number] => [h(8), h(18)])],
    phone: "(503) 555-0162",
    metaTitle: "Sellwood Family Doctor & Pediatrics, SE Portland",
    metaDescription: "Pediatrics, family and internal medicine at our Sellwood clinic on SE 13th Ave in Portland. Open Monday to Saturday, 8am to 6pm. Hours and directions.",
    intro: "A bright corner building with an arched window and a living room where the waiting room should be. Most of our pediatric visits happen here.",
    building: "One level throughout, wide doors for strollers and wheelchairs, and a play corner away from the sick-visit rooms.",
    directions: [
      { mode: "By bus", text: "Several lines stop within a few blocks on SE 13th. The entrance faces the avenue." },
      { mode: "By bike", text: "There is free parking for bikes and cargo bikes by the side door, under cover." },
      { mode: "By car", text: "Street parking is usually easy before 10am. We validate two hours at the desk." },
    ],
    amenities: ["On-site lab", "Single-level building", "Play corner", "Interpreter by phone"],
  },
];

export const clinicBySlug = (slug?: string) => clinics.find((c) => c.slug === slug);
export const mainPhone = clinics[0].phone;
export const tel = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;
