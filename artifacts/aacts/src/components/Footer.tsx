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
        background: "linear-gradient(to top, rgba(255,122,0,0.07) 0%, #050505 60%)",
        borderTop: "1px solid rgba(255,122,0,0.1)",
        padding: "100px 6vw 48px",
        overflow: "hidden",
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "50vh",
          background: "radial-gradient(ellipse at bottom, rgba(255,122,0,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(255,122,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,122,0,0.02) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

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
          {/* Brand */}
          <div style={{ maxWidth: "320px" }}>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "28px",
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
                fontSize: "11px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
                marginBottom: "24px",
              }}
            >
              Advanced Active Chemical Threat Scanning
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                lineHeight: 1.72,
                color: "rgba(255,255,255,0.4)",
                margin: 0,
              }}
            >
              Redefining security with patented real-time chemical threat detection systems
              deployed across critical environments worldwide.
            </p>
          </div>

          {/* Link columns */}
          <div
            style={{
              display: "flex",
              gap: "64px",
              flexWrap: "wrap" as const,
            }}
          >
            {Object.entries(FOOTER_LINKS).map(([col, links]) => (
              <div key={col}>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#FF7A00",
                    marginBottom: "20px",
                    textShadow: "0 0 12px rgba(255,122,0,0.4)",
                  }}
                >
                  {col}
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column" as const, gap: "12px" }}>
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
                          color: "rgba(255,255,255,0.48)",
                          transition: "color 0.2s ease",
                          textAlign: "left" as const,
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.9)"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.48)"; }}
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

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "linear-gradient(to right, rgba(255,122,0,0.2), rgba(255,255,255,0.05), transparent)",
            marginBottom: "32px",
          }}
        />

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
            flexWrap: "wrap" as const,
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "0.02em",
            }}
          >
            © 2026 AACTS®. All rights reserved.
          </div>
          <div
            style={{
              display: "flex",
              gap: "32px",
            }}
          >
            {["Privacy", "Security", "Terms"].map((item) => (
              <button
                key={item}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.28)",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.28)"; }}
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
