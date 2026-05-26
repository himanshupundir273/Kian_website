import { useEffect, useRef, useState } from "react";

export function useInView(opts = {}) {
  const ref  = useRef(null);
  const [on, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { set(true); obs.disconnect(); }
    }, { threshold: 0.1, ...opts });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, on];
}
