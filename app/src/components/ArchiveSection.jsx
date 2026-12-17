import AnimatedContent from "@/components/AnimatedContent";
import SplitText from "@/components/SplitText";
import { NumberTicker } from "@/components/ui/number-ticker";
import { archiveCards } from "../content.js";
import ArchiveCard from "./ArchiveCard.jsx";

export default function ArchiveSection() {
  return (
    <section className="archive" id="archive" aria-labelledby="archiveTitle">
      <header className="section-head">
        <div>
          <p className="kicker">From the archive</p>
          <div id="archiveTitle" className="section-title-wrap">
            <SplitText
              text="Worth reading again"
              tag="h2"
              splitType="words"
              mask
              effect="rise"
              trigger="view"
              delay={70}
              duration={0.9}
              textAlign="left"
              className="section-title"
            />
          </div>
        </div>
        <p className="text-link static">
          <NumberTicker value={52} className="number-inline" /> pieces in the archive
        </p>
      </header>

      <AnimatedContent
        className="archive-grid"
        direction="vertical"
        distance={60}
        stagger={0.15}
        duration={0.8}
        ease="power3.out"
        threshold={0.1}
        once
      >
        {archiveCards.map((card) => (
          <ArchiveCard key={card.id} card={card} />
        ))}
      </AnimatedContent>
    </section>
  );
}
