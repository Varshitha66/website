import { useRef, useEffect } from "react";
import { ExplosionSection } from "../components/ExplosionSection";
import { ProductSection } from "../components/ProductSection";
import { Navbar } from "../components/Navbar";

export default function Home() {
  const s1SectionRef = useRef<HTMLElement>(null);
  const s2SectionRef = useRef<HTMLElement>(null);
  const s1ProgressRef = useRef(0);
  const s2ProgressRef = useRef(0);
  const globalProgressRef = useRef(0);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

    const updateProgress = () => {
      const vh = window.innerHeight;
      const totalHeight = document.body.scrollHeight - vh;

      const s1 = s1SectionRef.current;
      const s2 = s2SectionRef.current;

      if (s1) {
        const rect = s1.getBoundingClientRect();
        s1ProgressRef.current = clamp(-rect.top / (s1.offsetHeight - vh), 0, 1);
      }
      if (s2) {
        const rect = s2.getBoundingClientRect();
        s2ProgressRef.current = clamp(-rect.top / (s2.offsetHeight - vh), 0, 1);
      }

      globalProgressRef.current = totalHeight > 0
        ? clamp(window.scrollY / totalHeight, 0, 1)
        : 0;
    };

    // RAF loop to keep progress bar smooth
    let raf = 0;
    const tick = () => {
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleY(${globalProgressRef.current})`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative w-full bg-black">
      <Navbar />

      <div className="noise-overlay" />
      <div className="vignette" />

      {/* Scroll progress bar */}
      <div className="progress-bar">
        <div ref={progressFillRef} className="progress-fill" style={{ transform: "scaleY(0)" }} />
      </div>

      <ExplosionSection sectionRef={s1SectionRef} progressRef={s1ProgressRef} />
      <ProductSection sectionRef={s2SectionRef} progressRef={s2ProgressRef} />
    </div>
  );
}
