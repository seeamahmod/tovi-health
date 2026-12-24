export type Job = { id: string; title: string; team: "Clinical" | "Front desk" | "Lab"; clinic: string; hours: string; text: string; tasks: string[]; bring: string[] };

export const jobs: Job[] = [
  {
    id: "family-physician",
    title: "Family physician",
    team: "Clinical",
    clinic: "Pearl District",
    hours: "4 days a week",
    text: "A panel kept small on purpose, forty minutes for new patients, and a colleague next door to think out loud with.",
    tasks: ["Care for adults and children across the full age range", "Share on-call by phone, one week in six", "Meet the team every Wednesday to discuss difficult cases"],
    bring: ["Board certification in family medicine", "An active Oregon license or a plan to get one", "Comfort with saying “I don’t know yet”"],
  },
  {
    id: "medical-assistant",
    title: "Medical assistant",
    team: "Clinical",
    clinic: "Sellwood",
    hours: "Full time",
    text: "You are the first person patients sit down with. You set the pace for the rest of the visit.",
    tasks: ["Greet patients, take vitals and prepare rooms", "Give vaccines and assist with simple procedures", "Follow up by phone after sick visits"],
    bring: ["Medical assistant certification", "Experience with children is a plus", "A steady, friendly way with nervous people"],
  },
  {
    id: "phlebotomist",
    title: "Phlebotomist",
    team: "Lab",
    clinic: "Both clinics",
    hours: "Part time, mornings",
    text: "Gentle hands and good jokes. Around twenty draws in a morning, never forty.",
    tasks: ["Draw blood from adults and older children", "Label, store and send samples correctly", "Keep the lab stocked, clean and calm"],
    bring: ["Phlebotomy certification", "One year of experience", "Patience with small veins and big fears"],
  },
  {
    id: "front-desk",
    title: "Front desk coordinator",
    team: "Front desk",
    clinic: "Pearl District",
    hours: "Full time, one weekend a month",
    text: "You answer the phone within three rings and know what a deductible is, or are willing to learn.",
    tasks: ["Book visits and help patients find the right clinician", "Explain prices and check coverage before the visit", "Keep the lobby welcoming, plants included"],
    bring: ["Two years in a role with people", "Clear, warm phone manner", "Spanish, Korean, French or Tamil is welcome"],
  },
];
