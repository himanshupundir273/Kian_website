import { useState } from "react";
import { useInView } from "../hooks/useInView";

const ALL = [
  { cat: "Swimming",  title: "ISSO National Games — Gold",          org: "ISSO · Pune",                           date: "Sept 2025", tier: "National",      note: "1st place, U14. Gold medal." },
  { cat: "Swimming",  title: "Asian Open Schools Invitational",     org: "AOSI Aquatics · Bangkok",               date: "Feb 2024",  tier: "International", note: "Represented Indian Aquatics." },
  { cat: "Swimming",  title: "National Aquatic Championships",      org: "Swimming Federation of India",          date: "Aug 2024",  tier: "National",      note: "Sub Junior, Bhubaneswar. Representing Delhi." },
  { cat: "Swimming",  title: "Delhi State Championships — Silver",  org: "Delhi Swimming Association",            date: "Jul 2025",  tier: "State",         note: "400m Individual Medley. 06:04.06." },
  { cat: "Swimming",  title: "JITO Excellence Award",               org: "JITO North Zone",                       date: "Jun 2025",  tier: "Recognition",   note: "Outstanding national aquatic performance." },
  { cat: "Academic",  title: "Ei ASSET — Distinguished Performance",org: "Educational Initiatives",               date: "2024–25",   tier: "National",      note: "Class 8, Step By Step School." },
  { cat: "Academic",  title: "Ei ASSET Talent Search — Top 15%",   org: "Educational Initiatives",               date: "2023–24",   tier: "National",      note: "Academic Excellence certificate." },
  { cat: "Academic",  title: "Science Olympiad — Rank 2",           org: "Step By Step School",                   date: "Ongoing",   tier: "School",        note: "School rank 2." },
  { cat: "Technology",title: "Binary Fest 4.0 — 2nd Place",        org: "Helios Tech Club",                      date: "May 2024",  tier: "Inter-school",  note: "Computer Aided Design event." },
];

// One neutral warm for "special" tiers, one muted for rest
const TIER = {
  "International": { color: "var(--tx-1)",  bg: "var(--bg-raised)" },
  "Recognition":   { color: "var(--tx-1)",  bg: "var(--bg-raised)" },
  "National":      { color: "var(--tx-2)",  bg: "transparent"      },
  "State":         { color: "var(--tx-3)",  bg: "transparent"      },
  "Inter-school":  { color: "var(--tx-3)",  bg: "transparent"      },
  "School":        { color: "var(--tx-3)",  bg: "transparent"      },
};

const CATS = ["All", "Swimming", "Academic", "Technology"];

export default function Achievements() {
  const [cat, setCat] = useState("All");
  const [ref, on]    = useInView();
  const list = cat === "All" ? ALL : ALL.filter(a => a.cat === cat);
  const f = (cls = "") => `fade ${on ? "in" : ""} ${cls}`;

  return (
    <section id="achievements" className="section">
      <div className="wrap" ref={ref}>

        {/* Header + filter */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.75rem", flexWrap: "wrap", gap: "1.25rem" }}>
          <div>
            <p className={`eyebrow ${f()}`}      style={{ marginBottom: "1.25rem" }}>Achievements</p>
            <h2 className={`heading ${f("d1")}`}>Earned, not given.</h2>
          </div>

          <div className={`filter-row ${f("d1")}`} style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{
                fontSize: 12, padding: "5px 13px", borderRadius: 100,
                border: "1px solid",
                borderColor: cat === c ? "var(--tx-1)"  : "var(--border)",
                background:  cat === c ? "var(--tx-1)"  : "transparent",
                color:       cat === c ? "var(--bg)"    : "var(--tx-2)",
                fontFamily:  "var(--sans)", fontWeight: cat === c ? 500 : 400,
                transition: "all 0.15s ease",
              }}>{c}</button>
            ))}
          </div>
        </div>

        {/* Row list */}
        <div style={{ borderTop: "1px solid var(--border)" }}>
          {list.map(({ title, org, date, tier, note }, i) => {
            const s = TIER[tier] || TIER["School"];
            return (
              <div key={title} className={`ach-cols ${f()}`} style={{
                display: "grid", gridTemplateColumns: "1fr 130px 96px",
                gap: "2rem", padding: "1.375rem 0",
                borderBottom: "1px solid var(--border)",
                alignItems: "start",
                transitionDelay: `${i * 45}ms`,
              }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: "var(--tx-1)", marginBottom: "0.25rem" }}>{title}</p>
                  <p className="caption">{org}</p>
                  <p className="caption" style={{ marginTop: "0.2rem", fontStyle: "italic" }}>{note}</p>
                </div>
                <p className="caption" style={{ paddingTop: 2 }}>{date}</p>
                <div style={{ paddingTop: 2 }}>
                  <span style={{
                    fontSize: 11, padding: "2px 9px", borderRadius: 100,
                    color: s.color, background: s.bg,
                    border: s.bg === "transparent" ? "none" : "1px solid var(--border)",
                    display: "inline-block",
                  }}>{tier}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className={`stat-row ${f("d4")}`} style={{
          display: "flex", gap: "3rem", marginTop: "3rem",
          paddingTop: "2rem", borderTop: "1px solid var(--border)", flexWrap: "wrap",
        }}>
          {[
            { n: "1",     sub: "National gold" },
            { n: "3",     sub: "Countries competed in" },
            { n: "2×",    sub: "ASSET recognised" },
          ].map(({ n, sub }) => (
            <div key={sub}>
              <p style={{ fontSize: "1.2rem", fontWeight: 500, letterSpacing: "-0.04em", color: "var(--tx-1)", marginBottom: 4 }}>{n}</p>
              <p className="caption">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
