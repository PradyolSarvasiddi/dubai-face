import { useRef, useEffect, useState } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
}

export default function MagneticButton({ children, className = "", onClick, strength = 0.4 }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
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
      const radius = Math.max(rect.width, rect.height) * 1.5;

      if (dist < radius) {
        const pullX = dx * strength * (1 - dist / radius);
        const pullY = dy * strength * (1 - dist / radius);
        el.style.transform = `translate(${pullX}px, ${pullY}px)`;
      }
    };

    const handleEnter = () => setIsHovering(true);
    const handleLeave = () => {
      el.style.transform = "translate(0, 0)";
      setIsHovering(false);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength]);

  return (
    <button
      ref={ref}
      className={`transition-transform duration-200 ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
