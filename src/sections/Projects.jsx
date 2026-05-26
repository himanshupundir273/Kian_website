import { useInView } from "../hooks/useInView";

const items = [
  {
    n: "01",
    title: "Tech Robot Builds",
    area: "Engineering",
    body: "Building functional robots from scratch — electronics, logic, iteration. Each build teaches something the last one didn't.",
    tags: ["Electronics", "Robotics"],
    status: "Ongoing",
  },
  {
    n: "02",
    title: "3D Printing & CAD",
    area: "Design → Make",
    body: "Designing objects in CAD, printing and testing them. The idea-to-prototype loop is where I'm most at home.",
    tags: ["Fusion 360", "Tinkercad"],
    status: "Ongoing",
  },
  {
    n: "03",
    title: "Real-Life Inventions",
    area: "Innovation",
    body: "Finding problems worth solving and building toward answers. Usefulness over impressiveness.",
    tags: ["Ideation", "Prototyping"],
    status: "Ongoing",
  },
  {
    n: "04",
    title: "Binary Fest 4.0 — CAD",
    area: "Competition",
    body: "Inter-school Computer Aided Design event. Secured 2nd place.",
    tags: ["CAD"],
    status: "2nd place · May 2024",
  },
];

export default function Projects() {
  const [ref, on] = useInView();
  const f = (cls = "") => `fade ${on ? "in" : ""} ${cls}`;

  return (
    <section id="projects" className="section">
      <div className="wrap" ref={ref}>

        <p className={`eyebrow ${f()}`}      style={{ marginBottom: "1.5rem" }}>Projects</p>
        <h2 className={`heading ${f("d1")}`} style={{ marginBottom: "3rem" }}>Building before being asked to.</h2>

        <div style={{ borderTop: "1px solid var(--border)" }}>
          {items.map(({ n, title, area, body, tags, status }, i) => (
            <div key={title} className={`proj-cols ${f()}`} style={{
              display: "grid", gridTemplateColumns: "40px 200px 1fr",
              gap: "2.5rem", padding: "1.75rem 0",
              borderBottom: "1px solid var(--border)",
              alignItems: "start",
              transitionDelay: `${i * 60}ms`,
            }}>
              <span className="caption" style={{ paddingTop: 2, fontVariantNumeric: "tabular-nums" }}>{n}</span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, color: "var(--tx-1)", marginBottom: "0.25rem" }}>{title}</p>
                <p className="caption" style={{ marginBottom: "0.9rem" }}>{area}</p>
                <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                  {tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
              <div>
                <p className="body-text" style={{ fontSize: 13, marginBottom: "0.6rem" }}>{body}</p>
                <p className="caption">{status}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Activities */}
        <div className={f("d5")} style={{ marginTop: "2.25rem", display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <span className="caption" style={{ color: "var(--tx-3)" }}>Also —</span>
          {["Helios Tech Club", "Thetis Aquatics", "Science Olympiad"].map(a => (
            <span key={a} className="tag">{a}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
