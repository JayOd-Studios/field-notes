import { motion, useReducedMotion } from "motion/react";

import AnimatedContent from "@/components/AnimatedContent";
import CountUp from "@/components/CountUp";

export default function PieceRow({ piece, index, hovered, filterEpoch }) {
  const reduceMotion = useReducedMotion();
  const number = Number.parseInt(piece.num, 10);

  return (
    <AnimatedContent
      key={`${piece.id}-${filterEpoch}`}
      direction="horizontal"
      distance={40}
      duration={0.65}
      delay={index * 0.07}
      threshold={0.1}
      trigger={filterEpoch > 0 ? "mount" : "scroll"}
      once
      role="listitem"
      className="piece-anim"
    >
      <div
        className="piece-row"
        data-kind={piece.kind}
        data-hovered={hovered ? "" : undefined}
      >
        <span className="num" aria-hidden="true">
          <CountUp
            from={0}
            to={number}
            prefix="0"
            duration={0.9}
            delay={index * 0.07}
            trigger="view"
            easing="easeOut"
          />
        </span>
        <div className="piece-main">
          <p className="kicker">{piece.label}</p>
          <motion.h3
            initial={{ x: 0 }}
            animate={{ x: hovered ? 8 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}
          >
            {piece.title}
          </motion.h3>
          <p className="piece-note">{piece.note}</p>
        </div>
        <div className="piece-end">
          <span className="piece-meta-pill">
            <motion.span
              className="piece-meta-fill"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: hovered ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="piece-meta-text">{piece.meta}</span>
          </span>
          <motion.span
            className="piece-arrow"
            aria-hidden="true"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -8 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            →
          </motion.span>
        </div>
      </div>
    </AnimatedContent>
  );
}
