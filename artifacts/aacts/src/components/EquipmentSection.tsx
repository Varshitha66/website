const CARDS = [
  {
    title: "Aspiration Sample Card",
    subtitle: "High-sensitivity surface detection",
    img: "https://ik.imagekit.io/jxuol7kjt/SAMPLECARD1.png?updatedAt=1725873384833",
  },
  {
    title: "High Volume Sampler",
    subtitle: "Rapid environmental threat assessment",
    img: "https://ik.imagekit.io/jxuol7kjt/RGS.png?updatedAt=1725873368249",
  },
  {
    title: "Hand Held Sampling System",
    subtitle: "Mobile frontline detection unit",
    img: "https://ik.imagekit.io/d9wt8plt0/hh.png?updatedAt=1727107551161",
  },
  {
    title: "Aspiration Card Cleaner",
    subtitle: "Precision maintenance system",
    img: "https://ik.imagekit.io/jxuol7kjt/CLEANER.png?updatedAt=1725873349673",
  },
];

export function EquipmentSection() {
  return (
    <section
      style={{
        background: "linear-gradient(to bottom, #050505, #080808)",
        padding: "120px 0 140px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "80vw",
          height: "60vh",
          background: "radial-gradient(ellipse at center, rgba(255,122,0,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "0 48px" }}>
        {/* Section header */}
        <div style={{ marginBottom: "72px" }}>
          <div className="section-label" style={{ marginBottom: "20px" }}>
            Equipment Systems
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "40px", flexWrap: "wrap" as const }}>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(40px, 4vw, 68px)",
                fontWeight: 700,
                letterSpacing: "-0.05em",
                lineHeight: 0.95,
                color: "#fff",
                margin: 0,
              }}
            >
              AACTS® 3000<br />
              <span style={{ color: "#FF7A00", textShadow: "0 0 30px rgba(255,122,0,0.4)" }}>
                Detection Suite
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                lineHeight: 1.72,
                color: "rgba(255,255,255,0.52)",
                maxWidth: "420px",
                margin: 0,
              }}
            >
              Precision-engineered chemical detection hardware built for the world's most
              demanding security environments.
            </p>
          </div>
          <div className="accent-line" style={{ marginTop: "40px" }} />
        </div>

        {/* 2×2 card grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "24px",
          }}
        >
          {CARDS.map(({ title, subtitle, img }) => (
            <div
              key={title}
              className="eq-card"
              data-testid={`card-equipment-${title.replace(/\s+/g, "-").toLowerCase()}`}
            >
              <img src={img} alt={title} loading="lazy" />
              <div className="card-overlay" />
              <div className="card-glow" />
              <div className="card-edge" />

              {/* Scan line accent */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: "linear-gradient(to right, #FF7A00, transparent)",
                  boxShadow: "0 0 12px rgba(255,122,0,0.6)",
                  zIndex: 5,
                }}
              />

              <div className="card-title">
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#FF7A00",
                    marginBottom: "8px",
                    textShadow: "0 0 12px rgba(255,122,0,0.5)",
                  }}
                >
                  {subtitle}
                </div>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "28px",
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    color: "#fff",
                    lineHeight: 1.1,
                    textShadow: "0 0 20px rgba(0,0,0,0.6)",
                  }}
                >
                  {title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
