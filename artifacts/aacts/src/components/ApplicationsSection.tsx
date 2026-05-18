const APPS = [
  {
    num: "01",
    title: "Airports & Seaports",
    body: "Our Advanced Active Chemical Threat Scanning (AACTS®) systems provide airports, seaports, and other critical infrastructure with reliable solutions for detecting hazardous materials, ensuring passenger safety and regulatory compliance in high-throughput environments.",
  },
  {
    num: "02",
    title: "Mail & Shipping",
    body: "Anika Sterilis offers advanced detection technologies for screening mail and packages in shipping centers, identifying concealed chemical threats before they reach their destination — protecting logistics networks and civilian populations.",
  },
  {
    num: "03",
    title: "Government & Public Facilities",
    body: "High-performance detection systems provide essential security for government agencies and public facilities, enabling rapid threat identification without disrupting daily operations or compromising civil infrastructure.",
  },
  {
    num: "04",
    title: "Military & Law Enforcement",
    body: "Our AACTS® systems are crucial for military and law enforcement agencies operating in hostile environments, delivering real-time chemical threat identification that enables decisive command response under operational pressure.",
  },
  {
    num: "05",
    title: "Correctional Facilities",
    body: "Correctional facilities benefit from our state-of-the-art detection systems, providing discreet yet powerful chemical screening at entry points to prevent contraband introduction and maintain secure operational environments.",
  },
  {
    num: "06",
    title: "Customs & Border Control",
    body: "At customs and border control, our advanced detection systems support high-risk security operations — scanning goods, vehicles, and individuals at national boundaries to intercept chemical threats before they enter protected territory.",
  },
  {
    num: "07",
    title: "National Defense Procurement",
    body: "Defense ministries are responsible for securing cutting-edge technology to safeguard national security. AACTS® systems meet the most demanding procurement standards, delivering field-proven chemical detection capability at strategic scale.",
  },
  {
    num: "08",
    title: "Operational Security",
    body: "Our AACTS® systems are essential for military base security and operational readiness, providing continuous ambient monitoring that alerts commanders to chemical anomalies before they escalate into active threats.",
  },
  {
    num: "09",
    title: "Strategic Defense Innovation",
    body: "Anika Sterilis partners with defense ministries to innovate and enhance detection capabilities — developing next-generation AACTS® platforms that keep allied forces ahead of evolving chemical threat vectors.",
  },
];

export function ApplicationsSection() {
  return (
    <section
      style={{
        background: "#050505",
        position: "relative",
        paddingBottom: "0",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "120px 6vw 80px",
          borderTop: "1px solid rgba(255,122,0,0.1)",
        }}
      >
        <div className="section-label" style={{ marginBottom: "20px" }}>
          Operational Domains
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(40px, 4.5vw, 76px)",
            fontWeight: 700,
            letterSpacing: "-0.06em",
            lineHeight: 0.92,
            color: "#fff",
            margin: 0,
            maxWidth: "760px",
          }}
        >
          Where AACTS®<br />
          <span style={{ color: "#FF7A00", textShadow: "0 0 40px rgba(255,122,0,0.35)" }}>
            operates.
          </span>
        </h2>
      </div>

      {/* Panels */}
      {APPS.map(({ num, title, body }, i) => {
        const isRight = i % 2 === 1;
        return (
          <div
            key={num}
            className={`app-panel${isRight ? " right" : ""}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: isRight ? "flex-end" : "flex-start",
              gap: "6vw",
            }}
          >
            {/* Number — left for even, right for odd */}
            {!isRight && (
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(72px, 8vw, 128px)",
                  fontWeight: 700,
                  letterSpacing: "-0.06em",
                  color: "rgba(255,122,0,0.08)",
                  lineHeight: 1,
                  flexShrink: 0,
                  userSelect: "none",
                }}
              >
                {num}
              </div>
            )}

            {/* Content */}
            <div style={{ maxWidth: "640px", flex: 1 }}>
              {/* Orange accent line */}
              <div
                style={{
                  width: "40px",
                  height: "2px",
                  background: "#FF7A00",
                  boxShadow: "0 0 12px rgba(255,122,0,0.6)",
                  marginBottom: "20px",
                  ...(isRight ? { marginLeft: "auto" } : {}),
                }}
              />
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(24px, 2.5vw, 38px)",
                  fontWeight: 600,
                  letterSpacing: "-0.04em",
                  color: "#fff",
                  margin: "0 0 16px",
                  lineHeight: 1.05,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  lineHeight: 1.78,
                  color: "rgba(255,255,255,0.55)",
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
                  fontSize: "clamp(72px, 8vw, 128px)",
                  fontWeight: 700,
                  letterSpacing: "-0.06em",
                  color: "rgba(255,122,0,0.08)",
                  lineHeight: 1,
                  flexShrink: 0,
                  userSelect: "none",
                }}
              >
                {num}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
