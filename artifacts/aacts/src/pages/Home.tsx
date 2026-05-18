import React, { useState, useEffect } from "react";
import { useInertialScroll } from "../hooks/useInertialScroll";
import { ExplosionSection } from "../components/ExplosionSection";
import { ProductSection } from "../components/ProductSection";
import { Navbar } from "../components/Navbar";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useInertialScroll((y) => {
    setScrollY(y);
  });

  const [progressData, setProgressData] = useState({
    globalProgress: 0,
    s1Progress: 0,
    s2Progress: 0,
  });

  useEffect(() => {
    const vh = window.innerHeight;
    const s1Height = vh * 8;
    const s2Height = vh * 7;
    const totalHeight = document.body.scrollHeight - vh;
    
    // Safety clamp
    const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));
    
    const globalProgress = totalHeight > 0 ? clamp(scrollY / totalHeight, 0, 1) : 0;
    
    // Section 1: 0 to 800vh
    const s1Progress = clamp(scrollY / (s1Height - vh), 0, 1);
    
    // Section 2: 800vh to 1500vh
    const s2Start = s1Height;
    const s2Progress = clamp((scrollY - s2Start) / (s2Height - vh), 0, 1);

    setProgressData({
      globalProgress,
      s1Progress,
      s2Progress
    });
  }, [scrollY]);

  return (
    <div className="relative w-full bg-black">
      <Navbar />
      
      <div className="noise-overlay"></div>
      <div className="vignette"></div>
      <div className="bottom-fade"></div>

      {/* Global Scroll Progress */}
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ transform: `scaleY(${progressData.globalProgress})` }}
        ></div>
      </div>

      <ExplosionSection progress={progressData.s1Progress} />
      <ProductSection progress={progressData.s2Progress} />
      
    </div>
  );
}
