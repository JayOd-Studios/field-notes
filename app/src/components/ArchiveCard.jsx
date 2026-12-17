"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import GlareHover from "@/components/GlareHover";
import TiltedCard from "@/components/TiltedCard";
import { gsap } from "../gsap.js";
import { useMotionReady } from "../motion.jsx";

export default function ArchiveCard({ card }) {
  const motionReady = useMotionReady();
  const cardRef = useRef(null);
  const parallaxRef = useRef(null);

  useGSAP(
    () => {
      const frame = cardRef.current;
      const media = parallaxRef.current;
      const image = media?.querySelector("img");
      if (!frame || !media || !image) return;

      if (!motionReady) {
        gsap.set(media, { clearProps: "transform" });
        gsap.set(image, { clearProps: "filter" });
        return;
      }

      gsap.fromTo(
        media,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );

      gsap.fromTo(
        image,
        { filter: "grayscale(0.72)" },
        {
          filter: "grayscale(0)",
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top 85%",
            end: "center center",
            scrub: true
          }
        }
      );
    },
    { scope: cardRef, dependencies: [motionReady] }
  );

  return (
    <article className="archive-card" ref={cardRef}>
      <div className="archive-tilt-frame">
        <TiltedCard
          containerWidth="100%"
          containerHeight="100%"
          imageWidth="100%"
          imageHeight="100%"
          rotateAmplitude={motionReady ? 5 : 0}
          scaleOnHover={motionReady ? 1.015 : 1}
          showTooltip={false}
          glare={0}
          shadow={motionReady ? 0.25 : 0}
          perspective={900}
          smoothness={0.7}
          parallax={0.5}
          intro={false}
          floating={false}
          gyroscope={false}
          trackWindow={false}
          flipOnClick={false}
          radius={2}
          className="archive-tilt"
        >
          <div className="archive-media">
            <div className="archive-parallax" ref={parallaxRef}>
              <Image
                src={card.image}
                alt={card.alt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <GlareHover
            className="archive-glare"
            width="100%"
            height="100%"
            background="transparent"
            borderRadius="2px"
            borderColor="transparent"
            glareColor="#ffffff"
            glareOpacity={0.16}
            glareAngle={-35}
            glareSize={28}
            variant="sheen"
            transitionDuration={700}
            mode="hover"
            rimGlint={false}
            blendMode="screen"
          >
            <span className="sr-only" />
          </GlareHover>
        </TiltedCard>
      </div>
      <p className="kicker">{card.kicker}</p>
      <h3>{card.title}</h3>
      <p className="muted">{card.blurb}</p>
    </article>
  );
}
