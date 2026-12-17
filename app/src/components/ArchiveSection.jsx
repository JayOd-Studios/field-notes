import Image from "next/image";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { archiveCards } from "../content.js";
import Reveal from "./Reveal.jsx";

export default function ArchiveSection() {
  return (
    <section className="archive" id="archive" aria-labelledby="archiveTitle">
      <Reveal as="header" className="section-head" index={0}>
        <div>
          <p className="kicker">From the archive</p>
          <h2 id="archiveTitle">Worth reading again</h2>
        </div>
        <p className="text-link static">
          <NumberTicker value={52} className="tracking-normal" /> pieces in the archive
        </p>
      </Reveal>

      <div className="archive-grid">
        {archiveCards.map((card, index) => (
          <Reveal as="article" className="archive-card" index={index} key={card.id}>
            <div className="plate">
              <Image
                src={card.image}
                alt={card.alt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="kicker">{card.kicker}</p>
            <h3>{card.title}</h3>
            <p className="muted">{card.blurb}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
