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
        op1 = 1 - t; ty1 = -22 * t; bl1 = 6 * t;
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
    fontSize: "clamp(52px, 6.5vw, 110px)",
    lineHeight: 0.9,
    letterSpacing: "-0.07em",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "32px",
    textShadow: "0 0 60px rgba(255,122,0,0.12), 0 0 120px rgba(255,122,0,0.06), 0 4px 30px rgba(0,0,0,0.7)",
  };

  const bodyStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "18px",
    lineHeight: 1.9,
    color: "rgba(255,255,255,0.72)",
    maxWidth: "760px",
    margin: "0 auto",
    textShadow: "0 2px 16px rgba(0,0,0,0.5)",
  };

  const segmentStyle: React.CSSProperties = {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    textAlign: "center",
    width: "88%",
    maxWidth: "880px",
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
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.42) 100%)", zIndex: 2 }} />

        {/* Top gradient */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "60%", pointerEvents: "none", background: "linear-gradient(to bottom, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)", zIndex: 2 }} />

        {/* Bottom fade */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "32%", pointerEvents: "none", background: "linear-gradient(to top, #000 0%, transparent 100%)", zIndex: 2 }} />

        {/* Ambient orb */}
        <div
          className="ambient-orb"
          style={{
            position: "absolute",
            top: "30%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "70vw",
            height: "70vw",
            background: "radial-gradient(circle, rgba(255,122,0,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 3,
          }}
        />

        {/* ── Tactical HUD Overlay ── */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 6 }}>
          {/* Corner brackets */}
          <div style={{ position: "absolute", top: 36, left: 40, width: 52, height: 52, borderTop: "1px solid rgba(255,122,0,0.5)", borderLeft: "1px solid rgba(255,122,0,0.5)" }} />
          <div style={{ position: "absolute", top: 36, right: 40, width: 52, height: 52, borderTop: "1px solid rgba(255,122,0,0.5)", borderRight: "1px solid rgba(255,122,0,0.5)" }} />
          <div style={{ position: "absolute", bottom: 36, left: 40, width: 52, height: 52, borderBottom: "1px solid rgba(255,122,0,0.5)", borderLeft: "1px solid rgba(255,122,0,0.5)" }} />
          <div style={{ position: "absolute", bottom: 36, right: 40, width: 52, height: 52, borderBottom: "1px solid rgba(255,122,0,0.5)", borderRight: "1px solid rgba(255,122,0,0.5)" }} />

          {/* HUD data labels — top left */}
          <div style={{ position: "absolute", top: 44, left: 104, display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              className="hud-blink"
              style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#FF7A00", boxShadow: "0 0 8px rgba(255,122,0,0.8)" }}
            />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,122,0,0.7)" }}>
              System Active
            </span>
          </div>

          {/* HUD data labels — top right */}
          <div style={{ position: "absolute", top: 44, right: 104, display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)" }}>
              AACTS® 3000
            </span>
            <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgba(255,255,255,0.25)" }} />
          </div>

          {/* Scanning line */}
          <div className="hud-scan-line" />

          {/* Side vertical tick marks */}
          {[20, 35, 50, 65, 80].map((pct) => (
            <div
              key={pct}
              style={{
                position: "absolute",
                left: "40px",
                top: `${pct}%`,
                width: "10px",
                height: "1px",
                background: "rgba(255,122,0,0.3)",
              }}
            />
          ))}
          {[20, 35, 50, 65, 80].map((pct) => (
            <div
              key={pct}
              style={{
                position: "absolute",
                right: "40px",
                top: `${pct}%`,
                width: "10px",
                height: "1px",
                background: "rgba(255,122,0,0.3)",
              }}
            />
          ))}

          {/* Bottom HUD bar */}
          <div style={{ position: "absolute", bottom: 44, left: 104, right: 104, height: "1px", background: "linear-gradient(to right, rgba(255,122,0,0.28), rgba(255,122,0,0.06), rgba(255,122,0,0.28))" }} />

          {/* Bottom data labels */}
          <div style={{ position: "absolute", bottom: 30, left: 104, fontFamily: "'Inter', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
            Advanced Active Chemical Threat Scanning
          </div>
          <div style={{ position: "absolute", bottom: 30, right: 104, fontFamily: "'Inter', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
            Patented Technology
          </div>
        </div>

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
            paddingTop: "160px",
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

          {/* Segment 3 — AACTS reveal with tactical frame */}
          <div ref={seg3Ref} style={{ ...segmentStyle, opacity: 0, filter: "blur(7px)" }}>
            {/* Cut-corner tactical frame */}
            <div
              className="cut-corner-lg"
              style={{
                position: "relative",
                padding: "52px 56px 56px",
                background: "linear-gradient(135deg, rgba(255,255,255,0.018), rgba(255,122,0,0.025))",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                border: "1px solid rgba(255,122,0,0.14)",
                boxShadow: "0 0 80px rgba(255,122,0,0.08), inset 0 0 40px rgba(255,122,0,0.03)",
              }}
            >
              {/* Frame corner brackets */}
              <div style={{ position: "absolute", top: 12, left: 12, width: 20, height: 20, borderTop: "1.5px solid rgba(255,122,0,0.7)", borderLeft: "1.5px solid rgba(255,122,0,0.7)" }} />
              <div style={{ position: "absolute", top: 12, right: 12, width: 20, height: 20, borderTop: "1.5px solid rgba(255,122,0,0.7)", borderRight: "1.5px solid rgba(255,122,0,0.7)" }} />
              <div style={{ position: "absolute", bottom: 12, left: 12, width: 20, height: 20, borderBottom: "1.5px solid rgba(255,122,0,0.7)", borderLeft: "1.5px solid rgba(255,122,0,0.7)" }} />
              <div style={{ position: "absolute", bottom: 12, right: 12, width: 20, height: 20, borderBottom: "1.5px solid rgba(255,122,0,0.7)", borderRight: "1.5px solid rgba(255,122,0,0.7)" }} />

              {/* Frame top center notch */}
              <div style={{ position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)", width: "80px", height: "2px", background: "#FF7A00", boxShadow: "0 0 12px rgba(255,122,0,0.8)" }} />

              <div
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.26em", textTransform: "uppercase", color: "#FF7A00", marginBottom: "28px", textShadow: "0 0 20px rgba(255,122,0,0.5)" }}
              >
                Introducing
              </div>
              <h1
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(40px, 4.8vw, 80px)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.06em",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "24px",
                  textShadow: "0 0 60px rgba(255,122,0,0.12), 0 0 120px rgba(255,122,0,0.06)",
                }}
              >
                Advanced Active Chemical<br />
                <span style={{ color: "#FF7A00", textShadow: "0 0 30px rgba(255,122,0,0.55), 0 0 80px rgba(255,122,0,0.25)" }}>
                  Threat Scanning
                </span>
              </h1>
              <div
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(255,255,255,0.38)", marginBottom: "32px" }}
              >
                AACTS® — Patented Detection Technology
              </div>
              <p style={{ ...bodyStyle, textAlign: "left", margin: "0 0 12px", maxWidth: "none" }}>
                Redefining security with patented real-time chemical threat detection
                systems designed for critical environments.
              </p>
              <p style={{ ...bodyStyle, textAlign: "left", color: "rgba(255,255,255,0.42)", margin: "0 0 48px", maxWidth: "none" }}>
                Committed to safeguarding lives and assets through intelligent active detection technologies.
              </p>

              {/* CTA — cut-corner tactical button */}
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <button
                  data-testid="button-explore-now"
                  className="cut-corner-sm"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,122,0,0.18), rgba(255,179,71,0.06))",
                    border: "1px solid rgba(255,122,0,0.3)",
                    padding: "18px 40px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#FFB347",
                    cursor: "pointer",
                    pointerEvents: "auto",
                    boxShadow: "0 0 0 1px rgba(255,122,0,0.08), 0 0 40px rgba(255,122,0,0.1), inset 0 0 20px rgba(255,122,0,0.04)",
                    transition: "all 0.3s ease",
                    position: "relative" as const,
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.borderColor = "rgba(255,122,0,0.6)";
                    el.style.boxShadow = "0 0 0 1px rgba(255,122,0,0.14), 0 0 60px rgba(255,122,0,0.2), inset 0 0 30px rgba(255,122,0,0.06)";
                    el.style.color = "#FF7A00";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.borderColor = "rgba(255,122,0,0.3)";
                    el.style.boxShadow = "0 0 0 1px rgba(255,122,0,0.08), 0 0 40px rgba(255,122,0,0.1), inset 0 0 20px rgba(255,122,0,0.04)";
                    el.style.color = "#FFB347";
                    el.style.transform = "translateY(0)";
                  }}
                  onClick={() => {
                    const s2 = document.querySelector(".product-section");
                    if (s2) s2.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Explore Systems
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
