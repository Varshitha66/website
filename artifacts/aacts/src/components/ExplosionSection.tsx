import { useRef, useEffect } from "react";
import { CinematicCanvas } from "./CinematicCanvas";

const TOTAL_FRAMES = 240;
const explosionFrame = (i: number) =>
  `/frames/explosion/frame_${String(i).padStart(6, "0")}.jpg`;

interface ExplosionSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  progressRef: React.MutableRefObject<number>;
}

export function ExplosionSection({ sectionRef, progressRef }: ExplosionSectionProps) {
  const seg1Ref = useRef<HTMLDivElement>(null);
  const seg2Ref = useRef<HTMLDivElement>(null);
  const seg3Ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const applySegment = (
      el: HTMLDivElement | null,
      opacity: number,
      ty: number
    ) => {
      if (!el) return;
      el.style.opacity = String(Math.max(0, Math.min(1, opacity)));
      el.style.transform = `translate(-50%, ${ty}px)`;
      el.style.pointerEvents = opacity > 0.05 ? "auto" : "none";
    };

    const tick = () => {
      const p = progressRef.current;

      // Segment 1: full at 0–0.25, fade out 0.25–0.36
      let op1 = 1, ty1 = 0;
      if (p <= 0.25) {
        op1 = 1; ty1 = 0;
      } else if (p < 0.36) {
        op1 = 1 - (p - 0.25) / 0.11;
        ty1 = -20 * (1 - op1);
      } else {
        op1 = 0;
      }
      applySegment(seg1Ref.current, op1, ty1);

      // Segment 2: fade in 0.33–0.42, hold, fade out 0.58–0.66
      let op2 = 0, ty2 = 0;
      if (p >= 0.33 && p < 0.43) {
        op2 = (p - 0.33) / 0.1;
        ty2 = 30 * (1 - op2);
      } else if (p >= 0.43 && p < 0.58) {
        op2 = 1; ty2 = 0;
      } else if (p >= 0.58 && p < 0.68) {
        op2 = 1 - (p - 0.58) / 0.1;
        ty2 = -20 * (1 - op2);
      }
      applySegment(seg2Ref.current, op2, ty2);

      // Segment 3: fade in 0.66–0.76, hold to end
      let op3 = 0, ty3 = 0;
      if (p >= 0.66 && p < 0.76) {
        op3 = (p - 0.66) / 0.1;
        ty3 = 30 * (1 - op3);
      } else if (p >= 0.76) {
        op3 = 1; ty3 = 0;
      }
      applySegment(seg3Ref.current, op3, ty3);

      rafRef.current = requestAnimationFrame(tick);
    };

    // Start immediately visible for segment 1
    if (seg1Ref.current) {
      seg1Ref.current.style.opacity = "1";
      seg1Ref.current.style.transform = "translate(-50%, 0px)";
      seg1Ref.current.style.pointerEvents = "auto";
    }

    tick();
    return () => cancelAnimationFrame(rafRef.current);
  }, [progressRef]);

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} className="relative w-full h-[800vh]">
      <div className="sticky top-0 w-full overflow-hidden" style={{ height: "100vh" }}>
        <CinematicCanvas
          progressRef={progressRef}
          totalFrames={TOTAL_FRAMES}
          frameUrl={explosionFrame}
          id="explosion-canvas"
        />

        {/* Dark gradient overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: "35%",
            background: "linear-gradient(to top, #000 0%, transparent 100%)",
          }}
        />

        {/* Content overlays */}
        <div className="absolute inset-x-0 top-0 pointer-events-none" style={{ marginTop: "12vh" }}>
          {/* Segment 1 */}
          <div
            ref={seg1Ref}
            className="absolute left-1/2 w-[90%] max-w-3xl glass-panel p-10 text-center"
            style={{ transform: "translate(-50%, 0px)", opacity: 1 }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-glow">
              Threats evolve faster than traditional systems.
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
              Chemical threats spread rapidly across critical infrastructure, creating devastating
              consequences for operations and public safety.
            </p>
          </div>

          {/* Segment 2 */}
          <div
            ref={seg2Ref}
            className="absolute left-1/2 w-[90%] max-w-3xl glass-panel p-10 text-center"
            style={{ transform: "translate(-50%, 0px)", opacity: 0 }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-glow">
              Critical environments require intelligent protection.
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
              Airports, military zones, border control, shipping hubs, and public infrastructure
              remain vulnerable to hazardous chemical exposure.
            </p>
          </div>

          {/* Segment 3 */}
          <div
            ref={seg3Ref}
            className="absolute left-1/2 w-[90%] max-w-4xl glass-panel p-10 text-center"
            style={{ transform: "translate(-50%, 0px)", opacity: 0 }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-glow">
              Advanced Active Chemical Threat Scanning
              <br />
              <span className="text-primary text-glow-primary">AACTS®</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed font-light mb-4">
              Redefining security with patented real-time chemical threat detection systems
              designed for critical environments.
            </p>
            <p className="text-lg text-white/70 leading-relaxed font-light mb-10">
              Committed to safeguarding lives and assets through intelligent active detection
              technologies.
            </p>
            <button
              className="group relative inline-flex items-center justify-center px-8 py-4 font-display text-xl tracking-widest text-primary border border-primary transition-all duration-300 hover:text-black pointer-events-auto"
              style={{ boxShadow: "0 0 20px rgba(0,191,255,0.35)" }}
              data-testid="button-explore-now"
              onClick={() => {
                const s2 = document.querySelector(".product-section");
                if (s2) s2.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="relative z-10">Explore Now</span>
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
