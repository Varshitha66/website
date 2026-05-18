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
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const applySegment = (
      el: HTMLDivElement | null,
      opacity: number,
      ty: number,
      blur: number
    ) => {
      if (!el) return;
      const op = Math.max(0, Math.min(1, opacity));
      el.style.opacity = String(op);
      el.style.transform = `translateX(-50%) translateY(${ty}px)`;
      el.style.filter = `blur(${blur}px)`;
      el.style.pointerEvents = op > 0.05 ? "auto" : "none";
    };

    const tick = () => {
      const p = progressRef.current;

      // Canvas subtle parallax — scale + slight drift
      if (canvasWrapRef.current) {
        const drift = p * -18;
        canvasWrapRef.current.style.transform = `scale(1.06) translateY(${drift}px)`;
      }

      // Segment 1: fully visible at 0, fade out 0.25–0.36
      let op1 = 1, ty1 = 0, bl1 = 0;
      if (p <= 0.25) {
        op1 = 1; ty1 = 0; bl1 = 0;
      } else if (p < 0.37) {
        const t = (p - 0.25) / 0.12;
        op1 = 1 - t;
        ty1 = -22 * t;
        bl1 = 6 * t;
      } else {
        op1 = 0; bl1 = 0;
      }
      applySegment(seg1Ref.current, op1, ty1, bl1);

      // Segment 2: fade in 0.33–0.44, hold, fade out 0.58–0.68
      let op2 = 0, ty2 = 0, bl2 = 0;
      if (p >= 0.33 && p < 0.44) {
        const t = (p - 0.33) / 0.11;
        op2 = t; ty2 = 28 * (1 - t); bl2 = 7 * (1 - t);
      } else if (p >= 0.44 && p < 0.58) {
        op2 = 1; ty2 = 0; bl2 = 0;
      } else if (p >= 0.58 && p < 0.69) {
        const t = (p - 0.58) / 0.11;
        op2 = 1 - t; ty2 = -22 * t; bl2 = 6 * t;
      }
      applySegment(seg2Ref.current, op2, ty2, bl2);

      // Segment 3: fade in 0.66–0.78, hold to end
      let op3 = 0, ty3 = 0, bl3 = 0;
      if (p >= 0.66 && p < 0.79) {
        const t = (p - 0.66) / 0.13;
        op3 = t; ty3 = 28 * (1 - t); bl3 = 7 * (1 - t);
      } else if (p >= 0.79) {
        op3 = 1; ty3 = 0; bl3 = 0;
      }
      applySegment(seg3Ref.current, op3, ty3, bl3);

      rafRef.current = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(rafRef.current);
  }, [progressRef]);

  const headingStyle: React.CSSProperties = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "clamp(42px, 5vw, 82px)",
    lineHeight: 0.95,
    letterSpacing: "-0.05em",
    fontWeight: 600,
    color: "#fff",
    marginBottom: "28px",
    textShadow: "0 2px 24px rgba(0,0,0,0.6), 0 0 80px rgba(0,0,0,0.4)",
  };

  const bodyStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "16px",
    lineHeight: 1.75,
    letterSpacing: "-0.01em",
    color: "rgba(255,255,255,0.72)",
    maxWidth: "640px",
    margin: "0 auto",
    textShadow: "0 2px 16px rgba(0,0,0,0.5)",
  };

  const segmentStyle: React.CSSProperties = {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    textAlign: "center",
    width: "90%",
    maxWidth: "780px",
    willChange: "opacity, transform, filter",
  };

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} className="relative w-full h-[800vh]">
      <div className="sticky top-0 w-full overflow-hidden" style={{ height: "100vh" }}>

        {/* Canvas with parallax wrapper */}
        <div
          ref={canvasWrapRef}
          style={{
            position: "absolute",
            inset: "-6%",
            transformOrigin: "center center",
            willChange: "transform",
          }}
        >
          <CinematicCanvas
            progressRef={progressRef}
            totalFrames={TOTAL_FRAMES}
            frameUrl={explosionFrame}
            id="explosion-canvas"
          />
        </div>

        {/* Radial vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.38) 100%)",
            zIndex: 2,
          }}
        />

        {/* Top gradient for text readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "65%",
            pointerEvents: "none",
            background: "linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.12) 60%, transparent 100%)",
            zIndex: 2,
          }}
        />

        {/* Bottom fade */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "32%",
            pointerEvents: "none",
            background: "linear-gradient(to top, #000 0%, transparent 100%)",
            zIndex: 2,
          }}
        />

        {/* Content overlays */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 10,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: "140px",
          }}
        >
          {/* Segment 1 */}
          <div ref={seg1Ref} style={{ ...segmentStyle, opacity: 1, filter: "blur(0px)" }}>
            <h2 style={headingStyle}>
              Threats evolve faster than<br />traditional systems.
            </h2>
            <p style={bodyStyle}>
              Chemical threats spread rapidly across critical infrastructure, creating
              devastating consequences for operations and public safety.
            </p>
          </div>

          {/* Segment 2 */}
          <div ref={seg2Ref} style={{ ...segmentStyle, opacity: 0, filter: "blur(7px)" }}>
            <h2 style={headingStyle}>
              Critical environments require<br />intelligent protection.
            </h2>
            <p style={bodyStyle}>
              Airports, military zones, border control, shipping hubs, and public
              infrastructure remain vulnerable to hazardous chemical exposure.
            </p>
          </div>

          {/* Segment 3 */}
          <div ref={seg3Ref} style={{ ...segmentStyle, opacity: 0, filter: "blur(7px)" }}>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#B7FF5E",
                marginBottom: "24px",
                textShadow: "0 0 20px rgba(183,255,94,0.4)",
              }}
            >
              Introducing
            </div>
            <h1
              style={{
                ...headingStyle,
                fontSize: "clamp(36px, 4.5vw, 72px)",
                marginBottom: "20px",
              }}
            >
              Advanced Active Chemical<br />
              <span style={{ color: "#B7FF5E", textShadow: "0 0 30px rgba(183,255,94,0.5), 0 0 80px rgba(183,255,94,0.2)" }}>
                Threat Scanning
              </span>
            </h1>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                marginBottom: "28px",
                textShadow: "0 2px 12px rgba(0,0,0,0.5)",
              }}
            >
              AACTS® — Patented Detection Technology
            </div>
            <p style={{ ...bodyStyle, marginBottom: "12px" }}>
              Redefining security with patented real-time chemical threat detection
              systems designed for critical environments.
            </p>
            <p style={{ ...bodyStyle, color: "rgba(255,255,255,0.45)", marginBottom: "44px" }}>
              Committed to safeguarding lives and assets through intelligent active detection technologies.
            </p>
            <button
              data-testid="button-explore-now"
              style={{
                background: "rgba(255,255,255,0.92)",
                color: "#000",
                border: "none",
                borderRadius: "999px",
                padding: "16px 34px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                pointerEvents: "auto",
                boxShadow: "0 10px 40px rgba(255,255,255,0.12)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "scale(1.04)";
                el.style.boxShadow = "0 14px 50px rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "scale(1)";
                el.style.boxShadow = "0 10px 40px rgba(255,255,255,0.12)";
              }}
              onClick={() => {
                const s2 = document.querySelector(".product-section");
                if (s2) s2.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
