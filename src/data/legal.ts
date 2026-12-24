export type LegalPage = { path: string; title: string; intro: string; sections: { heading: string; paragraphs?: string[]; list?: string[] }[] };

export const legalPages: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy on this website",
    intro: "This is a concept website for a clinic that does not exist. It is static, it has no accounts and it does not collect what you type.",
    sections: [
      { heading: "What we collect", paragraphs: ["Nothing. There are no analytics, advertising tags, tracking pixels or third-party scripts on these pages. The site does not set cookies."] },
      { heading: "Forms", paragraphs: ["The booking and contact forms check your entries inside your browser and then show a demo result. Nothing is sent to a server, saved or shared. When you close or reload the page, your entries are gone.", "Please do not type health details into any form on this website."] },
      { heading: "Hosting", paragraphs: ["The company that hosts the site may keep short-lived technical logs, such as an IP address and the page requested, to keep the service secure. We do not use those logs to identify visitors."] },
      { heading: "Children", paragraphs: ["The site is written for adults, including parents. It does not knowingly ask children for information."] },
      { heading: "Changes", paragraphs: ["If the website ever starts to collect data, this page will say so first, in plain words."] },
    ],
  },
  {
    path: "/hipaa",
    title: "HIPAA notice of privacy practices",
    intro: "A real clinic must give you a notice like this one. Tovi Health is a concept, so this page is a sample that shows how we would write it. It is not a legal document.",
    sections: [
      { heading: "How a clinic may use your health information", list: ["Treatment: sharing notes with a specialist or lab involved in your care.", "Payment: sending your plan the details it needs to pay for a visit.", "Operations: checking quality, training staff and running the clinic."] },
      { heading: "When we would ask first", paragraphs: ["Marketing, the sale of information and most uses of psychotherapy notes would need your written permission. You could take that permission back at any time, in writing."] },
      { heading: "Your rights", list: ["See your record and get a copy, on paper or electronically.", "Ask for a correction if something is wrong or missing.", "Ask for a list of certain disclosures.", "Ask us to contact you in a particular way, for example only by mail.", "Ask for limits on what we share.", "Get a paper copy of the notice."] },
      { heading: "Our duties", paragraphs: ["A covered clinic must keep health information private and secure, follow the notice that is in force, and tell you promptly if a breach may have put your information at risk."] },
      { heading: "Questions and complaints", paragraphs: ["At a real clinic you could contact its privacy officer, or file a complaint with the U.S. Department of Health and Human Services, Office for Civil Rights. A clinic may not treat you differently because you complained."] },
    ],
  },
  {
    path: "/accessibility",
    title: "Accessibility, online and in the clinic",
    intro: "Healthcare starts with getting through the door. That applies to websites too.",
    sections: [
      { heading: "This website", paragraphs: ["We aim for WCAG 2.2 level AA. That is a goal we test against, not a certificate."], list: ["Every page works with a keyboard, with a visible focus outline.", "Headings, landmarks and labels are set up for screen readers.", "Animation switches off when your device asks for reduced motion.", "Text can be enlarged to 200% without losing content."] },
      { heading: "Known limits", paragraphs: ["Some small secondary labels use a light gray that falls short of the contrast we want. The same information always appears elsewhere in darker text."] },
      { heading: "In the clinics", list: ["Step-free entrances and accessible restrooms at both addresses.", "Height-adjustable exam tables.", "Phone interpreters at no cost.", "Service animals are welcome."] },
      { heading: "Tell us what gets in your way", paragraphs: ["If something on this site is hard to use, the contact page lists the ways to reach the front desk. Say which page you were on and what happened."] },
    ],
  },
];

export const legalByPath = (path: string) => legalPages.find((p) => p.path === path)!;
