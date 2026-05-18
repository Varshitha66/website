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
  const rafRef = useRef(0);

  useEffect(() => {
    const tick = () => {
      const p = progressRef.current;

      // Segment 1 — left side: full at 0–0.65, fade out 0.65–0.75
      if (seg1Ref.current) {
        let op = 1, tx = 0;
        if (p <= 0.65) {
          op = 1; tx = 0;
        } else if (p < 0.75) {
          op = 1 - (p - 0.65) / 0.1;
          tx = -50 * (1 - op);
        } else {
          op = 0;
        }
        seg1Ref.current.style.opacity = String(Math.max(0, Math.min(1, op)));
        seg1Ref.current.style.transform = `translateX(${tx}px)`;
        seg1Ref.current.style.pointerEvents = op > 0.05 ? "auto" : "none";
      }

      // Stagger features
      const featureStyle = (ref: React.RefObject<HTMLLIElement | null>, start: number) => {
        if (!ref.current) return;
        let op = 0;
        if (p >= start && p < 0.65) {
          op = Math.min(1, (p - start) / 0.06);
        } else if (p >= 0.65 && p < 0.75) {
          op = 1 - (p - 0.65) / 0.1;
        }
        op = Math.max(0, Math.min(1, op));
        ref.current.style.opacity = String(op);
        ref.current.style.transform = `translateX(${20 * (1 - op)}px)`;
      };
      featureStyle(f1Ref, 0.1);
      featureStyle(f2Ref, 0.22);
      featureStyle(f3Ref, 0.34);
      featureStyle(f4Ref, 0.46);

      // Segment 2 — right side: 0.75–1.0
      if (seg2Ref.current) {
        let op = 0, tx = 0;
        if (p >= 0.75 && p < 0.85) {
          op = (p - 0.75) / 0.1;
          tx = 60 * (1 - op);
        } else if (p >= 0.85) {
          op = 1; tx = 0;
        }
        op = Math.max(0, Math.min(1, op));
        seg2Ref.current.style.opacity = String(op);
        seg2Ref.current.style.transform = `translateX(${tx}px)`;
        seg2Ref.current.style.pointerEvents = op > 0.05 ? "auto" : "none";
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    // Start segment 1 visible
    if (seg1Ref.current) {
      seg1Ref.current.style.opacity = "1";
      seg1Ref.current.style.transform = "translateX(0px)";
      seg1Ref.current.style.pointerEvents = "auto";
    }

    tick();
    return () => cancelAnimationFrame(rafRef.current);
  }, [progressRef]);

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="product-section relative w-full h-[700vh]"
    >
      <div className="sticky top-0 w-full overflow-hidden" style={{ height: "100vh" }}>
        <CinematicCanvas
          progressRef={progressRef}
          totalFrames={TOTAL_FRAMES}
          frameUrl={productFrame}
          id="product-canvas"
        />

        {/* Dark gradient overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.6) 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: "30%",
            background: "linear-gradient(to top, #000 0%, transparent 100%)",
          }}
        />

        {/* Content overlays */}
        <div className="absolute inset-0 pointer-events-none flex items-center px-10 md:px-20">

          {/* Segment 1: Left */}
          <div
            ref={seg1Ref}
            className="w-full md:w-2/5 glass-panel p-8"
            style={{ opacity: 1 }}
          >
            <h2 className="font-display text-5xl md:text-6xl font-bold mb-4 text-primary text-glow-primary">
              AACTS® 3000
            </h2>
            <p className="text-lg text-white/80 font-light mb-3 leading-relaxed">
              The AACTS® 3000 is an advanced detection system built for the most demanding
              security environments.
            </p>
            <p className="text-base text-white/60 font-light mb-8 leading-relaxed">
              Deployed in high-risk settings, it excels in providing superior sampling and
              analytical capabilities.
            </p>
            <ul className="space-y-5 text-sm md:text-base font-medium text-white/90 uppercase tracking-widest">
              <li ref={f1Ref} className="flex items-center gap-4" style={{ opacity: 0 }}>
                <div className="w-2 h-2 flex-shrink-0 bg-primary rounded-full" style={{ boxShadow: "0 0 12px rgba(0,191,255,1)" }} />
                High-precision sampling and real-time analysis
              </li>
              <li ref={f2Ref} className="flex items-center gap-4" style={{ opacity: 0 }}>
                <div className="w-2 h-2 flex-shrink-0 bg-primary rounded-full" style={{ boxShadow: "0 0 12px rgba(0,191,255,1)" }} />
                Integrated Ion Mobility Spectrometry (IMS)
              </li>
              <li ref={f3Ref} className="flex items-center gap-4" style={{ opacity: 0 }}>
                <div className="w-2 h-2 flex-shrink-0 bg-primary rounded-full" style={{ boxShadow: "0 0 12px rgba(0,191,255,1)" }} />
                Dynamic Detection Mode Switching (DDMS)
              </li>
              <li ref={f4Ref} className="flex items-center gap-4" style={{ opacity: 0 }}>
                <div className="w-2 h-2 flex-shrink-0 bg-primary rounded-full" style={{ boxShadow: "0 0 12px rgba(0,191,255,1)" }} />
                Robust environmental architecture
              </li>
            </ul>
          </div>

          {/* Segment 2: Right */}
          <div
            ref={seg2Ref}
            className="w-full md:w-2/5 ml-auto glass-panel p-10 space-y-10"
            style={{ opacity: 0 }}
          >
            <div>
              <h3 className="font-display text-3xl font-bold mb-3 text-glow">
                Ion Mobility Spectrometry (IMS)
              </h3>
              <p className="text-white/70 font-light leading-relaxed">
                Advanced IMS enables precise fast-switching threat detection capabilities.
              </p>
            </div>
            <div className="h-px w-full bg-white/10 relative">
              <div
                className="absolute top-0 left-0 h-full"
                style={{
                  width: "30%",
                  background: "rgba(0,191,255,0.5)",
                  boxShadow: "0 0 8px rgba(0,191,255,0.4)",
                }}
              />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold mb-3 text-glow">
                Real-Time Metrics Monitoring
              </h3>
              <p className="text-white/70 font-light leading-relaxed">
                Ensures continuous monitoring and rapid threat analysis.
              </p>
            </div>
            <div className="h-px w-full bg-white/10 relative">
              <div
                className="absolute top-0 left-0 h-full"
                style={{
                  width: "30%",
                  background: "rgba(0,191,255,0.5)",
                  boxShadow: "0 0 8px rgba(0,191,255,0.4)",
                }}
              />
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold mb-3 text-glow">
                Onboard Diagnostics
              </h3>
              <p className="text-white/70 font-light leading-relaxed">
                Built-in diagnostics minimize operational downtime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
