import { useEffect, useRef } from "react";

const NAV_LINKS = ["Technology", "Systems", "Security", "Applications", "Innovation"];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      const t = Math.min(1, window.scrollY / 250);
      navRef.current.style.opacity = t.toString();
      navRef.current.style.pointerEvents = t > 0.08 ? "auto" : "none";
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
        padding: "24px 48px",
        background: "linear-gradient(to bottom, rgba(0,0,0,0.72), rgba(0,0,0,0.06))",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,122,0,0.12)",
        opacity: 0,
        pointerEvents: "none",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "22px",
            letterSpacing: "-0.05em",
            color: "#fff",
            lineHeight: 1,
            textShadow: "0 0 20px rgba(255,122,0,0.35)",
          }}
        >
          AACTS<sup style={{ fontSize: "10px", verticalAlign: "super", marginLeft: "1px" }}>®</sup>
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.48)",
            fontWeight: 400,
            lineHeight: 1,
          }}
        >
          Advanced Active Chemical Threat Scanning
        </div>
      </div>

      {/* Center nav */}
      <div
        className="hidden md:flex"
        style={{ display: "flex", alignItems: "center", gap: "32px" }}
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
              color: "rgba(255,255,255,0.65)",
              transition: "color 0.2s ease, transform 0.2s ease",
              padding: "4px 0",
              position: "relative" as const,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.color = "#FF7A00";
              el.style.transform = "translateY(-1px)";
              el.style.textShadow = "0 0 16px rgba(255,122,0,0.5)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.color = "rgba(255,255,255,0.65)";
              el.style.transform = "translateY(0)";
              el.style.textShadow = "none";
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* CTA */}
      <button
        data-testid="button-explore-systems"
        style={{
          background: "linear-gradient(135deg, rgba(255,122,0,0.18), rgba(255,179,71,0.06))",
          border: "1px solid rgba(255,122,0,0.22)",
          borderRadius: "999px",
          padding: "13px 24px",
          fontFamily: "'Inter', sans-serif",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#FFB347",
          cursor: "pointer",
          backdropFilter: "blur(10px)",
          transition: "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease, color 0.25s ease",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.borderColor = "rgba(255,122,0,0.55)";
          el.style.boxShadow = "0 0 24px rgba(255,122,0,0.22)";
          el.style.transform = "scale(1.03)";
          el.style.color = "#FF7A00";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.borderColor = "rgba(255,122,0,0.22)";
          el.style.boxShadow = "none";
          el.style.transform = "scale(1)";
          el.style.color = "#FFB347";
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
