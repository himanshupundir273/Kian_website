import { useInView } from "../hooks/useInView";

// Collapsed to 3 areas — tighter, less repetitive
const areas = [
  { label: "Technical",
    items: ["CAD & 3D Modelling", "3D Printing & Prototyping", "Robotics Engineering", "Electronics", "Coding & Logic"] },
  { label: "Athletic",
    items: ["Competitive Swimming", "Race Strategy", "Elite Training", "Mental Resilience"] },
  { label: "Academic & Creative",
    items: ["Analytical Thinking", "Scientific Method", "Invention & Ideation", "Design Thinking"] },
];

export default function Skills() {
  const [ref, on] = useInView();
  const f = (cls = "") => `fade ${on ? "in" : ""} ${cls}`;

  return (
    <section id="skills" className="section">
      <div className="wrap" ref={ref}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <p className={`eyebrow ${f()}`}      style={{ marginBottom: "1.25rem" }}>Capabilities</p>
            <h2 className={`heading ${f("d1")}`}>Built for both worlds.</h2>
          </div>
          <p className={`body-text ${f("d1")}`} style={{ maxWidth: 280, textAlign: "right" }} >
            Every skill sharpens the others.
          </p>
        </div>

        {/* 3-col border grid */}
        <div className="skills-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          borderTop: "1px solid var(--border)",
          borderLeft: "1px solid var(--border)",
        }}>
          {areas.map(({ label, items }, i) => (
            <div key={label} className={f(`d${i + 1}`)} style={{
              padding: "2rem 1.75rem",
              borderRight: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
            }}>
              <p style={{ fontSize: 13, fontWeight: 500, color: "var(--tx-1)", marginBottom: "1.25rem" }}>{label}</p>
              <ul style={{ listStyle: "none" }}>
                {items.map(s => (
                  <li key={s} className="caption" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.625rem" }}>
                    <span style={{ width: 2, height: 2, borderRadius: "50%", background: "var(--tx-3)", flexShrink: 0, display: "inline-block" }} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tools — single quiet row */}
        <div className={f("d4")} style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "0.375rem", alignItems: "center" }}>
          <span className="caption" style={{ marginRight: "0.5rem", color: "var(--tx-3)" }}>Tools —</span>
          {["Fusion 360", "Tinkercad", "3D Slicer", "Arduino", "Scratch", "Python basics"].map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
