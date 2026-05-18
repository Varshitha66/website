import React, { useRef, useEffect } from "react";
import { CinematicCanvas } from "./CinematicCanvas";

interface ProductSectionProps {
  progress: number;
}

export const ProductSection: React.FC<ProductSectionProps> = ({ progress }) => {
  const seg1Ref = useRef<HTMLDivElement>(null);
  const seg2Ref = useRef<HTMLDivElement>(null);
  
  const f1Ref = useRef<HTMLLIElement>(null);
  const f2Ref = useRef<HTMLLIElement>(null);
  const f3Ref = useRef<HTMLLIElement>(null);
  const f4Ref = useRef<HTMLLIElement>(null);

  const productFrame = (i: number) => `/frames/product/frame_${String(i).padStart(6, '0')}.jpg`;

  useEffect(() => {
    if (seg1Ref.current) {
      // 0-75% fade in early, stay until 75%, then fade out
      let opacity = 0;
      let x = -40;
      if (progress < 0.1) {
        opacity = progress / 0.1;
        x = -40 * (1 - opacity);
      } else if (progress < 0.65) {
        opacity = 1;
        x = 0;
      } else if (progress < 0.75) {
        opacity = 1 - (progress - 0.65) / 0.1;
        x = -40 * (1 - opacity);
      }
      seg1Ref.current.style.opacity = opacity.toString();
      seg1Ref.current.style.transform = `translateX(${x}px)`;
      seg1Ref.current.style.pointerEvents = opacity > 0 ? "auto" : "none";
    }

    // Stagger features in Seg1
    const setFeatureStyle = (ref: React.RefObject<HTMLLIElement>, startProg: number) => {
      if (ref.current) {
        let opacity = 0;
        if (progress >= startProg && progress < 0.65) {
          opacity = Math.min(1, (progress - startProg) / 0.05);
        } else if (progress >= 0.65 && progress < 0.75) {
          opacity = 1 - (progress - 0.65) / 0.1;
        }
        ref.current.style.opacity = opacity.toString();
        ref.current.style.transform = `translateX(${20 * (1 - opacity)}px)`;
      }
    };
    
    setFeatureStyle(f1Ref, 0.15);
    setFeatureStyle(f2Ref, 0.25);
    setFeatureStyle(f3Ref, 0.35);
    setFeatureStyle(f4Ref, 0.45);

    if (seg2Ref.current) {
      // 75-100% fade in from right
      let opacity = 0;
      let x = 40;
      if (progress >= 0.75 && progress < 0.85) {
        opacity = (progress - 0.75) / 0.1;
        x = 40 * (1 - opacity);
      } else if (progress >= 0.85) {
        opacity = 1;
        x = 0;
      }
      seg2Ref.current.style.opacity = opacity.toString();
      seg2Ref.current.style.transform = `translateX(${x}px)`;
      seg2Ref.current.style.pointerEvents = opacity > 0 ? "auto" : "none";
    }
  }, [progress]);

  return (
    <section className="relative w-full h-[700vh]">
      <div className="sticky top-0 w-full h-[100vh] overflow-hidden">
        <CinematicCanvas
          progress={progress}
          totalFrames={240}
          frameUrl={productFrame}
          id="product-canvas"
        />

        {/* Overlay Grid Container */}
        <div className="absolute inset-0 pointer-events-none flex items-center px-12 md:px-24">
          
          {/* Segment 1: Left */}
          <div 
            ref={seg1Ref}
            className="w-full md:w-1/3 glass-panel p-8"
            style={{ opacity: 0 }}
          >
            <h2 className="font-display text-5xl font-bold mb-4 text-glow text-primary">AACTS® 3000</h2>
            <p className="text-lg text-white/80 font-light mb-4">
              The AACTS® 3000 is an advanced detection system built for the most demanding security environments.
            </p>
            <p className="text-md text-white/60 font-light mb-8">
              Deployed in high-risk settings, it excels in providing superior sampling and analytical capabilities.
            </p>
            
            <ul className="space-y-6 text-sm md:text-base font-medium text-white/90 uppercase tracking-widest">
              <li ref={f1Ref} className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(0,191,255,1)]"></div>
                High-precision sampling and real-time analysis
              </li>
              <li ref={f2Ref} className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(0,191,255,1)]"></div>
                Integrated Ion Mobility Spectrometry (IMS)
              </li>
              <li ref={f3Ref} className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(0,191,255,1)]"></div>
                Dynamic Detection Mode Switching (DDMS)
              </li>
              <li ref={f4Ref} className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(0,191,255,1)]"></div>
                Robust environmental architecture
              </li>
            </ul>
          </div>

          {/* Segment 2: Right */}
          <div 
            ref={seg2Ref}
            className="w-full md:w-1/3 ml-auto glass-panel p-10 space-y-12"
            style={{ opacity: 0 }}
          >
            <div>
              <h3 className="font-display text-3xl font-bold mb-2 text-glow">Ion Mobility Spectrometry (IMS)</h3>
              <p className="text-white/70 font-light leading-relaxed">Advanced IMS enables precise fast-switching threat detection capabilities.</p>
            </div>
            
            <div className="h-px w-full bg-white/10 relative">
              <div className="absolute top-0 left-0 w-1/4 h-full bg-primary/50 shadow-[0_0_10px_rgba(0,191,255,0.5)]"></div>
            </div>

            <div>
              <h3 className="font-display text-3xl font-bold mb-2 text-glow">Real-Time Metrics Monitoring</h3>
              <p className="text-white/70 font-light leading-relaxed">Ensures continuous monitoring and rapid threat analysis.</p>
            </div>

            <div className="h-px w-full bg-white/10 relative">
              <div className="absolute top-0 left-0 w-1/4 h-full bg-primary/50 shadow-[0_0_10px_rgba(0,191,255,0.5)]"></div>
            </div>

            <div>
              <h3 className="font-display text-3xl font-bold mb-2 text-glow">Onboard Diagnostics</h3>
              <p className="text-white/70 font-light leading-relaxed">Built-in diagnostics minimize operational downtime.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
