const CARDS = [
  {
    title: "Aspiration Sample Card",
    subtitle: "High-sensitivity surface detection",
    tag: "Model ASC-7",
    img: "https://ik.imagekit.io/jxuol7kjt/SAMPLECARD1.png?updatedAt=1725873384833",
  },
  {
    title: "High Volume Sampler",
    subtitle: "Rapid environmental threat assessment",
    tag: "Model HVS-3",
    img: "https://ik.imagekit.io/jxuol7kjt/RGS.png?updatedAt=1725873368249",
  },
  {
    title: "Hand Held Sampling System",
    subtitle: "Mobile frontline detection unit",
    tag: "Model HH-1",
    img: "https://ik.imagekit.io/d9wt8plt0/hh.png?updatedAt=1727107551161",
  },
  {
    title: "Aspiration Card Cleaner",
    subtitle: "Precision maintenance system",
    tag: "Model ACC-2",
    img: "https://ik.imagekit.io/jxuol7kjt/CLEANER.png?updatedAt=1725873349673",
  },
];

export function EquipmentSection() {
  return (
    <section
      style={{
        background: "linear-gradient(to bottom, #050505, #070707)",
        padding: "120px 0 140px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient orbs */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "15%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255,122,0,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "ambientOrb 6s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(255,122,0,0.035) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "ambientOrb 8s ease-in-out infinite 2s",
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
                fontSize: "clamp(40px, 4vw, 72px)",
                fontWeight: 700,
                letterSpacing: "-0.06em",
                lineHeight: 0.92,
                color: "#fff",
                margin: 0,
                textShadow: "0 0 60px rgba(255,122,0,0.08)",
              }}
            >
              AACTS® 3000<br />
              <span style={{ color: "#FF7A00", textShadow: "0 0 40px rgba(255,122,0,0.45)" }}>
                Detection Suite
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                lineHeight: 1.78,
                color: "rgba(255,255,255,0.48)",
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

        {/* 2×2 grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "36px",
          }}
        >
          {CARDS.map(({ title, subtitle, tag, img }) => (
            <div
              key={title}
              className="eq-card-outer"
              data-testid={`card-equipment-${title.replace(/\s+/g, "-").toLowerCase()}`}
            >
              <div className="eq-card cut-corner-lg">
                <img src={img} alt={title} loading="lazy" />
                <div className="card-overlay" />
                <div className="card-glow" />
                <div className="card-sweep" />

                {/* Tactical noise texture */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    backgroundSize: "200px 200px",
                    opacity: 0.028,
                    mixBlendMode: "overlay",
                    pointerEvents: "none",
                    zIndex: 3,
                  }}
                />

                {/* Corner brackets */}
                <div className="corner corner-tl" />
                <div className="corner corner-tr" />
                <div className="corner corner-bl" />
                <div className="corner corner-br" />

                {/* Edge scan line */}
                <div className="card-edge-scan" />

                {/* Vertical orange accent line left */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "30%",
                    bottom: 0,
                    width: "2px",
                    background: "linear-gradient(to top, #FF7A00, transparent)",
                    boxShadow: "2px 0 12px rgba(255,122,0,0.4)",
                    zIndex: 6,
                  }}
                />

                {/* Title area — tactical HUD panel */}
                <div className="card-title">
                  {/* HUD info panel */}
                  <div
                    className="cut-corner-sm"
                    style={{
                      margin: "0 18px 20px",
                      padding: "20px 24px 22px",
                      background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(255,122,0,0.04))",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,122,0,0.16)",
                      boxShadow: "0 0 0 1px rgba(255,122,0,0.06), inset 0 0 20px rgba(255,122,0,0.03)",
                    }}
                  >
                    {/* Mini corner brackets on info panel */}
                    <div style={{ position: "absolute", top: 8, left: 8, width: 12, height: 12, borderTop: "1px solid rgba(255,122,0,0.6)", borderLeft: "1px solid rgba(255,122,0,0.6)" }} />
                    <div style={{ position: "absolute", top: 8, right: 8, width: 12, height: 12, borderTop: "1px solid rgba(255,122,0,0.6)", borderRight: "1px solid rgba(255,122,0,0.6)" }} />

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "10px",
                          letterSpacing: "0.22em",
                          textTransform: "uppercase",
                          color: "#FF7A00",
                          textShadow: "0 0 12px rgba(255,122,0,0.5)",
                        }}
                      >
                        {subtitle}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "9px",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "rgba(255,255,255,0.28)",
                          background: "rgba(255,255,255,0.06)",
                          padding: "3px 8px",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {tag}
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "30px",
                        fontWeight: 600,
                        letterSpacing: "-0.04em",
                        color: "#fff",
                        lineHeight: 1.05,
                        textShadow: "0 0 20px rgba(0,0,0,0.6)",
                      }}
                    >
                      {title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
