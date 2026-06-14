import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface InteractiveCTAProps {
  onOpenConsultation: () => void;
}

export default function InteractiveCTA({ onOpenConsultation }: InteractiveCTAProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.2, 0.6], [60, 0]);
  const bgScale1 = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1]);
  const bgScale2 = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[40vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden bg-zinc-950 py-16 md:py-0"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-[#987B5B]/5 blur-3xl"
          style={{ top: "20%", left: "30%", scale: bgScale1 }}
        />
        <motion.div
          className="absolute w-[300px] md:w-[400px] h-[300px] md:h-[400px] rounded-full bg-[#7C6348]/5 blur-3xl"
          style={{ bottom: "10%", right: "20%", scale: bgScale2 }}
        />
      </div>

      <motion.div
        className="relative z-10 text-center px-6"
        style={{ opacity, y: textY }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-mono text-zinc-500 block mb-4 md:mb-6">
          Ready to Begin?
        </span>
        <h2 className="text-[clamp(3rem,12vw,7.5rem)] font-serif text-white font-light tracking-[-0.03em] leading-[0.9] uppercase">
          Let&apos;s Talk
        </h2>
        <p className="mt-4 md:mt-6 text-zinc-400 text-[13px] md:text-base max-w-lg mx-auto font-light leading-relaxed">
          Your vision deserves a canvas worthy of its ambition. Let us craft something extraordinary together.
        </p>
        <motion.button
          onClick={onOpenConsultation}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="mt-8 md:mt-10 px-7 md:px-10 py-3 md:py-4 bg-white text-zinc-950 font-sans font-bold text-[11px] md:text-xs tracking-widest uppercase rounded-full transition-all hover:bg-[#987B5B] hover:text-white cursor-pointer"
        >
          Book a Private Consultation
        </motion.button>
      </motion.div>
    </div>
  );
}
