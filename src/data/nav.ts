export const mainNav = [
  { label: "Services", to: "/services" },
  { label: "Doctors", to: "/doctors" },
  { label: "Prices", to: "/prices" },
  { label: "Locations", to: "/locations" },
  { label: "FAQ", to: "/faq" },
];

/** Extra links, only in the mobile menu */
export const moreNav = [
  { label: "Your first visit", to: "/first-visit" },
  { label: "Health guides", to: "/guides" },
  { label: "Insurance", to: "/insurance" },
  { label: "About Tovi", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const footerNav = [
  {
    title: "Care",
    links: [
      { label: "Family medicine", to: "/services/family-medicine" },
      { label: "Pediatrics", to: "/services/pediatrics" },
      { label: "Women’s health", to: "/services/womens-health" },
      { label: "Chronic care", to: "/services/chronic-care" },
      { label: "Lab & diagnostics", to: "/services/lab-diagnostics" },
    ],
  },
  {
    title: "Clinic",
    links: [
      { label: "About Tovi", to: "/about" },
      { label: "Care team", to: "/doctors" },
      { label: "Self-pay prices", to: "/prices" },
      { label: "Insurance", to: "/insurance" },
      { label: "Careers", to: "/careers" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Pearl District", to: "/locations/pearl-district" },
      { label: "Sellwood", to: "/locations/sellwood" },
      { label: "Telehealth", to: "/telehealth" },
      { label: "Patient portal", to: "/patient-portal" },
      { label: "Contact us", to: "/contact" },
    ],
  },
];

export const legalNav = [
  { label: "Privacy", to: "/privacy" },
  { label: "HIPAA notice", to: "/hipaa" },
  { label: "Accessibility", to: "/accessibility" },
];
