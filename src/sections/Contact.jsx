import { useState } from "react";
import { useInView } from "../hooks/useInView";

const EMAIL = "kiaan.jain2011@gmail.com";

export default function Contact() {
  const [ref, on] = useInView();
  const [done, setDone] = useState(false);
  const f = (cls = "") => `fade ${on ? "in" : ""} ${cls}`;

  const copy = () => {
    navigator.clipboard.writeText(EMAIL);
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };

  return (
    <section id="contact" className="section">
      <div className="wrap" ref={ref} style={{ maxWidth: 560 }}>

        <p className={`eyebrow ${f()}`}      style={{ marginBottom: "1.5rem" }}>Contact</p>
        <h2 className={`heading ${f("d1")}`} style={{ marginBottom: "1.5rem" }}>Let's connect.</h2>

        <p className={`body-text ${f("d2")}`} style={{ marginBottom: "3rem" }}>
          Open to conversations with coaches, recruiters, and collaborators.
          Parents are welcome to reach out for official enquiries.
        </p>

        {/* Email row — light, not a heavy card */}
        <div className={f("d3")} style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "1rem", flexWrap: "wrap",
          paddingBottom: "1.5rem", borderBottom: "1px solid var(--border)",
          marginBottom: "1.75rem",
        }}>
          <div>
            <p className="caption" style={{ marginBottom: "0.25rem" }}>Email</p>
            <p style={{ fontSize: 14, color: "var(--tx-1)" }}>{EMAIL}</p>
          </div>
          <div style={{ display: "flex", gap: "0.625rem" }}>
            <button onClick={copy} style={{
              fontSize: 12, padding: "7px 14px", borderRadius: 7,
              border: "1px solid var(--border)", background: "none",
              color: "var(--tx-2)", fontFamily: "var(--sans)",
              transition: "all 0.15s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--tx-1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)";     e.currentTarget.style.color = "var(--tx-2)"; }}
            >
              {done ? "Copied ✓" : "Copy"}
            </button>
            <a href={`mailto:${EMAIL}`} style={{
              fontSize: 12, padding: "7px 14px", borderRadius: 7,
              background: "var(--tx-1)", color: "var(--bg)",
              textDecoration: "none", fontWeight: 500,
              transition: "opacity 0.15s ease",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.78"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Send email
            </a>
          </div>
        </div>

        {/* Secondary info */}
        <div className={f("d4")} style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
          <div>
            <p className="caption" style={{ marginBottom: "0.25rem" }}>School</p>
            <p style={{ fontSize: 13, color: "var(--tx-1)" }}>Step By Step School, Noida</p>
          </div>
          <div>
            <p className="caption" style={{ marginBottom: "0.25rem" }}>LinkedIn</p>
            <p style={{ fontSize: 13, color: "var(--tx-3)", fontStyle: "italic" }}>Coming soon</p>
          </div>
        </div>
      </div>
    </section>
  );
}
