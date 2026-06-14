import { motion } from "framer-motion";

const partners = [
  "ARCHITECTURAL DIGEST",
  "DEZEEN",
  "WALLPAPER*",
  "VOGUE LIVING",
  "ELLE DECOR",
  "SURFACE",
  "FRAME",
  "DIVISARE",
];

export default function LogoMarquee() {
  const renderPartner = (partner: string, index: number) => (
    <span key={`${partner}-${index}`} className="text-xs uppercase tracking-[0.4em] font-mono text-zinc-600 font-semibold whitespace-nowrap px-8">
      {partner}
    </span>
  );

  return (
    <div className="overflow-hidden border-y border-zinc-200/50 bg-[#F9F9F6] py-3 md:py-4">
      <motion.div
        className="flex items-center gap-0"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 40,
            ease: "linear",
          },
        }}
      >
        {partners.map((p, i) => renderPartner(p, i))}
        {partners.map((p, i) => renderPartner(p, i + partners.length))}
      </motion.div>
    </div>
  );
}
