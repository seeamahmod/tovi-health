export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "insurance",
    title: "Insurance and prices",
    items: [
      { q: "Does Tovi accept my insurance in Portland?", a: "We’re in-network with 20+ Oregon and Washington plans, including most PPO and Medicare Advantage plans. Add your plan when booking and we confirm coverage before you arrive." },
      { q: "What’s included in a self-pay visit?", a: "The full visit, your exam, a written care plan and follow-up messages in the app. An annual physical also includes basic labs. Extra tests are priced on the list and agreed with you first." },
      { q: "Will I ever get a surprise bill?", a: "If you pay yourself, the price on the list is the price at the desk. If you use insurance, we estimate your share before the visit, and your plan sends the final figure." },
      { q: "Can I use an HSA or FSA card?", a: "Yes, for visits, labs and vaccines. Ask the front desk for an itemized receipt and keep it with your records." },
    ],
  },
  {
    id: "booking",
    title: "Booking and visits",
    items: [
      { q: "How fast can I get a same-week appointment?", a: "Most new patients are seen within five days. For something that started today, call before noon and we look for a same-day sick visit at either clinic." },
      { q: "Can my whole family see the same doctor?", a: "Yes. Dr. Raman sees patients of every age. Many families pair her with Dr. Cho for the kids, and we book visits back to back so you make one trip." },
      { q: "Can I walk in without an appointment?", a: "Walk-ins are welcome before noon at both clinics. Booked patients go first, so a quick call can save you a wait." },
      { q: "How do I change or cancel a visit?", a: "Call the clinic at least 24 hours ahead and we move it with no fee. Late changes happen. Tell us and we will work it out." },
    ],
  },
  {
    id: "care",
    title: "Care between visits",
    items: [
      { q: "Do you offer telehealth visits in Oregon?", a: "Yes. After your first visit in person, you can book 16-minute video or phone check-ins for results, refills and follow-ups, as long as you are in Oregon at the time." },
      { q: "How do I get my test results?", a: "Results arrive in the Tovi app with a note from your doctor in plain words. If something needs a conversation, we call you first." },
      { q: "How do refills work?", a: "Ask in the app or by phone with at least three business days to spare. Your care team replies within one business day." },
      { q: "What should I do after hours?", a: "For an emergency, call 911. For anything that can wait until morning, leave a message and the front desk calls back when the clinic opens." },
    ],
  },
  {
    id: "records",
    title: "Records and access",
    items: [
      { q: "Can you get my records from another clinic?", a: "Yes. You sign a release at your first visit and we request them for you. It usually takes one to two weeks." },
      { q: "Do you have interpreters?", a: "We offer phone interpreters at no cost. Our clinicians also speak Tamil, French, Korean, Spanish, Portuguese and Mandarin." },
      { q: "Are the clinics wheelchair accessible?", a: "Both have step-free entrances, wide doors and accessible restrooms. If you need anything else, tell us when you book." },
    ],
  },
];

const pick = (start: string) => faqGroups.flatMap((g) => g.items).find((f) => f.q.startsWith(start))!;

/** The five questions on the home page, in the order of the design. */
export const homeFaqs = ["Does Tovi", "How fast", "Can my whole", "Do you offer", "What’s included"].map(pick);
