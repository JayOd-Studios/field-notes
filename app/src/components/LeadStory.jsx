import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import ScrollReveal from "@/components/ScrollReveal";
import SplitText from "@/components/SplitText";

import leadImage from "../assets/field-lead.webp";
import { gsap } from "../gsap.js";
import { useMotionReady } from "../motion.jsx";

const STANDFIRST =
  "Forty miles of coast path, and the villages that are no longer there. What the map leaves out is the part worth walking for.";
const QUOTE = "“The road was there. The village was not.”";

export default function LeadStory() {
  const motionReady = useMotionReady();
  const leadRef = useRef(null);
  const plateRef = useRef(null);
  const imageRef = useRef(null);
  const quoteRef = useRef(null);
  const citeRef = useRef(null);

  useGSAP(
    () => {
      const plate = plateRef.current;
      const image = imageRef.current;
      if (!plate || !image) return;

      if (!motionReady) {
        gsap.set(plate, { clearProps: "clipPath" });
        gsap.set(image, { clearProps: "transform" });
        return;
      }

      gsap.set(plate, { clipPath: "inset(8% 6% 8% 6%)" });
      gsap.set(image, { scale: 1.15, yPercent: -8 });

      const intro = gsap.timeline({ defaults: { ease: "power3.inOut" } });
      intro
        .to(plate, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 }, 0)
        .to(image, { scale: 1, duration: 1.4 }, 0);

      gsap.to(image, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: plate,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    },
    { scope: leadRef, dependencies: [motionReady] }
  );

  useGSAP(
    () => {
      const quote = quoteRef.current;
      const cite = citeRef.current;
      if (!quote || !cite) return;

      if (!motionReady) {
        gsap.set(cite, { clearProps: "opacity,transform" });
        return;
      }

      gsap.fromTo(
        cite,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: quote,
            start: "bottom 95%",
            end: "bottom 70%",
            scrub: true
          }
        }
      );
    },
    { scope: leadRef, dependencies: [motionReady] }
  );

  return (
    <article className="lead" id="lead" ref={leadRef}>
      <figure className="lead-art">
        <div className="plate" ref={plateRef}>
          <div className="lead-parallax" ref={imageRef}>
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
        </div>
        <BlurFade className="lead-caption" delay={1.25} duration={0.6} offset={6} blur="6px">
          <figcaption>The coast path, looking north. Photograph by Petra Nesti.</figcaption>
        </BlurFade>
      </figure>

      <div className="lead-copy">
        <TextAnimate
          as="p"
          className="kicker lead-kicker"
          animation="blurInUp"
          by="character"
          duration={0.5}
          delay={0.15}
          startOnView={false}
        >
          Essay · Walking
        </TextAnimate>

        <SplitText
          text="The long walk home"
          tag="h1"
          splitType="lines"
          mask
          effect="rise"
          trigger="load"
          delay={120}
          duration={1.1}
          textAlign="left"
          className="lead-title"
        />

        <TextGenerateEffect
          words={STANDFIRST}
          className="standfirst"
          duration={0.5}
          delay={1.15}
          staggerDelay={0.08}
        />

        <div className="byline">
          <span className="monogram" aria-hidden="true">ME</span>
          <p>By Maya Ellis<br /><span className="muted">6 min read · 12 October 2026</span></p>
        </div>

        <p className="opening">
          <span className="dropcap">T</span>he road ends where the chapel used to be. There is a gate, a stile, and then a mile of gorse that the Ordnance Survey still insists is a lane. I had come for the walk and stayed for the correction: the map is not wrong, exactly. It is simply describing a place that has been gone since 1974.
        </p>

        <p>
          Everyone I met on the path had a different version of the same story. A school that closed. A ferry that stopped. A postmistress who kept the keys to a building nobody owned. The coast does not erase these things so much as file them under a different heading.
        </p>

        <div className="pull-quote-block">
          <div ref={quoteRef}>
            <ScrollReveal
              baseOpacity={0.15}
              enableBlur
              baseRotation={0}
              blurStrength={4}
              wordAnimationEnd="bottom bottom"
              containerClassName="pull-quote"
              textClassName="pull-quote-text"
            >
              {QUOTE}
            </ScrollReveal>
          </div>
          <cite className="pull-quote-cite" ref={citeRef}>
            From chapter two, <em>The Long Walk Home</em>
          </cite>
        </div>

        <p>
          By the time the light went, I had walked eleven miles and written four pages of notes, three of which were about the weather. The fourth was a list of names, copied from a noticeboard inside the village hall: a committee, it seemed, for a village with no one left to serve on it.
        </p>
      </div>
    </article>
  );
}
