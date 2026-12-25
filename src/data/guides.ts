import type { ImageName } from "./images";
import type { ServiceSlug } from "./services";

export type GuideTopic = "Visits" | "Everyday health" | "Children" | "Heart";
export type GuideBlock = { heading: string; paragraphs?: string[]; list?: string[]; after?: string };
export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  topic: GuideTopic;
  minutes: number;
  image: ImageName;
  alt: string;
  excerpt: string;
  service: ServiceSlug;
  blocks: GuideBlock[];
  getHelp: string;
};

export const guides: Guide[] = [
  {
    slug: "prepare-for-your-first-doctor-visit",
    title: "How to prepare for your first visit with a new doctor",
    metaTitle: "How to Prepare for a First Visit With a New Doctor",
    metaDescription: "What to bring, which questions to write down and what to expect at a first doctor visit, so forty minutes covers what matters to you. A short checklist.",
    topic: "Visits",
    minutes: 5,
    image: "guide-first-visit",
    alt: "Doctor with a clipboard talking to a seated patient",
    excerpt: "Forty minutes goes quickly. Ten minutes of preparation at home makes it feel twice as long.",
    service: "family-medicine",
    blocks: [
      {
        heading: "Start with one sentence",
        paragraphs: [
          "Before you write a list, write a single sentence: “I would like to leave this visit knowing …” It might be why you are tired, whether a pain matters, or simply that you have a doctor now. Say it in the first minute. It gives the visit a direction, and it helps your doctor notice if you drift away from it.",
          "Then add your other questions in order of importance. Most people save the biggest worry for last, when there is the least time for it. Put it first.",
        ],
      },
      {
        heading: "What to bring",
        list: [
          "Every medicine you take, including vitamins, supplements and creams. A photo of each label works.",
          "Names and dates of operations, hospital stays and allergies, as far as you remember them.",
          "Results or letters from other clinics, even the ones marked normal.",
          "Health conditions that run in your close family.",
          "Your insurance card, or a note that you are paying yourself.",
        ],
        after: "Missing half of this is fine. We would rather meet you with gaps than have you postpone.",
      },
      {
        heading: "Describe a symptom like a story",
        paragraphs: [
          "Doctors learn a great deal from order and timing. When did it start? What were you doing? Does it come and go? What makes it better or worse? Has it stopped you from doing something you normally do?",
          "You do not need medical words. “It feels like a tight belt after dinner” is more useful than a term you found online.",
        ],
      },
      {
        heading: "In the room",
        paragraphs: [
          "Take notes, or ask to record the summary on your phone. Bring someone with you if it helps. If you do not understand an explanation, say so. Asking “can you say that another way?” is never a waste of time.",
          "Before you leave, repeat the plan in your own words: what happens next, who does it, and when you should get back in touch if things do not improve.",
        ],
      },
    ],
    getHelp: "Do not wait for a routine appointment if you have chest pain, trouble breathing, sudden weakness on one side, or thoughts of harming yourself. Call 911. You can also call or text 988 for the Suicide & Crisis Lifeline at any hour.",
  },
  {
    slug: "how-to-check-blood-pressure-at-home",
    title: "How to check your blood pressure at home",
    metaTitle: "How to Check Your Blood Pressure at Home",
    metaDescription: "A calm routine for home blood pressure readings: choosing a cuff, sitting correctly, when to measure and which numbers to share with your doctor.",
    topic: "Heart",
    minutes: 5,
    image: "guide-blood-pressure",
    alt: "Nurse checking the blood pressure of a smiling older man in an armchair",
    excerpt: "A good reading starts five minutes before you press the button.",
    service: "chronic-care",
    blocks: [
      {
        heading: "Why home readings help",
        paragraphs: [
          "Blood pressure moves all day. It rises when you hurry, talk, worry or climb stairs, and for many people it rises in a clinic. A handful of calm readings at home often says more than one number taken in an exam room.",
        ],
      },
      {
        heading: "Choose the right cuff",
        paragraphs: [
          "An automatic monitor with an upper-arm cuff is a sensible choice for most people. Wrist and finger devices are easier to get wrong. Measure around your upper arm and match it to the range printed on the cuff, because a cuff that is too small tends to read high.",
          "Bring the monitor to a visit once a year. We check it against ours in a couple of minutes.",
        ],
      },
      {
        heading: "The routine",
        list: [
          "Skip coffee, exercise and smoking for 30 minutes beforehand, and empty your bladder.",
          "Sit with your back supported and both feet flat on the floor. Do not cross your legs.",
          "Rest your arm on a table so the cuff is level with your heart, on bare skin.",
          "Sit quietly for five minutes. No phone, no conversation.",
          "Take two readings, one minute apart, and write both down with the time.",
        ],
        after: "Try to measure at the same times each day, for example morning and evening, in the week before an appointment.",
      },
      {
        heading: "Reading the numbers",
        paragraphs: [
          "The top number is the pressure when your heart beats. The bottom number is the pressure between beats. For most adults, below 120 over 80 is considered normal. Your own target may be different, so agree on it with your doctor.",
          "One high reading is not a diagnosis. Rest, wait a few minutes and measure again. What matters is the pattern over days. Never start, stop or change a medicine because of a home reading without speaking to your clinician.",
        ],
      },
    ],
    getHelp: "If a reading is higher than 180 over 120, wait a minute and repeat it. If it is still that high and you have chest pain, shortness of breath, back pain, numbness or weakness, a change in vision or trouble speaking, call 911. If it stays that high without symptoms, call your doctor right away.",
  },
  {
    slug: "fever-in-children-when-to-call",
    title: "Fever in children: when to call and when to rest",
    metaTitle: "Fever in Children: When to Call the Doctor",
    metaDescription: "What counts as a fever, how to keep a child comfortable, and the signs that mean you should call a doctor or 911. General guidance for Portland parents.",
    topic: "Children",
    minutes: 4,
    image: "guide-fever",
    alt: "Pediatric visit with a young boy looking up as his doctor listens to his chest",
    excerpt: "The number on the thermometer matters less than how your child looks and acts, with one important exception.",
    service: "pediatrics",
    blocks: [
      {
        heading: "What counts as a fever",
        paragraphs: [
          "A temperature of 100.4°F (38°C) or higher is generally considered a fever. It is usually a sign that the body is fighting an infection, and most fevers in healthy children pass in a few days.",
          "The exception is young babies. Any baby under 3 months with a temperature of 100.4°F or higher needs medical care right away, even if they seem well.",
        ],
      },
      {
        heading: "Look at the child, not only the number",
        paragraphs: [
          "A child with a high temperature who drinks, makes eye contact and plays in short bursts is often doing well. A child with a lower temperature who is limp, hard to wake or will not drink worries us more.",
        ],
      },
      {
        heading: "Helping them feel better",
        list: [
          "Offer small drinks often. Wet diapers or regular bathroom trips are a good sign.",
          "Dress them in one light layer and keep the room comfortable.",
          "Let them sleep. You do not need to wake a child only to check a temperature.",
          "Ask your pediatrician or pharmacist about fever medicine and the right dose for your child’s weight.",
          "Do not give aspirin to children or teenagers.",
        ],
      },
      {
        heading: "Call your pediatrician if",
        list: [
          "The fever lasts more than three days, or returns after a day without it.",
          "Your child has ear pain, a sore throat, a rash, or pain when urinating.",
          "They are drinking very little or urinating much less than usual.",
          "They have a long-term health condition, or missed recent vaccines.",
          "You simply feel that something is not right. That is a good enough reason.",
        ],
      },
    ],
    getHelp: "Call 911 if your child has trouble breathing, bluish lips, a seizure that lasts more than five minutes, a stiff neck with a severe headache, or cannot be woken. For a baby under 3 months with a fever, get medical care right away.",
  },
  {
    slug: "better-sleep-habits-that-last",
    title: "Better sleep: small habits that actually last",
    metaTitle: "Better Sleep Habits That Last: A Doctor-Led Guide",
    metaDescription: "Simple sleep habits to try one at a time, how to use light and routine in dark Portland winters, and the signs that poor sleep needs a doctor’s visit.",
    topic: "Everyday health",
    minutes: 5,
    image: "guide-sleep",
    alt: "Person in blue pajamas resting against pillows in soft morning light",
    excerpt: "You do not need a perfect evening routine. You need one that survives a Tuesday.",
    service: "family-medicine",
    blocks: [
      {
        heading: "Pick a wake-up time first",
        paragraphs: [
          "Most advice starts at bedtime. Start in the morning instead. Getting up at about the same time each day, weekends included, does more to steady your sleep than any product. Bedtime tends to follow within a week or two.",
          "Most adults do best with seven or more hours. Count back from your wake-up time to find a realistic hour for lights out.",
        ],
      },
      {
        heading: "Use light on purpose",
        paragraphs: [
          "Light tells your body what time it is. Open the curtains or step outside soon after waking, even when Portland is gray. Outdoor light on a cloudy morning is still far brighter than a kitchen lamp.",
          "In the last hour of the day, turn things down: fewer lamps, screens dimmer or in another room.",
        ],
      },
      {
        heading: "Change one thing at a time",
        list: [
          "Have your last coffee before early afternoon for two weeks and see what happens.",
          "Keep the bedroom cool, dark and quiet.",
          "Finish large meals and alcohol a few hours before bed.",
          "Keep naps short and before mid-afternoon.",
          "Move during the day. A walk counts.",
        ],
        after: "Try each change for a week or two before adding another, so you know which one helped.",
      },
      {
        heading: "When you are awake at 3am",
        paragraphs: [
          "If you have been awake for what feels like twenty minutes, get up. Sit somewhere dim, do something dull, and go back when you are sleepy. Lying there working at it teaches the brain that bed is a place for trying.",
        ],
      },
    ],
    getHelp: "Book a visit if poor sleep lasts more than a month, if you snore loudly and wake gasping, or if you feel sleepy while driving. If low mood comes with thoughts of harming yourself, call or text 988 now, or call 911 in immediate danger.",
  },
  {
    slug: "what-a-basic-blood-panel-measures",
    title: "What a basic blood panel measures",
    metaTitle: "What Does a Basic Blood Panel Measure?",
    metaDescription: "A plain-language look at the CBC, metabolic panel and lipid panel: what each one measures, how to prepare, and why one flagged number is rarely the story.",
    topic: "Visits",
    minutes: 5,
    image: "service-lab",
    alt: "Lab technician examining a small sample tube",
    excerpt: "Three small tubes, about thirty numbers. Here is what your doctor is looking for in them.",
    service: "lab-diagnostics",
    blocks: [
      {
        heading: "Complete blood count (CBC)",
        paragraphs: [
          "The CBC counts the cells in your blood. Red cells and hemoglobin carry oxygen, and low levels can go along with tiredness. White cells respond to infection and inflammation. Platelets help blood to clot.",
        ],
      },
      {
        heading: "Metabolic panel",
        paragraphs: [
          "This group looks at blood sugar, salts such as sodium and potassium, and markers of how the kidneys are working. A comprehensive panel adds liver markers and proteins. Doctors use it for routine checks and to see how the body is handling certain medicines.",
        ],
      },
      {
        heading: "Lipid panel",
        paragraphs: [
          "The lipid panel measures cholesterol and triglycerides. LDL is the one most often linked with build-up in the arteries. On its own the number means little. Your doctor reads it next to your age, blood pressure, family history and whether you smoke.",
        ],
      },
      {
        heading: "Getting ready",
        list: [
          "Ask whether your test needs fasting. Many do not.",
          "Drink water. It makes the draw easier.",
          "Mention every medicine and supplement. High-dose biotin, for example, can interfere with some tests.",
          "Tell the person drawing blood if you have fainted before, so you can lie down.",
        ],
      },
      {
        heading: "When a number is flagged",
        paragraphs: [
          "Reference ranges cover most healthy people, not all of them. A result just outside the range is common and may mean nothing. Trends matter more than a single value, which is one good reason to see the same doctor over time.",
        ],
      },
    ],
    getHelp: "A lab report cannot tell you whether you are safe right now. If you feel seriously unwell, with chest pain, trouble breathing, fainting or confusion, call 911 and do not wait for results.",
  },
  {
    slug: "a-heart-friendly-breakfast",
    title: "A heart-friendly breakfast, without the lecture",
    metaTitle: "Heart-Healthy Breakfast Ideas You Will Actually Eat",
    metaDescription: "Easy heart-healthy breakfast ideas built on fiber, fruit and less salt, plus how to read a cereal label and adapt the breakfast you already like.",
    topic: "Heart",
    minutes: 4,
    image: "guide-breakfast",
    alt: "Coffee beside a glass bowl of yogurt with berries, banana and granola in morning light",
    excerpt: "Keep the breakfast you like. Change one ingredient.",
    service: "chronic-care",
    blocks: [
      {
        heading: "Add before you take away",
        paragraphs: [
          "Food rules made of “no” rarely last past Thursday. It is easier to add something first. Fiber is the best candidate, since most people eat too little of it, and the soluble kind found in oats, beans and fruit can help lower LDL cholesterol.",
          "A handful of berries, a spoon of ground flaxseed or a slice of whole-grain toast is enough to begin.",
        ],
      },
      {
        heading: "Five breakfasts to try",
        list: [
          "Oatmeal with an apple grated in while it cooks, plus walnuts.",
          "Plain yogurt with berries, banana and a small handful of low-sugar granola.",
          "Whole-grain toast with mashed avocado, tomato and black pepper.",
          "Beans on toast with a soft egg.",
          "Last night’s vegetables, reheated and folded into a corn tortilla.",
        ],
      },
      {
        heading: "Read one line of the label",
        paragraphs: [
          "On cereal and granola, look at added sugar and fiber. On bread, look at sodium. Two loaves on the same shelf can differ by half. You only need to do this once per product, then buy the better one without thinking.",
        ],
      },
      {
        heading: "If you have a condition already",
        paragraphs: [
          "Diabetes, kidney disease and some medicines change what is right for you. Grapefruit, for example, interacts with certain prescriptions, and salt substitutes that contain potassium are not safe for everyone. Ask your doctor or pharmacist before making a big change.",
        ],
      },
    ],
    getHelp: "Food is slow medicine. Pressure or pain in the chest, pain spreading to an arm or the jaw, sudden shortness of breath or cold sweats need 911 immediately.",
  },
  {
    slug: "how-to-check-your-skin-at-home",
    title: "How to check your skin at home, once a month",
    metaTitle: "How to Check Your Skin at Home",
    metaDescription: "A ten-minute monthly skin check: where to look, what the ABCDE letters mean for moles, how to keep track with photos, and when to have a spot seen.",
    topic: "Everyday health",
    minutes: 5,
    image: "guide-skin-check",
    alt: "Woman with sunscreen on her cheeks looking into a bathroom mirror",
    excerpt: "Ten minutes, two mirrors and good light. You are not looking for a diagnosis, only for change.",
    service: "skin-checks",
    blocks: [
      {
        heading: "Choose a day you will remember",
        paragraphs: [
          "Once a month is a sensible rhythm for most people. After a shower works well, because you are undressed and the light is already on. Pick the first Sunday, or the day you pay rent.",
          "The first time takes longest. You are learning your own map of moles, freckles and scars, and after that you are only checking what is different.",
        ],
      },
      {
        heading: "Work from top to toe",
        list: [
          "Face, ears, neck and scalp. Part the hair in sections, or ask somebody to help.",
          "Chest, belly and both arms, including palms, nails and between the fingers.",
          "Back, shoulders and the backs of your legs, using a hand mirror in front of a large one.",
          "Legs and feet, including soles, toenails and between the toes.",
        ],
        after: "Skin cancer can appear in places that rarely see the sun, and on every skin tone, so do not skip the soles and nails.",
      },
      {
        heading: "The ABCDE of moles",
        list: [
          "Asymmetry: one half does not match the other.",
          "Border: the edge is uneven, notched or blurred.",
          "Color: several shades in one spot, or a color unlike your other moles.",
          "Diameter: larger than about 6 mm, the width of a pencil eraser, although some are smaller.",
          "Evolving: it is changing in size, shape, color or feel.",
        ],
        after: "A spot that looks unlike all your others deserves a visit too, even if it passes every letter.",
      },
      {
        heading: "Keep a simple record",
        paragraphs: [
          "Photograph any spot you are unsure about, in the same light, with a coin or ruler beside it. Note the date. Two photos a month apart tell a clinician more than the best description.",
        ],
      },
      {
        heading: "Look after the skin you have",
        paragraphs: [
          "Shade, a hat and long sleeves do a lot of the work. On skin that stays uncovered, use a broad-spectrum, water-resistant sunscreen of SPF 30 or higher, and put it on again about every two hours and after swimming or sweating. Clouds do not block all of the sun, not even in Portland.",
        ],
      },
    ],
    getHelp: "Book a visit soon for a spot that is new and growing, changing, itching or bleeding, or a sore that has not healed after a few weeks. Call 911 for a rash with trouble breathing or swelling of the face or throat.",
  },
  {
    slug: "talk-to-your-doctor-about-anxiety-or-low-mood",
    title: "How to talk to your doctor about anxiety or low mood",
    metaTitle: "Talking to Your Doctor About Anxiety or Low Mood",
    metaDescription: "How to start the conversation about anxiety or low mood: a first sentence, what to note beforehand, what your doctor may ask and what can happen next.",
    topic: "Visits",
    minutes: 5,
    image: "guide-mental-visit",
    alt: "Woman in a green coat writing in a notebook beside a cafe window",
    excerpt: "You do not have to explain it well. You only have to say it out loud once.",
    service: "mental-health",
    blocks: [
      {
        heading: "Borrow a first sentence",
        paragraphs: [
          "The opening is the hard part, so prepare it. “I have not been feeling like myself” is enough. So is “I worry most of the day and I cannot turn it off.” If saying it feels impossible, write it on paper and hand the paper over. Doctors see that often.",
          "Say it at the start of the visit, not at the door. You can also mention it when you book, simply by choosing a mental health visit.",
        ],
      },
      {
        heading: "Notes that help",
        list: [
          "When it began, and whether anything changed around that time.",
          "How you sleep, eat and concentrate on an ordinary day.",
          "What you have stopped doing that you used to enjoy.",
          "Medicines, supplements, alcohol, cannabis and caffeine. Nobody is keeping score.",
          "Anything that helps, even for an hour.",
        ],
        after: "A few words for each is plenty. A week of short notes beats one long memory.",
      },
      {
        heading: "What your doctor may ask",
        paragraphs: [
          "Many clinics use a short questionnaire about the past two weeks. It is a starting point, not a verdict. Your doctor may also ask about your physical health, because thyroid problems, for example, can look a lot like low mood.",
          "You will probably be asked directly whether you have thoughts of hurting yourself. It is a routine and caring question. An honest answer lets people help.",
        ],
      },
      {
        heading: "What can happen next",
        paragraphs: [
          "Common options are talking therapy, medicine, or both, along with changes to sleep, movement and daily load. Medicine for depression often needs several weeks to show its full effect, so a follow-up date matters. Do not stop it suddenly without speaking to your clinician.",
          "If the first plan does not suit you, say so. Changing course is part of the process, not a failure of it.",
        ],
      },
    ],
    getHelp: "Ask for a visit if low mood or worry has lasted two weeks or more, or gets in the way of work, sleep or the people you love. If you have thoughts of harming yourself, call or text 988 at any hour. In immediate danger, call 911.",
  },
];

export const guideTopics: GuideTopic[] = ["Visits", "Everyday health", "Children", "Heart"];
export const guideBySlug = (slug?: string) => guides.find((g) => g.slug === slug);
export const anchorId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
