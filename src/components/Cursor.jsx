import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot  = useRef(null);
  const ring = useRef(null);
  const m    = useRef({ x: 0, y: 0 });
  const r    = useRef({ x: 0, y: 0 });
  const raf  = useRef(null);

  useEffect(() => {
    const move = (e) => {
      m.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
      }
    };

    const loop = () => {
      r.current.x += (m.current.x - r.current.x) * 0.1;
      r.current.y += (m.current.y - r.current.y) * 0.1;
      if (ring.current) {
        ring.current.style.transform = `translate(${r.current.x - 12}px, ${r.current.y - 12}px)`;
      }
      raf.current = requestAnimationFrame(loop);
    };

    const over = (e) => {
      const on = !!e.target.closest("a, button");
      if (ring.current) ring.current.style.opacity = on ? "0.4" : "0.18";
      if (dot.current)  dot.current.style.opacity  = on ? "0"   : "1";
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    raf.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const base = {
    position: "fixed", top: 0, left: 0,
    pointerEvents: "none", zIndex: 9999,
    willChange: "transform",
  };

  return (
    <>
      <div ref={dot} style={{ ...base, width: 6, height: 6, borderRadius: "50%", background: "var(--tx-1)" }} />
      <div ref={ring} style={{ ...base, width: 24, height: 24, borderRadius: "50%", border: "1px solid var(--tx-1)", opacity: 0.18, transition: "opacity 0.2s ease" }} />
    </>
  );
}
