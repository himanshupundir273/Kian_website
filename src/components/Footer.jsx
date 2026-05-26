export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "2rem 0" }}>
      <div className="wrap" style={{
        display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap", gap: "1rem",
      }}>
        <p className="caption">Kiaan Jain</p>
        <p className="caption">© {new Date().getFullYear()}</p>
        <p className="caption">Open to opportunities</p>
      </div>
    </footer>
  );
}
