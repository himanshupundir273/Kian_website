import { useInView } from "../hooks/useInView";

const rows = [
  { year: "2024–25", title: "Ei ASSET — Distinguished Performance",  note: "Class 8 · Step By Step School · national recognition" },
  { year: "2023–24", title: "Ei ASSET — Top 15% Nationally",         note: "Certificate of Academic Excellence · Talent Search qualifier" },
  { year: "Ongoing", title: "National Science Olympiad",              note: "Rank 2 in school" },
  { year: "Ongoing", title: "IGCSE Curriculum",                      note: "Step By Step School · maths, sciences, computer science" },
];

export default function Education() {
  const [ref, on] = useInView();
  const f = (cls = "") => `fade ${on ? "in" : ""} ${cls}`;

  return (
    <section id="education" className="section">
      <div className="wrap" ref={ref}>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "6rem", alignItems: "start" }}>

          <div>
            <p className={`eyebrow ${f()}`}     style={{ marginBottom: "1.5rem" }}>Education</p>
            <h2 className={`heading ${f("d1")}`} style={{ marginBottom: "1.5rem" }}>
              Same intensity,<br />different arena.
            </h2>
            <p className={`body-text ${f("d2")}`}>
              The discipline swimming demands — consistency, patience, competing
              through fatigue — is exactly how I approach academics.
            </p>
          </div>

          {/* Timeline rows */}
          <div className={f("d2")}>
            {rows.map(({ year, title, note }, i) => (
              <div key={title} style={{
                display: "grid", gridTemplateColumns: "76px 1fr", gap: "1.25rem",
                paddingBottom: "1.75rem",
                marginBottom: i < rows.length - 1 ? "1.75rem" : 0,
                borderBottom: i < rows.length - 1 ? "1px solid var(--border)" : "none",
              }}>
                <span className="caption" style={{ paddingTop: 2, fontVariantNumeric: "tabular-nums" }}>{year}</span>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: "var(--tx-1)", marginBottom: "0.3rem" }}>{title}</p>
                  <p className="caption">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
