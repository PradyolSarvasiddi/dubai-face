import { useState, useEffect, useRef } from "react";

export function useScrollVelocity() {
  const [velocity, setVelocity] = useState(0);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());
  const rafId = useRef<number>(0);

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      const dt = now - lastTime.current;
      if (dt > 0) {
        const dy = window.scrollY - lastScrollY.current;
        const v = Math.abs(dy / dt) * 16;
        setVelocity((prev) => prev + (v - prev) * 0.3);
      }
      lastScrollY.current = window.scrollY;
      lastTime.current = now;
      rafId.current = requestAnimationFrame(update);
    };

    rafId.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId.current);
  }, []);

  return velocity;
}
