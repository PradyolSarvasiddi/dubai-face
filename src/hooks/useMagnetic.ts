import { useRef, useEffect, useState } from "react";

export function useMagnetic(strength = 0.3, radius = 100) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius) {
        const pullX = dx * strength * (1 - dist / radius);
        const pullY = dy * strength * (1 - dist / radius);
        el.style.transform = `translate(${pullX}px, ${pullY}px)`;
        setIsHovering(true);
      } else {
        el.style.transform = "translate(0, 0)";
        setIsHovering(false);
      }
    };

    const handleLeave = () => {
      el.style.transform = "translate(0, 0)";
      setIsHovering(false);
    };

    window.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength, radius]);

  return { ref, isHovering };
}
