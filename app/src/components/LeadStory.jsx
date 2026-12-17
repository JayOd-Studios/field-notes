import Image from "next/image";
import leadImage from "../assets/field-lead.webp";
import Reveal from "./Reveal.jsx";

export default function LeadStory({ leadArtRef }) {
  return (
    <article className="lead" id="lead">
      <Reveal as="figure" className="lead-art" index={0} innerRef={leadArtRef}>
        <div className="plate">
          <Image
            src={leadImage}
            alt="A narrow grass path winding between ferns toward a green headland and the sea."
            width={1200}
            height={1500}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <figcaption>The coast path, looking north. Photograph by Petra Nesti.</figcaption>
      </Reveal>

      <div className="lead-copy">
        <Reveal as="p" className="kicker" index={1}>
          Essay <span aria-hidden="true">·</span> Walking
        </Reveal>
        <Reveal as="h1" index={2}>The long walk home</Reveal>
        <Reveal as="p" className="standfirst" index={3}>
          Forty miles of coast path, and the villages that are no longer there. What the map leaves out is the part worth walking for.
        </Reveal>
        <Reveal as="div" className="byline" index={0}>
          <span className="monogram" aria-hidden="true">ME</span>
          <p>By Maya Ellis<br /><span className="muted">6 min read · 12 October 2026</span></p>
        </Reveal>

        <Reveal as="p" className="opening" index={0}>
          <span className="dropcap">T</span>he road ends where the chapel used to be. There is a gate, a stile, and then a mile of gorse that the Ordnance Survey still insists is a lane. I had come for the walk and stayed for the correction: the map is not wrong, exactly. It is simply describing a place that has been gone since 1974.
        </Reveal>

        <Reveal as="p" index={1}>
          Everyone I met on the path had a different version of the same story. A school that closed. A ferry that stopped. A postmistress who kept the keys to a building nobody owned. The coast does not erase these things so much as file them under a different heading.
        </Reveal>

        <Reveal as="blockquote" index={2}>
          <p>“The road was there. The village was not.”</p>
          <cite>From chapter two, <em>The Long Walk Home</em></cite>
        </Reveal>

        <Reveal as="p" index={3}>
          By the time the light went, I had walked eleven miles and written four pages of notes, three of which were about the weather. The fourth was a list of names, copied from a noticeboard inside the village hall: a committee, it seemed, for a village with no one left to serve on it.
        </Reveal>
      </div>
    </article>
  );
}
