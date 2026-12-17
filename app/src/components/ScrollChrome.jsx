import { useEffect, useRef, useState } from "react";
import { useMotion } from "../motion.jsx";

export default function ScrollChrome() {
  const motion = useMotion();
  const barRef = useRef(null);
  const railRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.width = `${(ratio * 100).toFixed(2)}%`;
      if (railRef.current) railRef.current.style.transform = `scaleY(${ratio.toFixed(4)})`;
      ticking = false;
    };

    const request = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("load", update);

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      window.removeEventListener("load", update);
    };
  }, [motion]);

  return (
    <>
      <div className="progress" aria-hidden="true">
        <span ref={barRef} />
      </div>
      {motion && mounted && (
        <div className="reading-rail" aria-hidden="true">
          <span ref={railRef} />
        </div>
      )}
    </>
  );
}
