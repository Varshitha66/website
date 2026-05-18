import React, { useEffect, useRef } from "react";
import { Link } from "wouter";

export const Navbar = () => {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      const opacity = Math.min(1, window.scrollY / 500);
      navRef.current.style.opacity = opacity.toString();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 pointer-events-auto"
      style={{ opacity: 0 }}
    >
      <div className="font-display text-2xl tracking-[0.2em] font-bold text-white">
        AACTS<sup className="text-sm">®</sup>
      </div>
      <div className="flex items-center gap-8 text-sm font-medium tracking-widest text-white/80 uppercase">
        <Link href="/" className="hover:text-primary transition-colors">
          AACTS® 3000
        </Link>
        <button 
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
          className="text-primary hover:text-white transition-colors"
        >
          Explore
        </button>
      </div>
    </nav>
  );
};
