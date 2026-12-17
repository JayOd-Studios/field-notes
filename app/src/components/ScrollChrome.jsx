import { useEffect, useRef, useState } from "react";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { useMotion } from "../motion.jsx";

export default function ScrollChrome() {
  const motion = useMotion();
  const railRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!motion) return;
    let ticking = false;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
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
      <ScrollProgress className="fn-progress" aria-hidden="true" />
      {motion && mounted && (
        <div className="reading-rail" aria-hidden="true">
          <span ref={railRef} />
        </div>
      )}
    </>
  );
}
