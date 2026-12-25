import type { ImageName } from "./images";

export type ServiceSlug = "family-medicine" | "pediatrics" | "womens-health" | "chronic-care" | "lab-diagnostics" | "telehealth" | "skin-checks" | "mental-health";

export type Service = {
  slug: ServiceSlug;
  /** Short name, used in menus and pickers */
  name: string;
  /** Full row title from the design */
  title: string;
  image: ImageName;
  alt: string;
  summary: string;
  tags: string[];
  price: string;
  duration: string;
  metaTitle: string;
  metaDescription: string;
  heading: [plain: string, accent: string];
  intro: string;
  covers: { title: string; text: string }[];
  visit: string[];
  goElsewhere: string;
  faqs: { q: string; a: string }[];
  guide: string;
};

export const services: Service[] = [
  {
    slug: "family-medicine",
    name: "Family medicine",
    title: "Family medicine & annual physicals",
    image: "service-family",
    alt: "Doctor in a blue coat listening to a patient’s heart with a stethoscope",
    summary: "Yearly physicals, new symptoms, referrals and the small things you have been meaning to ask about, all with one doctor who keeps the whole picture.",
    tags: ["Annual physicals", "New symptoms", "Referrals", "Vaccines"],
    price: "from $90",
    duration: "20 to 40 minutes",
    metaTitle: "Family Medicine & Annual Physicals in Portland, OR",
    metaDescription: "Family doctors in Portland for annual physicals, new symptoms and referrals. 40-minute first visits in the Pearl District and Sellwood, with clear prices.",
    heading: ["One family doctor for", "the whole picture"],
    intro: "A family doctor is most useful when they know what normal looks like for you. We book long first visits so that happens early, and shorter ones after that because we already know the background.",
    covers: [
      { title: "Annual physicals", text: "A full review with basic labs included, and a written plan you can read in five minutes." },
      { title: "Something new", text: "Headaches, stomach trouble, tiredness, a rash that will not leave. Start here, not with a specialist." },
      { title: "Referrals that make sense", text: "When you do need a specialist we write the letter, send the results and read what comes back." },
      { title: "Adult vaccines", text: "Flu, COVID-19, tetanus, shingles and travel basics, given during the same visit." },
    ],
    visit: ["You tell the story once, without a timer on the wall.", "Your doctor examines what is relevant and explains why.", "Labs are drawn on site if they would change the plan.", "You leave with next steps in writing and a date to check in."],
    goElsewhere: "Chest pain, trouble breathing, sudden weakness or confusion need 911 right away, not a clinic visit.",
    faqs: [
      { q: "How long is an annual physical?", a: "Forty minutes with your doctor. Allow another ten for the lab if you are having blood drawn." },
      { q: "Do I need to fast before my physical?", a: "Usually not. If one of your labs needs fasting we tell you when we confirm the visit." },
    ],
    guide: "prepare-for-your-first-doctor-visit",
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    title: "Pediatrics & well-child care",
    image: "service-pediatrics",
    alt: "Pediatrician smiling as a young girl listens to his heart with a blue stethoscope",
    summary: "Well-child visits on the AAP schedule, vaccines, sports and camp physicals, and same-day sick visits — with pediatricians who speak to your kid, not over them.",
    tags: ["Well-child checks", "Vaccines", "Sports physicals", "Same-day sick visits"],
    price: "from $90",
    duration: "20 to 40 minutes",
    metaTitle: "Pediatrician in Portland: Visits & Vaccines",
    metaDescription: "Portland pediatric care from newborn checks to teen sports physicals. Well-child visits, vaccines and same-day sick visits at our Sellwood and Pearl clinics.",
    heading: ["Pediatric care that", "talks to your kid"],
    intro: "Children notice when adults talk over their heads. Our visits start on the floor, at eye level, and end with a parent who knows exactly what to watch for tonight.",
    covers: [
      { title: "Newborn to age 3", text: "Weight, feeding, sleep and milestones at each step, with plenty of time for the questions you wrote at 3am." },
      { title: "School-age checks", text: "Growth, hearing, vision, learning and mood, plus the forms school keeps asking for." },
      { title: "Teen visits", text: "Part of every teen visit is one to one, so they can ask what they would not ask in front of you." },
      { title: "Sick today", text: "Call before noon and we aim to see your child the same day at one of the two clinics." },
    ],
    visit: ["We weigh, measure and let your child hold the stethoscope.", "The doctor asks your child first, then you.", "Vaccines come last, quickly, with a hand to hold.", "You go home with a one-page summary and what is next."],
    goElsewhere: "A baby under 3 months with a temperature of 100.4°F (38°C) or higher needs medical care right away. Call us or your nearest emergency department. If a child struggles to breathe or cannot be woken, call 911.",
    faqs: [
      { q: "Can both parents join the visit?", a: "Yes, and siblings too. The rooms at both clinics have space for a stroller and a bored brother." },
      { q: "Do you fill in school and camp forms?", a: "Yes, during the visit. Bring the form or email the front desk a blank copy beforehand." },
    ],
    guide: "fever-in-children-when-to-call",
  },
  {
    slug: "womens-health",
    name: "Women’s health",
    title: "Women’s health & prenatal check-ins",
    image: "service-womens",
    alt: "Pregnant woman in a white blouse standing by a sunlit window",
    summary: "Well-woman exams, contraception, menopause and early prenatal check-ins, planned at your pace with a clinician you choose.",
    tags: ["Well-woman exams", "Contraception", "Prenatal check-ins", "Menopause"],
    price: "from $90",
    duration: "40 minutes",
    metaTitle: "Women’s Health Clinic in Portland, Oregon",
    metaDescription: "Women’s health in Portland’s Pearl District: well-woman exams, contraception, prenatal check-ins and menopause care, with time to talk before any exam.",
    heading: ["Women’s health,", "at your own pace"],
    intro: "Nothing starts until you have sat down, kept your clothes on and said what you came for. You decide what happens in the room, and you can stop at any point.",
    covers: [
      { title: "Well-woman visits", text: "Screening on the schedule that fits your age and history, not a fixed checklist." },
      { title: "Contraception", text: "A clear comparison of the options, including what to do when the first one does not suit you." },
      { title: "Prenatal check-ins", text: "Early pregnancy visits, first labs and a warm handover to the birth team you pick." },
      { title: "Perimenopause and after", text: "Sleep, mood, bleeding and bone health, taken seriously and followed up." },
    ],
    visit: ["We talk first, dressed, with the door closed.", "You choose whether an exam happens today.", "A second staff member can join at your request.", "Results come with an explanation, not only a number."],
    goElsewhere: "Heavy bleeding, severe belly pain or fainting in pregnancy is an emergency. Call 911 or go to the nearest emergency department.",
    faqs: [
      { q: "Do you deliver babies?", a: "No. We look after early pregnancy and routine check-ins, then work alongside the hospital or birth center you choose." },
      { q: "Can I ask for a specific clinician?", a: "Always. Nora Whitfield leads this service. While her list is full, Dr. Priya Raman sees new women’s health patients." },
    ],
    guide: "what-a-basic-blood-panel-measures",
  },
  {
    slug: "chronic-care",
    name: "Chronic care",
    title: "Chronic condition care",
    image: "service-chronic",
    alt: "Nurse taking the blood pressure of an older patient in a bright exam room",
    summary: "Steady follow-up for blood pressure, diabetes, thyroid, asthma and cholesterol, with the same doctor reading the numbers each time.",
    tags: ["Blood pressure", "Diabetes", "Thyroid", "Asthma"],
    price: "from $90",
    duration: "20 minutes",
    metaTitle: "Chronic Condition Care in Portland",
    metaDescription: "Ongoing care for blood pressure, diabetes, thyroid, asthma and cholesterol in Portland. Regular check-ins, on-site labs and one doctor who tracks it all.",
    heading: ["Chronic care that", "keeps an even pace"],
    intro: "Long-term conditions rarely need drama. They need the same person looking at the numbers every few months, and small changes made early.",
    covers: [
      { title: "Blood pressure", text: "Home readings, a cuff check and changes to treatment made one at a time." },
      { title: "Diabetes and prediabetes", text: "A1C on site, foot and eye reminders, and food advice that fits how you already cook." },
      { title: "Thyroid", text: "Regular labs, dose reviews and an ear for the symptoms that do not show up in a result." },
      { title: "Asthma and cholesterol", text: "Inhaler technique, triggers, risk reviews and a plan for the bad weeks." },
    ],
    visit: ["You send home readings through the app or bring a notebook.", "Labs are drawn first so results shape the talk.", "We change one thing at a time and write it down.", "The next check-in is booked before you leave."],
    goElsewhere: "Chest pain, shortness of breath, sudden numbness, trouble speaking or a very high reading with symptoms means calling 911.",
    faqs: [
      { q: "How often will I need to come in?", a: "Often every three to six months once things are steady, with telehealth check-ins between. Your doctor sets the rhythm with you." },
      { q: "Can I keep my specialist?", a: "Yes. We share notes with them and make sure two plans do not pull in different directions." },
    ],
    guide: "how-to-check-blood-pressure-at-home",
  },
  {
    slug: "lab-diagnostics",
    name: "Lab & diagnostics",
    title: "On-site lab & diagnostics",
    image: "service-lab",
    alt: "Lab technician in blue gloves holding a sample tube up to the light",
    summary: "Blood draws, urine tests, ECG and rapid swabs in the same building as your doctor, with results explained in plain words.",
    tags: ["Blood panels", "ECG", "Rapid tests", "Urine tests"],
    price: "from $38",
    duration: "10 to 20 minutes",
    metaTitle: "On-Site Lab Tests & Diagnostics in Portland, OR",
    metaDescription: "Blood panels, ECG, rapid swabs and urine tests at both Tovi clinics in Portland. Basic panels from $38, with results explained by your own care team.",
    heading: ["Lab tests on site,", "results in plain words"],
    intro: "Most tests happen a few doors down from your exam room. You do not drive across town, and the person who ordered the test is the person who explains it.",
    covers: [
      { title: "Blood panels", text: "CBC, metabolic, lipid, thyroid and A1C are the common ones. Your doctor orders only what would change the plan." },
      { title: "ECG", text: "A painless ten-minute heart tracing, read the same day." },
      { title: "Rapid tests", text: "Strep, flu and COVID-19 swabs with an answer before you leave." },
      { title: "Urine tests", text: "Quick checks for infection, kidney health and pregnancy." },
    ],
    visit: ["Check in and tell us if needles make you dizzy.", "You lie down or sit back, whichever is easier.", "The draw takes about two minutes.", "Results land in the app with a note from your doctor."],
    goElsewhere: "We do not run emergency labs or imaging such as CT and MRI. If symptoms are severe or sudden, call 911.",
    faqs: [
      { q: "Do I need an order for lab work?", a: "Yes, from a Tovi clinician. If another doctor ordered it, book a short visit and bring the paperwork." },
      { q: "When do results arrive?", a: "Rapid tests take minutes. Most blood panels are back in one or two business days." },
    ],
    guide: "what-a-basic-blood-panel-measures",
  },
  {
    slug: "telehealth",
    name: "Telehealth",
    title: "Telehealth follow-ups",
    image: "service-telehealth",
    alt: "Woman smiling during a phone call beside a tall window",
    summary: "Sixteen-minute video or phone check-ins for results, refills and follow-up questions, from anywhere in Oregon.",
    tags: ["Results", "Refills", "Follow-ups", "Video or phone"],
    price: "$60",
    duration: "16 minutes",
    metaTitle: "Telehealth Follow-Up With Your Doctor",
    metaDescription: "Short video or phone follow-ups with your own Portland doctor for results, refills and ongoing care. 16 minutes, $60 self-pay, anywhere in Oregon.",
    heading: ["Telehealth follow-ups", "without the drive"],
    intro: "Not every question needs a waiting room. After your first visit, many follow-ups work just as well from your kitchen table, with the same doctor on the other end.",
    covers: [
      { title: "Going over results", text: "Your doctor shares the report on screen and explains what matters and what does not." },
      { title: "Refills and dose checks", text: "A short review before a prescription continues, so nothing runs on autopilot." },
      { title: "Checking in", text: "How the new plan is going, two or six weeks later." },
      { title: "Deciding what is next", text: "If you need an exam after all, we book it during the call." },
    ],
    visit: ["You get a link, or a call if you prefer the phone.", "Your doctor joins on time with your notes open.", "You talk for about sixteen minutes.", "A summary and next steps follow in the app."],
    goElsewhere: "Telehealth is never the right place for an emergency. For severe or sudden symptoms, call 911.",
    faqs: [
      { q: "Can my first visit be online?", a: "We ask new patients to come in once. After that, telehealth is open to you for follow-ups." },
      { q: "What if the video fails?", a: "We switch to a phone call within a minute or two. You are not charged twice." },
    ],
    guide: "how-to-check-blood-pressure-at-home",
  },
  {
    slug: "skin-checks",
    name: "Skin checks",
    title: "Skin checks & minor procedures",
    image: "service-skin",
    alt: "Doctor in a white coat examining a spot on a man’s upper arm through a dermatoscope",
    summary: "Full skin checks, changing moles, stubborn rashes, warts and small removals, looked at closely and explained on the spot, with a referral when you need a specialist.",
    tags: ["Skin checks", "Moles", "Rashes", "Warts & skin tags"],
    price: "from $90",
    duration: "20 to 40 minutes",
    metaTitle: "Skin Checks & Minor Procedures in Portland",
    metaDescription: "Skin checks, mole and rash visits, wart freezing and small removals at two Portland clinics. Clear self-pay prices and quick referrals when needed.",
    heading: ["Skin checks by someone", "who looks twice"],
    intro: "Most spots turn out to be harmless. The useful part is knowing which ones are not, so we look with a proper lens, compare with your photos and tell you what we think before you get dressed.",
    covers: [
      { title: "Full skin checks", text: "Scalp to soles, with a second look at anything that has changed. You choose which areas are examined." },
      { title: "Moles and new spots", text: "A close look through a dermatoscope and, if there is any doubt, a biopsy or a specialist." },
      { title: "Rashes, eczema and acne", text: "What it is, what may set it off, and a routine short enough to keep." },
      { title: "Small procedures", text: "Freezing warts, removing skin tags and closing minor cuts, with the price agreed first." },
    ],
    visit: ["You point out what worries you, photos welcome.", "We examine the skin under good light and a lens.", "If a sample would help, we explain why and ask first.", "You leave knowing what to watch and when to come back."],
    goElsewhere: "A rash with trouble breathing or swelling of the face or throat needs 911. So does a deep wound or bleeding that will not stop with firm pressure.",
    faqs: [
      { q: "Do I need a dermatologist instead?", a: "Often not to begin with. We can assess most common skin problems and take a biopsy. If a spot looks suspicious or a problem is complex, we refer you to a dermatologist and send our notes along." },
      { q: "Is a removal done on the same day?", a: "Small things such as warts and skin tags often are. A biopsy sample goes to an outside pathology lab, which bills separately, and we call you when the report is in." },
    ],
    guide: "how-to-check-your-skin-at-home",
  },
  {
    slug: "mental-health",
    name: "Mental health",
    title: "Mental health & everyday stress",
    image: "service-mental",
    alt: "Clinician in a blue blazer listening to a patient in a calm room with two armchairs",
    summary: "A place to talk about anxiety, low mood, stress and sleep, with a clinician who works beside your family doctor and shares the same notes, if you agree.",
    tags: ["Anxiety", "Low mood", "Stress", "Medication reviews"],
    price: "from $90",
    duration: "20 to 40 minutes",
    metaTitle: "Mental Health Care in Portland, Oregon",
    metaDescription: "Support for anxiety, low mood, stress and sleep at two Portland clinics, beside your family doctor. 40-minute first visits at clear self-pay prices.",
    heading: ["Mental health care,", "down the hall"],
    intro: "People often bring up worry or low mood in the last two minutes of a visit about something else. Here it gets a visit of its own, in the same building, with the door closed and the phone off.",
    covers: [
      { title: "Anxiety and worry", text: "From a mind that will not switch off to sudden waves of panic, with practical steps to start this week." },
      { title: "Low mood and depression", text: "Careful questions, a check for physical causes and a plan with a date to meet again." },
      { title: "Stress and big changes", text: "Work, new parenthood, grief or a move. You do not need a diagnosis to book." },
      { title: "Medication reviews", text: "Starting, adjusting or stopping a medicine with somebody watching how it goes." },
    ],
    visit: ["You choose where to begin, and what to leave for later.", "We ask about sleep, energy, health and daily life.", "Together we compare talking therapy, medicine and small changes.", "We book the next check-in before you go."],
    goElsewhere: "If you are thinking about harming yourself, call or text 988 now. It is free and open day and night. If you or someone else is in immediate danger, call 911.",
    faqs: [
      { q: "Is this the same as weekly therapy?", a: "No. We offer assessment, short follow-up visits and medication care. If weekly therapy would suit you, we help you find a therapist and stay in touch with them if you wish." },
      { q: "Who sees my notes?", a: "The Tovi clinicians involved in your care share one record. Tell us if something is sensitive and we talk through how it is written down and who can read it." },
    ],
    guide: "talk-to-your-doctor-about-anxiety-or-low-mood",
  },
];

export const serviceBySlug = (slug?: string) => services.find((s) => s.slug === slug);
