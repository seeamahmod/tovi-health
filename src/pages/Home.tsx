import { BookingCta } from "../sections/BookingCta";
import { CareTeam } from "../sections/CareTeam";
import { FaqSection } from "../sections/FaqSection";
import { FirstVisit } from "../sections/FirstVisit";
import { Hero } from "../sections/Hero";
import { Locations } from "../sections/Locations";
import { Plans } from "../sections/Plans";
import { Prices } from "../sections/Prices";
import { Services } from "../sections/Services";
import { Story } from "../sections/Story";
import { Why } from "../sections/Why";

export function Home() {
  return (
    <>
      <Hero />
      <Plans />
      <Why />
      <Services />
      <FirstVisit />
      <CareTeam />
      <Prices />
      <Story />
      <Locations />
      <FaqSection />
      <BookingCta index="09" />
    </>
  );
}
