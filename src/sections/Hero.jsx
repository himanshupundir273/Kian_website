import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

const roles = ["Student-Athlete", "Engineer & Builder", "National Swimmer"];

export default function Hero() {
  const [ref, on] = useInView({ threshold: 0.01 });
  const [idx, setIdx]       = useState(0);
  const [txt, setTxt]       = useState("");
  const [del, setDel]       = useState(false);

  useEffect(() => {
    const w = roles[idx];
    const t = setTimeout(() => {
      if (!del && txt.length < w.length)  setTxt(w.slice(0, txt.length + 1));
      else if (!del && txt.length === w.length) setDel(true);
      else if (del  && txt.length > 0)    setTxt(txt.slice(0, -1));
      else { setDel(false); setIdx(i => (i + 1) % roles.length); }
    }, !del ? (txt.length === w.length ? 2200 : 68) : 38);
    return () => clearTimeout(t);
  }, [txt, del, idx]);

  const f = (cls) => `fade ${on ? "in" : ""} ${cls}`;

  return (
    <section ref={ref} style={{ paddingTop: "clamp(8rem, 15vw, 11rem)", paddingBottom: "clamp(5rem, 9vw, 8rem)" }}>
      <div className="wrap">

        {/* Eyebrow */}
        <p className={`eyebrow ${f("")}`} style={{ marginBottom: "2.25rem" }}>
          Noida, India · Born 2011
        </p>

        {/* Name */}
        <h1 className={`display ${f("d1")}`} style={{ marginBottom: "1.25rem" }}>
          Kiaan Jain
        </h1>

        {/* Italic role */}
        <p className={f("d2")} style={{
          fontFamily: "var(--serif)", fontStyle: "italic",
          fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
          color: "var(--tx-2)", letterSpacing: "-0.01em",
          marginBottom: "2rem", minHeight: "1.6em",
        }}>
          {txt}
          <span className="caret" style={{ borderRight: "1.5px solid var(--tx-3)", marginLeft: 1 }}>&thinsp;</span>
        </p>

        {/* One sentence */}
        <p className={`body-text ${f("d3")}`} style={{ maxWidth: 440, marginBottom: "3rem" }}>
          Balancing elite swimming with a curiosity for engineering.
          I train hard, build things, and believe the best of me is still ahead.
        </p>

        {/* CTAs */}
        <div className={f("d4")} style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
          <a href="#achievements"
            style={{
              fontSize: 13, fontWeight: 500, padding: "9px 18px",
              borderRadius: 7, textDecoration: "none",
              background: "var(--tx-1)", color: "var(--bg)",
              transition: "opacity 0.15s ease",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.78"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            View achievements
          </a>
          <a href="#contact"
            style={{ fontSize: 13, color: "var(--tx-2)", textDecoration: "none", transition: "color 0.15s ease" }}
            onMouseEnter={e => e.target.style.color = "var(--tx-1)"}
            onMouseLeave={e => e.target.style.color = "var(--tx-2)"}
          >
            Get in touch →
          </a>
        </div>

        {/* Stats */}
        <div className={`stat-row ${f("d5")}`} style={{
          display: "flex", gap: "3.5rem",
          marginTop: "5rem", paddingTop: "2.5rem",
          borderTop: "1px solid var(--border)",
          flexWrap: "wrap",
        }}>
          {[
            { n: "1st",       sub: "ISSO National Games"     },
            { n: "3×",        sub: "International meets"     },
            { n: "Top 15%",   sub: "Ei ASSET nationally"     },
          ].map(({ n, sub }) => (
            <div key={sub}>
              <p style={{ fontSize: "1.25rem", fontWeight: 500, letterSpacing: "-0.04em", color: "var(--tx-1)", marginBottom: 4 }}>{n}</p>
              <p className="caption">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
