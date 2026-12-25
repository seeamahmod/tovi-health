import { doctors } from "./doctors";
import { faqGroups, type Faq } from "./faqs";
import { guides } from "./guides";
import { clinics } from "./locations";
import { services } from "./services";

export const site = {
  name: "Tovi Health",
  lang: "en",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_US",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects. Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const schema = (type: string, data: object) => ({ "@context": "https://schema.org", "@type": type, ...data });
const faqPage = (items: Faq[]) =>
  schema("FAQPage", { mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
const itemList = (names: string[]) => schema("ItemList", { itemListElement: names.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) });

/** One entry per real URL. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  {
    path: "/",
    title: "Family Doctors in Portland, Oregon",
    description: "Portland family doctors with 40-minute visits. Primary care, pediatrics and same-week diagnostics in the Pearl District and Sellwood, at clear prices.",
  },
  {
    path: "/services",
    title: "Primary Care, Pediatrics & Lab Services in Portland",
    description: "Six services under one roof: family medicine, pediatrics, women’s health, chronic care, on-site lab and telehealth at two Portland clinics. Find your visit.",
    jsonLd: [itemList(services.map((s) => s.title))],
  },
  ...services.map((s) => ({
    path: `/services/${s.slug}`,
    title: s.metaTitle,
    description: s.metaDescription,
    jsonLd: [schema("Service", { name: s.title, description: s.summary, serviceType: s.name, areaServed: "Portland, Oregon" }), faqPage(s.faqs)],
  })),
  {
    path: "/doctors",
    title: "Care Team: Portland Doctors & Pediatricians",
    description: "Meet the doctors and nurse practitioner at Tovi Health in Portland. Filter by clinic, language or specialty and see who is accepting new patients.",
    jsonLd: [itemList(doctors.map((d) => `${d.name}, ${d.specialty}`))],
  },
  ...doctors.map((d) => ({ path: `/doctors/${d.slug}`, title: d.metaTitle, description: d.metaDescription })),
  {
    path: "/prices",
    title: "Self-Pay Doctor Visit Prices in Portland, Oregon",
    description: "The full self-pay price list for doctor visits, children’s checks and lab tests in Portland. New patient visits are $140. Add up your visit before you book.",
  },
  {
    path: "/insurance",
    title: "Insurance Plans Accepted in Oregon & Washington",
    description: "Check whether your health plan is in-network at Tovi Health. Search 20+ Oregon and Washington plans and learn what copays and deductibles mean.",
  },
  {
    path: "/locations",
    title: "Clinics in Pearl District & Sellwood, Portland",
    description: "Two family clinics in Portland, one in the Pearl District and one in Sellwood. Compare opening hours, parking, services and which doctors work where.",
  },
  ...clinics.map((c) => ({ path: `/locations/${c.slug}`, title: c.metaTitle, description: c.metaDescription })),
  {
    path: "/first-visit",
    title: "Your First Visit: What to Expect",
    description: "What happens at a first doctor visit at Tovi, from booking online to follow-up messages. See the 40-minute plan and tick off what to bring with you.",
  },
  {
    path: "/telehealth",
    title: "Telehealth in Oregon: Video & Phone Doctor Visits",
    description: "How telehealth visits work at Tovi: what they are good for, what you need at home, and when to come in instead. For patients anywhere in Oregon.",
  },
  {
    path: "/about",
    title: "About Us: Unhurried Family Medicine",
    description: "Why Tovi Health books 40-minute visits, keeps patient lists small and prints its prices. The ideas behind an unhurried family clinic in Portland.",
  },
  {
    path: "/guides",
    title: "Health Guides From Portland Family Doctors",
    description: "Plain-language health guides on first visits, blood pressure, children’s fevers, sleep, lab results and breakfast. General advice, never a diagnosis.",
  },
  ...guides.map((g) => ({
    path: `/guides/${g.slug}`,
    title: g.metaTitle,
    description: g.metaDescription,
    jsonLd: [schema("Article", { headline: g.title, description: g.metaDescription, articleSection: g.topic, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name } })],
  })),
  {
    path: "/careers",
    title: "Clinic Jobs and Careers in Portland, Oregon",
    description: "Work at a clinic that gives patients time. See sample roles for doctors, medical assistants, lab and front desk staff at our two Portland clinics.",
  },
  {
    path: "/faq",
    title: "Patient FAQ: Booking, Insurance, Labs & Records",
    description: "Answers to common patient questions about same-week appointments, insurance, self-pay visits, telehealth, test results, refills and medical records.",
    jsonLd: [faqPage(faqGroups.flatMap((g) => g.items))],
  },
  {
    path: "/contact",
    title: "Contact: Phone, Hours & Front Desk",
    description: "Reach the front desk at our Pearl District or Sellwood clinic in Portland. Phone numbers, opening hours and a message form for non-urgent questions.",
  },
  {
    path: "/patient-portal",
    title: "Patient Portal & App: Results and Messages",
    description: "What the Tovi patient app does: results with notes, messages answered in one business day, refills and visit summaries. How to get access after a visit.",
  },
  {
    path: "/book",
    title: "Book a Same-Week Doctor Visit in Portland, Oregon",
    description: "Choose a visit type, clinic, doctor and time in about two minutes. Same-week appointments for adults and children in the Pearl District and Sellwood.",
  },
  {
    path: "/privacy",
    title: "Website Privacy: No Cookies, No Tracking",
    description: "This concept website sets no cookies, runs no trackers and never sends what you type into its demo forms. Read how the booking and contact pages work.",
  },
  {
    path: "/hipaa",
    title: "HIPAA Notice of Privacy Practices (Sample)",
    description: "A plain-language sample of a clinic’s HIPAA notice: how health information may be used, when permission is needed, and the rights patients have.",
  },
  {
    path: "/accessibility",
    title: "Accessibility Statement for Site & Clinics",
    description: "How Tovi Health approaches accessibility on this website and in its two Portland clinics, including keyboard use, reduced motion and step-free access.",
  },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
