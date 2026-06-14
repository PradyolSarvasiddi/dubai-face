import { motion } from "framer-motion";

interface MarqueeProps {
  text: string;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export default function Marquee({ text, speed = 30, direction = "left", className = "" }: MarqueeProps) {
  const content = `${text}    •    ${text}    •    ${text}    •    ${text}    •    `;

  return (
    <div className={`overflow-hidden whitespace-nowrap bg-[#F9F9F6] py-3 md:py-5 ${className}`}>
      <motion.div
        className="inline-block"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
      >
        <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.3em] font-mono text-zinc-400 font-semibold">
          {content}
        </span>
      </motion.div>
    </div>
  );
}
