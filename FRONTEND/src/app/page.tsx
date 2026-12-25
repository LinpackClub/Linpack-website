import { PrixHero } from "@/components/prix/PrixHero";
import { CompatMarquee } from "@/components/prix/CompatMarquee";
import { JourneySection } from "@/components/prix/JourneySection";
import { PlumTracksBand } from "@/components/prix/PlumTracksBand";
import { ImpactMapSection } from "@/components/prix/ImpactMapSection";
import { CalendarImpactSection } from "@/components/prix/CalendarImpactSection";
import { VoicesAccordionSection } from "@/components/prix/VoicesAccordionSection";
import { AskIdeSection } from "@/components/prix/AskIdeSection";
import { HighlightsTeamSection } from "@/components/prix/HighlightsTeamSection";
import { FaqSection } from "@/components/prix/FaqSection";
import { PalominoScrollCta } from "@/components/prix/PalominoScrollCta";

export default function HomePage() {
  return (
    <>
      <PrixHero />
      <CompatMarquee />
      <JourneySection />
      <PlumTracksBand />
      <ImpactMapSection />
      <CalendarImpactSection />
      <VoicesAccordionSection />
      <AskIdeSection />
      <HighlightsTeamSection />
      <FaqSection />
      <PalominoScrollCta />
    </>
  );
}
