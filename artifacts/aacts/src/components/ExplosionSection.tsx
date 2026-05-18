import React, { useRef, useEffect } from "react";
import { CinematicCanvas } from "./CinematicCanvas";

interface ExplosionSectionProps {
  progress: number;
}

export const ExplosionSection: React.FC<ExplosionSectionProps> = ({ progress }) => {
  const seg1Ref = useRef<HTMLDivElement>(null);
  const seg2Ref = useRef<HTMLDivElement>(null);
  const seg3Ref = useRef<HTMLDivElement>(null);

  const explosionFrame = (i: number) => `/frames/explosion/frame_${String(i).padStart(6, '0')}.jpg`;

  useEffect(() => {
    if (seg1Ref.current) {
      // Fade in 0-10%, hold 10-25%, fade out 25-33%
      let opacity = 0;
      let y = 40;
      if (progress < 0.1) {
        opacity = progress / 0.1;
        y = 40 * (1 - opacity);
      } else if (progress < 0.25) {
        opacity = 1;
        y = 0;
      } else if (progress < 0.33) {
        opacity = 1 - (progress - 0.25) / 0.08;
        y = -20 * (1 - opacity);
      }
      seg1Ref.current.style.opacity = opacity.toString();
      seg1Ref.current.style.transform = `translate(-50%, ${y}px)`;
      seg1Ref.current.style.pointerEvents = opacity > 0 ? "auto" : "none";
    }

    if (seg2Ref.current) {
      // Fade in 33-43%, hold 43-58%, fade out 58-66%
      let opacity = 0;
      let y = 40;
      if (progress >= 0.33 && progress < 0.43) {
        opacity = (progress - 0.33) / 0.1;
        y = 40 * (1 - opacity);
      } else if (progress >= 0.43 && progress < 0.58) {
        opacity = 1;
        y = 0;
      } else if (progress >= 0.58 && progress < 0.66) {
        opacity = 1 - (progress - 0.58) / 0.08;
        y = -20 * (1 - opacity);
      }
      seg2Ref.current.style.opacity = opacity.toString();
      seg2Ref.current.style.transform = `translate(-50%, ${y}px)`;
      seg2Ref.current.style.pointerEvents = opacity > 0 ? "auto" : "none";
    }

    if (seg3Ref.current) {
      // Fade in 66-76%, hold 76-100%
      let opacity = 0;
      let y = 40;
      if (progress >= 0.66 && progress < 0.76) {
        opacity = (progress - 0.66) / 0.1;
        y = 40 * (1 - opacity);
      } else if (progress >= 0.76) {
        opacity = 1;
        y = 0;
      }
      seg3Ref.current.style.opacity = opacity.toString();
      seg3Ref.current.style.transform = `translate(-50%, ${y}px)`;
      seg3Ref.current.style.pointerEvents = opacity > 0 ? "auto" : "none";
    }
  }, [progress]);

  return (
    <section className="relative w-full h-[800vh]">
      <div className="sticky top-0 w-full h-[100vh] overflow-hidden">
        <CinematicCanvas
          progress={progress}
          totalFrames={240}
          frameUrl={explosionFrame}
          id="explosion-canvas"
        />

        <div className="absolute inset-x-0 top-0 mt-[15vh] pointer-events-none">
          {/* Segment 1 */}
          <div
            ref={seg1Ref}
            className="absolute left-1/2 w-[90%] max-w-3xl glass-panel p-10 text-center"
            style={{ transform: "translateX(-50%)", opacity: 0 }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-glow">
              Threats evolve faster than traditional systems.
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
              Chemical threats spread rapidly across critical infrastructure, creating devastating consequences for operations and public safety.
            </p>
          </div>

          {/* Segment 2 */}
          <div
            ref={seg2Ref}
            className="absolute left-1/2 w-[90%] max-w-3xl glass-panel p-10 text-center"
            style={{ transform: "translateX(-50%)", opacity: 0 }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-glow">
              Critical environments require intelligent protection.
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
              Airports, military zones, border control, shipping hubs, and public infrastructure remain vulnerable to hazardous chemical exposure.
            </p>
          </div>

          {/* Segment 3 */}
          <div
            ref={seg3Ref}
            className="absolute left-1/2 w-[90%] max-w-4xl glass-panel p-10 text-center"
            style={{ transform: "translateX(-50%)", opacity: 0 }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-glow">
              Advanced Active Chemical Threat Scanning<br/>
              <span className="text-primary text-glow-primary">AACTS®</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed font-light mb-4">
              Redefining security with patented real-time chemical threat detection systems designed for critical environments.
            </p>
            <p className="text-lg text-white/70 leading-relaxed font-light mb-10">
              Committed to safeguarding lives and assets through intelligent active detection technologies.
            </p>
            
            <button 
              className="group relative inline-flex items-center justify-center px-8 py-4 font-display text-xl tracking-widest text-primary border border-primary transition-all duration-300 hover:bg-primary hover:text-black pointer-events-auto"
              style={{ boxShadow: "0 0 15px rgba(0, 191, 255, 0.3)" }}
              onClick={() => {
                const s2Start = document.body.scrollHeight * (8/15);
                window.scrollTo({ top: s2Start, behavior: 'smooth' });
              }}
            >
              <span className="relative z-10">Explore Now</span>
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_30px_rgba(0,191,255,0.6)]"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
