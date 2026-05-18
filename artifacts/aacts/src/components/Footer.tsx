const FOOTER_LINKS = {
  Systems: ["AACTS® 3000", "Detection Suite", "Sample Cards", "IMS Technology"],
  Security: ["Airports", "Military", "Border Control", "Government"],
  Company: ["Contact", "Innovation", "Defense Technology", "Partnership"],
};

export function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        background: "linear-gradient(to top, rgba(255,122,0,0.06) 0%, #050505 55%)",
        borderTop: "1px solid rgba(255,122,0,0.1)",
        padding: "100px 6vw 48px",
        overflow: "hidden",
      }}
    >
      {/* Tactical grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(255,122,0,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,122,0,0.018) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Background radial glow */}
      <div
        className="ambient-orb"
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "50vh",
          background: "radial-gradient(ellipse at bottom, rgba(255,122,0,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* HUD scan line (footer) */}
      <div className="hud-scan-line" style={{ animationDuration: "10s" }} />

      {/* Corner brackets on the whole footer area */}
      <div style={{ position: "absolute", top: 20, left: 40, width: 40, height: 40, borderTop: "1px solid rgba(255,122,0,0.35)", borderLeft: "1px solid rgba(255,122,0,0.35)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 20, right: 40, width: 40, height: 40, borderTop: "1px solid rgba(255,122,0,0.35)", borderRight: "1px solid rgba(255,122,0,0.35)", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "60px",
            flexWrap: "wrap" as const,
            marginBottom: "72px",
          }}
        >
          {/* Brand — cut-corner tactical block */}
          <div
            className="cut-corner"
            style={{
              maxWidth: "340px",
              padding: "36px 40px",
              background: "linear-gradient(135deg, rgba(255,255,255,0.016), rgba(255,122,0,0.018))",
              border: "1px solid rgba(255,122,0,0.12)",
              boxShadow: "0 0 0 1px rgba(255,122,0,0.04), inset 0 0 30px rgba(255,122,0,0.02)",
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", top: 8, left: 8, width: 14, height: 14, borderTop: "1px solid rgba(255,122,0,0.5)", borderLeft: "1px solid rgba(255,122,0,0.5)" }} />
            <div style={{ position: "absolute", top: 8, right: 8, width: 14, height: 14, borderTop: "1px solid rgba(255,122,0,0.5)", borderRight: "1px solid rgba(255,122,0,0.5)" }} />

            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "30px",
                letterSpacing: "-0.05em",
                color: "#fff",
                lineHeight: 1,
                textShadow: "0 0 30px rgba(255,122,0,0.3)",
                marginBottom: "10px",
              }}
            >
              AACTS<sup style={{ fontSize: "12px", verticalAlign: "super" }}>®</sup>
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
                marginBottom: "24px",
              }}
            >
              Advanced Active Chemical Threat Scanning
            </div>
            <div style={{ height: "1px", background: "linear-gradient(to right, rgba(255,122,0,0.3), transparent)", marginBottom: "20px" }} />
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.38)",
                margin: 0,
              }}
            >
              Redefining security with patented real-time chemical threat detection systems
              deployed across critical environments worldwide.
            </p>
          </div>

          {/* Link columns */}
          <div style={{ display: "flex", gap: "64px", flexWrap: "wrap" as const }}>
            {Object.entries(FOOTER_LINKS).map(([col, links]) => (
              <div key={col}>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "10px",
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    color: "#FF7A00",
                    marginBottom: "20px",
                    textShadow: "0 0 12px rgba(255,122,0,0.4)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <div style={{ width: "16px", height: "1px", background: "#FF7A00", boxShadow: "0 0 6px rgba(255,122,0,0.6)" }} />
                  {col}
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column" as const, gap: "14px" }}>
                  {links.map((link) => (
                    <li key={link}>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          padding: 0,
                          cursor: "pointer",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "14px",
                          color: "rgba(255,255,255,0.44)",
                          transition: "color 0.2s ease, text-shadow 0.2s ease",
                          textAlign: "left" as const,
                        }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget as HTMLButtonElement;
                          el.style.color = "rgba(255,255,255,0.9)";
                          el.style.textShadow = "0 0 16px rgba(255,122,0,0.2)";
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget as HTMLButtonElement;
                          el.style.color = "rgba(255,255,255,0.44)";
                          el.style.textShadow = "none";
                        }}
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider with tactical accent */}
        <div style={{ position: "relative", marginBottom: "32px" }}>
          <div style={{ height: "1px", background: "linear-gradient(to right, rgba(255,122,0,0.22), rgba(255,255,255,0.04), transparent)" }} />
          <div style={{ position: "absolute", top: "-3px", left: 0, width: "6px", height: "6px", borderRadius: "50%", background: "#FF7A00", boxShadow: "0 0 8px rgba(255,122,0,0.8)" }} />
        </div>

        {/* Bottom row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", flexWrap: "wrap" as const }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.28)", letterSpacing: "0.06em" }}>
            © 2026 AACTS®. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "32px" }}>
            {["Privacy", "Security", "Terms"].map((item) => (
              <button
                key={item}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.24)",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.24)"; }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
