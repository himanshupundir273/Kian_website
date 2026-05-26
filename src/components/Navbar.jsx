import { useState, useEffect } from "react";

const NAV = [
  { href: "#about",        label: "About"        },
  { href: "#achievements", label: "Achievements" },
  { href: "#projects",     label: "Projects"     },
  { href: "#contact",      label: "Contact"      },
];

const Sun = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
  </svg>
);
const Moon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
  </svg>
);

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const headerStyle = {
    position: "fixed", inset: "0 0 auto",
    zIndex: 50, height: 56,
    display: "flex", alignItems: "center",
    borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
    background: scrolled ? "var(--bg)" : "transparent",
    transition: "background 0.35s ease, border-color 0.35s ease",
  };

  const linkStyle = {
    fontSize: 13, color: "var(--tx-2)",
    textDecoration: "none", fontWeight: 400,
    transition: "color 0.15s ease",
  };

  const btnStyle = {
    width: 30, height: 30, borderRadius: "50%",
    border: "1px solid var(--border)", background: "none",
    color: "var(--tx-2)",
    display: "flex", alignItems: "center", justifyContent: "center",
    transition: "border-color 0.15s ease, color 0.15s ease",
    flexShrink: 0,
  };

  return (
    <>
      <header style={headerStyle}>
        <div className="wrap" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#" style={{ fontSize: 14, fontWeight: 500, color: "var(--tx-1)", textDecoration: "none", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Kiaan Jain
          </a>

          {/* Desktop */}
          <nav className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            {NAV.map(({ href, label }) => (
              <a key={href} href={href} style={linkStyle}
                onMouseEnter={e => e.target.style.color = "var(--tx-1)"}
                onMouseLeave={e => e.target.style.color = "var(--tx-2)"}
              >{label}</a>
            ))}
            <button onClick={() => setDark(!dark)} style={btnStyle} aria-label="Toggle theme"
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--tx-1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)";     e.currentTarget.style.color = "var(--tx-2)"; }}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </nav>

          {/* Mobile controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <button onClick={() => setDark(!dark)} style={btnStyle} aria-label="Toggle theme"
              className="hide-mobile" // actually show on mobile only via below
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button onClick={() => setOpen(o => !o)} aria-label="Menu"
              style={{ background: "none", border: "none", color: "var(--tx-1)", padding: 6, display: "flex", flexDirection: "column", gap: "4px" }}
              className="show-mobile"
            >
              <span style={{ display: "block", width: 16, height: "1px", background: "currentColor", transition: "transform 0.2s ease, opacity 0.2s ease", transform: open ? "rotate(45deg) translate(3.5px,3.5px)" : "none" }} />
              <span style={{ display: "block", width: 16, height: "1px", background: "currentColor", opacity: open ? 0 : 1, transition: "opacity 0.2s ease" }} />
              <span style={{ display: "block", width: 16, height: "1px", background: "currentColor", transition: "transform 0.2s ease", transform: open ? "rotate(-45deg) translate(3.5px,-3.5px)" : "none" }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div style={{ position: "fixed", top: 56, left: 0, right: 0, zIndex: 49, background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="wrap" style={{ paddingTop: "1.25rem", paddingBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "1.125rem" }}>
            {NAV.map(({ href, label }) => (
              <a key={href} href={href} onClick={() => setOpen(false)}
                style={{ fontSize: 14, color: "var(--tx-2)", textDecoration: "none" }}
              >{label}</a>
            ))}
            <button onClick={() => setDark(!dark)} style={{ ...btnStyle, alignSelf: "flex-start", marginTop: 4 }} aria-label="Toggle theme">
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 641px) { .show-mobile { display:none!important; } }
        @media (max-width: 640px) { .hide-mobile { display:none!important; } }
      `}</style>
    </>
  );
}
