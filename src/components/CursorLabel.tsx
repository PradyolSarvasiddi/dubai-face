import { useState, useEffect } from "react";
import { useMousePosition } from "../hooks/useMousePosition";
import { motion, AnimatePresence } from "framer-motion";

interface CursorLabelProps {
  label: string;
}

export default function CursorLabel({ label }: CursorLabelProps) {
  const { x, y } = useMousePosition();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hasLabel = target.closest("[data-cursor-label]");
      setVisible(!!hasLabel);
    };
    window.addEventListener("mouseover", handler);
    return () => window.removeEventListener("mouseover", handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed pointer-events-none z-[200] px-3 py-1.5 bg-zinc-950/90 backdrop-blur-sm text-white text-[10px] uppercase tracking-[0.2em] font-mono rounded-full whitespace-nowrap"
          style={{ left: x + 16, top: y + 16 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
        >
          {label}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
