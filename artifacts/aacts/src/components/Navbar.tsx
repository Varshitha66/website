import { useEffect, useRef } from "react";

const NAV_LINKS = ["Technology", "Systems", "Detection", "Security", "Innovation"];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      const t = Math.min(1, window.scrollY / 300);
      navRef.current.style.opacity = t.toString();
      navRef.current.style.pointerEvents = t > 0.1 ? "auto" : "none";
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "28px 48px",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        background: "rgba(0,0,0,0.08)",
        opacity: 0,
        pointerEvents: "none",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: "20px",
            letterSpacing: "-0.04em",
            color: "#fff",
            lineHeight: 1,
          }}
        >
          AACTS<sup style={{ fontSize: "11px", verticalAlign: "super" }}>®</sup>
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
            fontWeight: 400,
            lineHeight: 1,
          }}
        >
          Advanced Active Chemical Threat Scanning
        </div>
      </div>

      {/* Center links — hidden on small screens */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "32px",
        }}
        className="hidden md:flex"
      >
        {NAV_LINKS.map((label) => (
          <button
            key={label}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.72)",
              transition: "color 0.2s ease",
              padding: 0,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.72)"; }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* CTA pill */}
      <button
        data-testid="button-explore-systems"
        style={{
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.18)",
          borderRadius: "999px",
          padding: "14px 24px",
          fontFamily: "'Inter', sans-serif",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#fff",
          cursor: "pointer",
          transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.borderColor = "rgba(255,255,255,0.55)";
          el.style.boxShadow = "0 0 20px rgba(255,255,255,0.08)";
          el.style.transform = "scale(1.02)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.borderColor = "rgba(255,255,255,0.18)";
          el.style.boxShadow = "none";
          el.style.transform = "scale(1)";
        }}
        onClick={() => {
          const s2 = document.querySelector(".product-section");
          if (s2) s2.scrollIntoView({ behavior: "smooth" });
        }}
      >
        Explore Systems
      </button>
    </nav>
  );
}
