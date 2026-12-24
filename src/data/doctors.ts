import type { ImageName } from "./images";
import type { ClinicSlug } from "./locations";
import type { ServiceSlug } from "./services";

export type DoctorSlug = "priya-raman" | "marcus-ellery" | "nora-whitfield" | "daniel-cho";

export type Doctor = {
  slug: DoctorSlug;
  name: string;
  /** Name without title and degree, for running text */
  short: string;
  specialty: string;
  image: ImageName;
  alt: string;
  languages: string[];
  accepting: boolean;
  status: string;
  /** Home clinic shown on cards */
  clinic: ClinicSlug;
  /** Weekdays at each clinic, 0 = Sunday */
  days: Partial<Record<ClinicSlug, number[]>>;
  services: ServiceSlug[];
  metaTitle: string;
  metaDescription: string;
  lead: string;
  bio: string[];
  focus: string[];
  askAbout: string;
  offDuty: string;
};

export const doctors: Doctor[] = [
  {
    slug: "priya-raman",
    name: "Dr. Priya Raman, MD",
    short: "Dr. Raman",
    specialty: "Family Medicine",
    image: "doctor-priya-raman",
    alt: "Dr. Priya Raman in a white coat with a stethoscope",
    languages: ["English", "Tamil"],
    accepting: true,
    status: "Accepting new patients",
    clinic: "pearl-district",
    days: { "pearl-district": [1, 2, 4, 5], sellwood: [3] },
    services: ["family-medicine", "womens-health", "chronic-care", "pediatrics", "lab-diagnostics", "telehealth"],
    metaTitle: "Dr. Priya Raman, MD | Family Doctor, Pearl District",
    metaDescription: "Dr. Priya Raman is a family medicine doctor at Tovi’s Pearl District clinic in Portland. Speaks English and Tamil. Accepting new patients of all ages.",
    lead: "Family doctor for people who have been told it is probably nothing.",
    bio: [
      "Dr. Raman likes the part of medicine that happens before the diagnosis: the timeline, the odd detail, the symptom you mention with your hand on the door. She keeps notes the old way first, on paper, then writes them up while you are still in the room so you can correct her.",
      "She sees whole families, often three generations of them, and splits her week between the Pearl District and Wednesdays in Sellwood.",
    ],
    focus: ["Unexplained tiredness and thyroid concerns", "Preventive care and physicals", "Women’s health", "Care across generations"],
    askAbout: "Results from other clinics. Bring them all, even the ones marked normal.",
    offDuty: "Grows curry leaves indoors, against the odds and the Portland winter.",
  },
  {
    slug: "marcus-ellery",
    name: "Dr. Marcus Ellery, MD",
    short: "Dr. Ellery",
    specialty: "Internal Medicine",
    image: "doctor-marcus-ellery",
    alt: "Dr. Marcus Ellery in navy scrubs, a white coat and round glasses",
    languages: ["English", "French"],
    accepting: true,
    status: "Accepting new patients",
    clinic: "sellwood",
    days: { sellwood: [1, 2, 4, 6], "pearl-district": [3, 0] },
    services: ["family-medicine", "chronic-care", "lab-diagnostics", "telehealth"],
    metaTitle: "Dr. Marcus Ellery, MD | Internal Medicine, Sellwood",
    metaDescription: "Dr. Marcus Ellery practices internal medicine at Tovi Sellwood in Portland, with a focus on blood pressure, diabetes and heart health. English and French.",
    lead: "Internal medicine for the long run, one steady change at a time.",
    bio: [
      "Dr. Ellery looks after adults with one condition, or five. His rule is to change a single thing per visit, then check whether it worked before touching anything else. Patients say it is slower for a month and faster for a decade.",
      "He runs Sellwood’s chronic care clinic and covers Wednesdays and Sundays in the Pearl District.",
    ],
    focus: ["High blood pressure", "Type 2 diabetes and prediabetes", "Cholesterol and heart health", "Reviewing long medication lists"],
    askAbout: "Every pill, vitamin and tea you take. Put them in a bag and bring the bag.",
    offDuty: "Plays upright bass in a trio that has never once agreed on a set list.",
  },
  {
    slug: "nora-whitfield",
    name: "Nora Whitfield, FNP",
    short: "Nora Whitfield",
    specialty: "Women’s Health",
    image: "doctor-nora-whitfield",
    alt: "Nurse practitioner Nora Whitfield smiling in rose-colored scrubs",
    languages: ["English"],
    accepting: false,
    status: "Waitlist opens Feb 2027",
    clinic: "pearl-district",
    days: { "pearl-district": [1, 3, 5, 6] },
    services: ["womens-health", "family-medicine", "telehealth"],
    metaTitle: "Nora Whitfield, FNP | Women’s Health, Pearl District",
    metaDescription: "Nora Whitfield is a family nurse practitioner leading women’s health at Tovi’s Pearl District clinic in Portland. See her focus areas and waitlist details.",
    lead: "Women’s health with the talking first and the exam second.",
    bio: [
      "Nora is a family nurse practitioner who leads our women’s health service. She starts every visit with both people sitting down, and she will tell you what each part of an exam is for before it begins.",
      "Her list is full for now. Until the waitlist opens, Dr. Priya Raman sees new women’s health patients at the same clinic.",
    ],
    focus: ["Well-woman care", "Contraception choices", "Early pregnancy check-ins", "Perimenopause and menopause"],
    askAbout: "Anything you were once told to just put up with.",
    offDuty: "Open-water swimmer. Yes, in winter. No, she will not make you try it.",
  },
  {
    slug: "daniel-cho",
    name: "Dr. Daniel Cho, MD",
    short: "Dr. Cho",
    specialty: "Pediatrics",
    image: "doctor-daniel-cho",
    alt: "Dr. Daniel Cho in a light blue shirt with a stethoscope around his neck",
    languages: ["English", "Korean"],
    accepting: true,
    status: "Accepting new patients",
    clinic: "sellwood",
    days: { sellwood: [1, 2, 3, 5, 6], "pearl-district": [4, 0] },
    services: ["pediatrics", "lab-diagnostics", "telehealth"],
    metaTitle: "Dr. Daniel Cho, MD | Pediatrician in Sellwood, Portland",
    metaDescription: "Dr. Daniel Cho is a pediatrician at Tovi Sellwood in Portland, seeing newborns to teens. Well-child checks, vaccines and sick visits. English and Korean.",
    lead: "Pediatrician, sock-puppet owner, calm voice on a loud morning.",
    bio: [
      "Dr. Cho asks the child first. Even at two years old, most kids can point to what hurts, and they relax once they know somebody is listening. Parents get the full explanation after, usually while a sticker is being chosen.",
      "He is in Sellwood most of the week and sees Pearl District families on Thursdays and Sundays.",
    ],
    focus: ["Newborn and well-child visits", "Childhood asthma and allergies", "School, sleep and behavior", "Sports and camp physicals"],
    askAbout: "Sleep. Nearly every parent wants to, and nearly every parent apologizes first.",
    offDuty: "Coaches a U8 soccer team with a perfect record of snack attendance.",
  },
];

export const doctorBySlug = (slug?: string) => doctors.find((d) => d.slug === slug);
