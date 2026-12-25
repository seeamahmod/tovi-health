import type { ImageName } from "./images";
import type { ClinicSlug } from "./locations";
import type { ServiceSlug } from "./services";

export type DoctorSlug = "priya-raman" | "marcus-ellery" | "nora-whitfield" | "daniel-cho" | "mateo-alvarado" | "ines-duarte" | "grace-lin" | "tom-ashby";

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
    metaTitle: "Dr. Priya Raman, Family Doctor, Pearl District",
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
    metaTitle: "Dr. Marcus Ellery, Internal Medicine, Sellwood",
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
    metaTitle: "Nora Whitfield, FNP, Women’s Health",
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
    metaTitle: "Dr. Daniel Cho, Pediatrician in Sellwood",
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
  {
    slug: "mateo-alvarado",
    name: "Dr. Mateo Alvarado, MD",
    short: "Dr. Alvarado",
    specialty: "Family Medicine",
    image: "doctor-mateo-alvarado",
    alt: "Dr. Mateo Alvarado in tan scrubs and an open white coat",
    languages: ["English", "Spanish"],
    accepting: true,
    status: "Accepting new patients",
    clinic: "sellwood",
    days: { sellwood: [1, 3, 4, 5], "pearl-district": [2] },
    services: ["family-medicine", "mental-health", "skin-checks", "chronic-care", "pediatrics", "lab-diagnostics", "telehealth"],
    metaTitle: "Dr. Mateo Alvarado, Family Doctor in Sellwood",
    metaDescription: "Dr. Mateo Alvarado is a family doctor at Tovi Sellwood in Portland. He sees adults and children in English and Spanish and is accepting new patients.",
    lead: "Family doctor in two languages, and patient in both.",
    bio: [
      "Dr. Alvarado grew up translating for his grandmother in exam rooms, and he remembers what got lost. Visits with him run in Spanish, in English, or in whatever mix the family speaks at home, and the written plan comes in the same language.",
      "He looks after Sellwood households from the baby to the great-aunt and spends Tuesdays in the Pearl District.",
    ],
    focus: ["Whole-family care", "Visits and care plans in Spanish", "Stress, low mood and sleep", "Back, knee and shoulder pain"],
    askAbout: "The remedy your family swears by. He would rather know than guess.",
    offDuty: "Restores old bicycles and gives most of them away before he learns to stop.",
  },
  {
    slug: "ines-duarte",
    name: "Ines Duarte, PMHNP",
    short: "Ines Duarte",
    specialty: "Mental Health",
    image: "doctor-ines-duarte",
    alt: "Nurse practitioner Ines Duarte smiling in light blue scrubs",
    languages: ["English", "Portuguese"],
    accepting: true,
    status: "Accepting new patients",
    clinic: "pearl-district",
    days: { "pearl-district": [1, 2, 4, 6], sellwood: [3, 5] },
    services: ["mental-health", "telehealth"],
    metaTitle: "Ines Duarte, PMHNP, Mental Health in Portland",
    metaDescription: "Ines Duarte is a psychiatric mental health nurse practitioner at Tovi in Portland. She sees adults and teens for anxiety, low mood, stress and sleep.",
    lead: "Mental health care that sits down the hall, not across town.",
    bio: [
      "Ines is a psychiatric mental health nurse practitioner. She works beside our family doctors, so a conversation about sleep or worry can start with someone you already trust and carry on with her, without repeating it all from the beginning.",
      "She talks through every option before suggesting one, including doing nothing new for two weeks and meeting again.",
    ],
    focus: ["Anxiety and constant worry", "Low mood and depression", "Stress at work or at home", "Starting, changing or stopping medication safely"],
    askAbout: "How long you have been saying you are fine.",
    offDuty: "Sings alto in a community choir and bakes for its rehearsals, in that order of talent.",
  },
  {
    slug: "grace-lin",
    name: "Dr. Grace Lin, MD",
    short: "Dr. Lin",
    specialty: "Skin & Minor Procedures",
    image: "doctor-grace-lin",
    alt: "Dr. Grace Lin in a cream blouse and white coat",
    languages: ["English", "Mandarin"],
    accepting: true,
    status: "Accepting new patients",
    clinic: "pearl-district",
    days: { "pearl-district": [1, 3, 5, 0], sellwood: [2, 4] },
    services: ["skin-checks", "family-medicine", "telehealth"],
    metaTitle: "Dr. Grace Lin, Skin Checks & Minor Procedures",
    metaDescription: "Dr. Grace Lin is a family physician at Tovi in Portland with a focus on skin checks and small in-office procedures. She speaks English and Mandarin.",
    lead: "Family physician with a magnifying lens and steady hands.",
    bio: [
      "Dr. Lin is a family physician who spends most of her week on skin: moles that changed, rashes that came back, the bump you have been covering with a bandage. She shows you what she sees through the lens and says plainly when something is nothing.",
      "When a spot needs a dermatologist or a surgeon she writes the referral during the visit, and she reads the report when it comes back.",
    ],
    focus: ["Full skin checks", "Moles, warts and skin tags", "Rashes, eczema and acne", "Biopsies and small removals"],
    askAbout: "The spot you keep taking photos of. Bring the photos too.",
    offDuty: "Paints birds in watercolor and will tell you which feathers she got wrong.",
  },
  {
    slug: "tom-ashby",
    name: "Tom Ashby, PA-C",
    short: "Tom Ashby",
    specialty: "Same-Day Care",
    image: "doctor-tom-ashby",
    alt: "Tom Ashby, PA, standing in dark green scrubs",
    languages: ["English"],
    accepting: true,
    status: "Accepting new patients",
    clinic: "sellwood",
    days: { sellwood: [1, 2, 4, 6], "pearl-district": [3, 5] },
    services: ["family-medicine", "pediatrics", "skin-checks", "lab-diagnostics"],
    metaTitle: "Tom Ashby, PA-C, Same-Day Care in Sellwood",
    metaDescription: "Tom Ashby, PA-C, sees same-day visits for adults and children at Tovi’s two Portland clinics: sore throats, sprains, small cuts and sudden rashes.",
    lead: "The calm face at the end of a bad morning.",
    bio: [
      "Tom takes most of our same-day visits, which means coughs, sprains, stitches and at least one bead in a nose per season. He spent years in an emergency department and left it with good hands and no love of rushing.",
      "He writes up each visit for your own doctor the same day, so the next conversation starts where his stopped.",
    ],
    focus: ["Same-day sick visits", "Sprains, cuts and small wounds", "Sore throats, coughs and ear pain", "Sports and camp physicals"],
    askAbout: "Whether it can wait. He will give you a straight answer either way.",
    offDuty: "Hikes with a very old dog at the pace of the dog.",
  },
];

/** Every language spoken by at least one clinician, in alphabetical order */
export const languages = [...new Set(doctors.flatMap((d) => d.languages))].sort();

export const doctorBySlug = (slug?: string) => doctors.find((d) => d.slug === slug);
