import { useRef, useEffect } from "react";
import { CinematicCanvas } from "./CinematicCanvas";

const TOTAL_FRAMES = 240;
const productFrame = (i: number) =>
  `/frames/product/frame_${String(i).padStart(6, "0")}.jpg`;

interface ProductSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  progressRef: React.MutableRefObject<number>;
}

export function ProductSection({ sectionRef, progressRef }: ProductSectionProps) {
  const seg1Ref = useRef<HTMLDivElement>(null);
  const seg2Ref = useRef<HTMLDivElement>(null);
  const f1Ref = useRef<HTMLLIElement>(null);
  const f2Ref = useRef<HTMLLIElement>(null);
  const f3Ref = useRef<HTMLLIElement>(null);
  const f4Ref = useRef<HTMLLIElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const featureStyle = (
      ref: React.RefObject<HTMLLIElement | null>,
      start: number,
      p: number
    ) => {
      if (!ref.current) return;
      let op = 0, ty = 0, bl = 0;
      if (p >= start && p < 0.65) {
        const t = Math.min(1, (p - start) / 0.07);
        op = t; ty = 22 * (1 - t); bl = 6 * (1 - t);
      } else if (p >= 0.65 && p < 0.75) {
        const t = (p - 0.65) / 0.1;
        op = 1 - t; ty = -14 * t; bl = 4 * t;
      }
      op = Math.max(0, Math.min(1, op));
      ref.current.style.opacity = String(op);
      ref.current.style.transform = `translateY(${ty}px)`;
      ref.current.style.filter = `blur(${Math.max(0, bl)}px)`;
    };

    const tick = () => {
      const p = progressRef.current;

      // Canvas parallax
      if (canvasWrapRef.current) {
        const drift = p * -16;
        canvasWrapRef.current.style.transform = `scale(1.06) translateY(${drift}px)`;
      }

      // Segment 1 — left panel: full at 0–0.65, fade out 0.65–0.75
      if (seg1Ref.current) {
        let op = 1, tx = 0, bl = 0;
        if (p <= 0.65) {
          op = 1; tx = 0; bl = 0;
        } else if (p < 0.75) {
          const t = (p - 0.65) / 0.1;
          op = 1 - t; tx = -40 * t; bl = 6 * t;
        } else {
          op = 0;
        }
        op = Math.max(0, Math.min(1, op));
        seg1Ref.current.style.opacity = String(op);
        seg1Ref.current.style.transform = `translateX(${tx}px)`;
        seg1Ref.current.style.filter = `blur(${Math.max(0, bl)}px)`;
        seg1Ref.current.style.pointerEvents = op > 0.05 ? "auto" : "none";
      }

      // Features staggered
      featureStyle(f1Ref, 0.10, p);
      featureStyle(f2Ref, 0.22, p);
      featureStyle(f3Ref, 0.34, p);
      featureStyle(f4Ref, 0.46, p);

      // Segment 2 — right panel: fade in 0.75–0.86
      if (seg2Ref.current) {
        let op = 0, tx = 0, bl = 0;
        if (p >= 0.75 && p < 0.87) {
          const t = (p - 0.75) / 0.12;
          op = t; tx = 50 * (1 - t); bl = 7 * (1 - t);
        } else if (p >= 0.87) {
          op = 1; tx = 0; bl = 0;
        }
        op = Math.max(0, Math.min(1, op));
        seg2Ref.current.style.opacity = String(op);
        seg2Ref.current.style.transform = `translateX(${tx}px)`;
        seg2Ref.current.style.filter = `blur(${Math.max(0, bl)}px)`;
        seg2Ref.current.style.pointerEvents = op > 0.05 ? "auto" : "none";
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(rafRef.current);
  }, [progressRef]);

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "11px",
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: "#B7FF5E",
    marginBottom: "16px",
    textShadow: "0 0 20px rgba(183,255,94,0.4)",
  };

  const titleStyle: React.CSSProperties = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "clamp(38px, 4vw, 68px)",
    lineHeight: 0.95,
    letterSpacing: "-0.05em",
    fontWeight: 600,
    color: "#fff",
    marginBottom: "20px",
    textShadow: "0 2px 24px rgba(0,0,0,0.6)",
  };

  const bodyStyle: React.CSSProperties = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "15px",
    lineHeight: 1.72,
    letterSpacing: "-0.01em",
    color: "rgba(255,255,255,0.65)",
    textShadow: "0 2px 14px rgba(0,0,0,0.5)",
  };

  const dividerStyle: React.CSSProperties = {
    height: "1px",
    width: "100%",
    background: "rgba(255,255,255,0.08)",
    margin: "24px 0",
    position: "relative" as const,
  };

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="product-section relative w-full h-[700vh]"
    >
      <div className="sticky top-0 w-full overflow-hidden" style={{ height: "100vh" }}>

        {/* Canvas with parallax */}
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
            frameUrl={productFrame}
            id="product-canvas"
          />
        </div>

        {/* Overlays */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(circle at 60% 50%, transparent 10%, rgba(0,0,0,0.42) 100%)", zIndex: 2 }} />
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(to right, rgba(0,0,0,0.45) 0%, transparent 55%)", zIndex: 2 }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%", pointerEvents: "none", background: "linear-gradient(to top, #000 0%, transparent 100%)", zIndex: 2 }} />

        {/* Content layer */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            padding: "0 6vw",
            pointerEvents: "none",
          }}
        >
          {/* Segment 1: left */}
          <div
            ref={seg1Ref}
            style={{
              width: "min(420px, 42%)",
              opacity: 1,
              willChange: "opacity, transform, filter",
            }}
          >
            <div style={labelStyle}>AACTS® 3000</div>
            <h2 style={titleStyle}>Advanced Detection System</h2>
            <p style={{ ...bodyStyle, marginBottom: "14px" }}>
              The AACTS® 3000 is an advanced detection system built for the most demanding
              security environments.
            </p>
            <p style={{ ...bodyStyle, color: "rgba(255,255,255,0.42)", marginBottom: "36px" }}>
              Deployed in high-risk settings, it excels in providing superior sampling and
              analytical capabilities.
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "18px" }}>
              {[
                { ref: f1Ref, label: "High-precision sampling and real-time analysis" },
                { ref: f2Ref, label: "Integrated Ion Mobility Spectrometry (IMS)" },
                { ref: f3Ref, label: "Dynamic Detection Mode Switching (DDMS)" },
                { ref: f4Ref, label: "Robust environmental architecture" },
              ].map(({ ref, label }) => (
                <li
                  key={label}
                  ref={ref}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.82)",
                    opacity: 0,
                    willChange: "opacity, transform, filter",
                    textShadow: "0 2px 12px rgba(0,0,0,0.5)",
                  }}
                >
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      flexShrink: 0,
                      background: "#B7FF5E",
                      boxShadow: "0 0 10px rgba(183,255,94,0.8)",
                    }}
                  />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Segment 2: right */}
          <div
            ref={seg2Ref}
            style={{
              width: "min(400px, 40%)",
              marginLeft: "auto",
              opacity: 0,
              willChange: "opacity, transform, filter",
            }}
          >
            {[
              {
                title: "Ion Mobility Spectrometry (IMS)",
                body: "Advanced IMS enables precise fast-switching threat detection capabilities.",
              },
              {
                title: "Real-Time Metrics Monitoring",
                body: "Ensures continuous monitoring and rapid threat analysis.",
              },
              {
                title: "Onboard Diagnostics",
                body: "Built-in diagnostics minimize operational downtime.",
              },
            ].map(({ title, body }, i) => (
              <div key={title}>
                {i > 0 && <div style={dividerStyle} />}
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "22px",
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    color: "#fff",
                    marginBottom: "10px",
                    textShadow: "0 2px 20px rgba(0,0,0,0.55)",
                  }}
                >
                  {title}
                </div>
                <p style={bodyStyle}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
