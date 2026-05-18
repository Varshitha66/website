const APPS = [
  {
    num: "01",
    ghostText: "AIRPORTS",
    title: "Airports & Seaports",
    body: "Our Advanced Active Chemical Threat Scanning (AACTS®) systems provide airports, seaports, and other critical infrastructure with reliable solutions for detecting hazardous materials, ensuring passenger safety and regulatory compliance in high-throughput environments.",
  },
  {
    num: "02",
    ghostText: "MAIL",
    title: "Mail & Shipping",
    body: "Anika Sterilis offers advanced detection technologies for screening mail and packages in shipping centers, identifying concealed chemical threats before they reach their destination — protecting logistics networks and civilian populations.",
  },
  {
    num: "03",
    ghostText: "GOVERNMENT",
    title: "Government & Public Facilities",
    body: "High-performance detection systems provide essential security for government agencies and public facilities, enabling rapid threat identification without disrupting daily operations or compromising civil infrastructure.",
  },
  {
    num: "04",
    ghostText: "MILITARY",
    title: "Military & Law Enforcement",
    body: "Our AACTS® systems are crucial for military and law enforcement agencies operating in hostile environments, delivering real-time chemical threat identification that enables decisive command response under operational pressure.",
  },
  {
    num: "05",
    ghostText: "CORRECTIONS",
    title: "Correctional Facilities",
    body: "Correctional facilities benefit from our state-of-the-art detection systems, providing discreet yet powerful chemical screening at entry points to prevent contraband introduction and maintain secure operational environments.",
  },
  {
    num: "06",
    ghostText: "BORDER",
    title: "Customs & Border Control",
    body: "At customs and border control, our advanced detection systems support high-risk security operations — scanning goods, vehicles, and individuals at national boundaries to intercept chemical threats before they enter protected territory.",
  },
  {
    num: "07",
    ghostText: "DEFENSE",
    title: "National Defense Procurement",
    body: "Defense ministries are responsible for securing cutting-edge technology to safeguard national security. AACTS® systems meet the most demanding procurement standards, delivering field-proven chemical detection capability at strategic scale.",
  },
  {
    num: "08",
    ghostText: "SECURITY",
    title: "Operational Security",
    body: "Our AACTS® systems are essential for military base security and operational readiness, providing continuous ambient monitoring that alerts commanders to chemical anomalies before they escalate into active threats.",
  },
  {
    num: "09",
    ghostText: "INNOVATION",
    title: "Strategic Defense Innovation",
    body: "Anika Sterilis partners with defense ministries to innovate and enhance detection capabilities — developing next-generation AACTS® platforms that keep allied forces ahead of evolving chemical threat vectors.",
  },
];

export function ApplicationsSection() {
  return (
    <section style={{ background: "#050505", position: "relative" }}>
      {/* Header */}
      <div
        style={{
          padding: "120px 6vw 80px",
          borderTop: "1px solid rgba(255,122,0,0.1)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ghost header bg text */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "6vw",
            transform: "translateY(-50%)",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(120px, 18vw, 280px)",
            fontWeight: 700,
            letterSpacing: "-0.08em",
            color: "rgba(255,122,0,0.025)",
            lineHeight: 1,
            pointerEvents: "none",
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          AACTS
        </div>

        <div className="section-label" style={{ marginBottom: "20px" }}>
          Operational Domains
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(42px, 5vw, 84px)",
            fontWeight: 700,
            letterSpacing: "-0.07em",
            lineHeight: 0.9,
            color: "#fff",
            margin: 0,
            maxWidth: "780px",
            textShadow: "0 0 60px rgba(255,122,0,0.08)",
          }}
        >
          Where AACTS®<br />
          <span style={{ color: "#FF7A00", textShadow: "0 0 40px rgba(255,122,0,0.35)" }}>
            operates.
          </span>
        </h2>
      </div>

      {/* Panels */}
      {APPS.map(({ num, ghostText, title, body }, i) => {
        const isRight = i % 2 === 1;
        return (
          <div
            key={num}
            className="app-panel"
            style={{ position: "relative", overflow: "hidden" }}
          >
            {/* Ghost background text */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                ...(isRight
                  ? { right: "4vw", transform: "translateY(-50%)" }
                  : { left: "4vw", transform: "translateY(-50%)" }),
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(80px, 14vw, 220px)",
                fontWeight: 700,
                letterSpacing: "-0.07em",
                color: "rgba(255,255,255,0.022)",
                lineHeight: 1,
                pointerEvents: "none",
                userSelect: "none",
                whiteSpace: "nowrap",
              }}
            >
              {ghostText}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: isRight ? "flex-end" : "flex-start",
                gap: "5vw",
                position: "relative",
                zIndex: 1,
              }}
            >
              {/* Number — left for even */}
              {!isRight && (
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(64px, 8vw, 120px)",
                    fontWeight: 700,
                    letterSpacing: "-0.06em",
                    color: "rgba(255,122,0,0.1)",
                    lineHeight: 1,
                    flexShrink: 0,
                    userSelect: "none",
                  }}
                >
                  {num}
                </div>
              )}

              {/* Cut-corner content panel */}
              <div
                className="cut-corner"
                style={{
                  maxWidth: "620px",
                  flex: 1,
                  padding: "40px 44px",
                  background: "linear-gradient(135deg, rgba(255,255,255,0.016), rgba(255,122,0,0.018))",
                  border: "1px solid rgba(255,122,0,0.1)",
                  boxShadow: "0 0 0 1px rgba(255,122,0,0.04), 0 0 60px rgba(255,122,0,0.04), inset 0 0 30px rgba(255,122,0,0.02)",
                  position: "relative",
                }}
              >
                {/* Content corner brackets */}
                <div style={{ position: "absolute", top: 10, left: 10, width: 16, height: 16, borderTop: "1px solid rgba(255,122,0,0.5)", borderLeft: "1px solid rgba(255,122,0,0.5)" }} />
                <div style={{ position: "absolute", top: 10, right: 10, width: 16, height: 16, borderTop: "1px solid rgba(255,122,0,0.5)", borderRight: "1px solid rgba(255,122,0,0.5)" }} />
                <div style={{ position: "absolute", bottom: 10, left: 10, width: 16, height: 16, borderBottom: "1px solid rgba(255,122,0,0.5)", borderLeft: "1px solid rgba(255,122,0,0.5)" }} />
                <div style={{ position: "absolute", bottom: 10, right: 10, width: 16, height: 16, borderBottom: "1px solid rgba(255,122,0,0.5)", borderRight: "1px solid rgba(255,122,0,0.5)" }} />

                {/* Orange tactical accent bar */}
                <div
                  style={{
                    position: "absolute",
                    top: -1,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "48px",
                    height: "2px",
                    background: "#FF7A00",
                    boxShadow: "0 0 12px rgba(255,122,0,0.7)",
                  }}
                />

                {/* Data tag */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
                  <div
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "#FF7A00",
                      boxShadow: "0 0 8px rgba(255,122,0,0.8)",
                      animation: "blinkDot 2.5s ease-in-out infinite",
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,122,0,0.7)" }}>
                    Domain {num}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(22px, 2.4vw, 36px)",
                    fontWeight: 600,
                    letterSpacing: "-0.04em",
                    color: "#fff",
                    margin: "0 0 18px",
                    lineHeight: 1.05,
                    textShadow: "0 0 30px rgba(255,122,0,0.06)",
                  }}
                >
                  {title}
                </h3>

                {/* Divider */}
                <div style={{ height: "1px", background: "linear-gradient(to right, rgba(255,122,0,0.25), transparent)", marginBottom: "18px" }} />

                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "15px",
                    lineHeight: 1.82,
                    color: "rgba(255,255,255,0.52)",
                    margin: 0,
                  }}
                >
                  {body}
                </p>
              </div>

              {/* Number — right side for odd */}
              {isRight && (
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(64px, 8vw, 120px)",
                    fontWeight: 700,
                    letterSpacing: "-0.06em",
                    color: "rgba(255,122,0,0.1)",
                    lineHeight: 1,
                    flexShrink: 0,
                    userSelect: "none",
                  }}
                >
                  {num}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
