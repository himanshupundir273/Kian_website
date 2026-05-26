import { useInView } from "../hooks/useInView";

const facts = [
  { k: "School",      v: "Step By Step School, Noida" },
  { k: "Curriculum",  v: "IGCSE · Grade 9"            },
  { k: "Sport",       v: "Competitive Swimming"        },
  { k: "Club",        v: "Thetis Aquatics"             },
  { k: "Builds",      v: "Robotics, 3D printing, CAD" },
  { k: "Goal",        v: "Engineering at university"   },
];

export default function About() {
  const [ref, on] = useInView();
  const f = (cls = "") => `fade ${on ? "in" : ""} ${cls}`;

  return (
    <section id="about" className="section">
      <div className="wrap" ref={ref}>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}>

          <div>
            <p className={`eyebrow ${f()}`} style={{ marginBottom: "1.5rem" }}>About</p>
            <h2 className={`heading ${f("d1")}`} style={{ marginBottom: "1.75rem" }}>
              Built to compete.<br />Driven to create.
            </h2>
            <div className={f("d2")} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <p className="body-text">
                I'm Kiaan — 14, from Noida. I train at an elite level in swimming
                and study a demanding IGCSE curriculum without sacrificing either.
              </p>
              <p className="body-text">
                Engineering draws me in because it turns ideas into things you can hold.
                3D printing, electronics, CAD — I'm drawn to anything where building
                is the way to the answer.
              </p>
            </div>
          </div>

          {/* Metadata table */}
          <div className={f("d2")}>
            {facts.map(({ k, v }, i) => (
              <div key={k} style={{
                display: "flex", justifyContent: "space-between", alignItems: "baseline",
                padding: "0.8rem 0", gap: "1.5rem",
                borderBottom: i < facts.length - 1 ? "1px solid var(--border)" : "none",
              }}>
                <span className="caption" style={{ flexShrink: 0 }}>{k}</span>
                <span style={{ fontSize: 13, color: "var(--tx-1)", textAlign: "right" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
