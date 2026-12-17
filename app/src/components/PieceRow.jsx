import { useEffect, useRef, useState } from "react";
import { useMotion } from "../motion.jsx";

export default function PieceRow({ piece, index, visible, filterEpoch }) {
  const ref = useRef(null);
  const motion = useMotion();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!motion || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setInView(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [motion, visible]);

  useEffect(() => {
    if (!motion || filterEpoch === 0 || !visible) return;
    const node = ref.current;
    if (!node || typeof node.animate !== "function") return;

    const animation = node.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" }
      ],
      {
        duration: 340,
        delay: index * 36,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both"
      }
    );

    return () => animation.cancel();
  }, [filterEpoch, visible, motion, index]);

  return (
    <li
      ref={ref}
      hidden={!visible}
      data-kind={piece.kind}
      className={`will-reveal${inView ? " is-in" : ""}`}
      style={{ "--reveal-i": index % 6 }}
    >
      <span className="num" aria-hidden="true">{piece.num}</span>
      <div className="piece-main">
        <p className="kicker">{piece.label}</p>
        <h3>{piece.title}</h3>
        <p className="piece-note">{piece.note}</p>
      </div>
      <p className="piece-meta">{piece.meta}</p>
    </li>
  );
}
