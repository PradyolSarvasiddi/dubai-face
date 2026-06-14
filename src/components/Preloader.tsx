import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const [count, setCount] = useState(0);
  const [svgComplete, setSvgComplete] = useState(false);

  useEffect(() => {
    const obj = { val: 0 };
    const tl = gsap.timeline();

    if (svgPathRef.current) {
      const length = svgPathRef.current.getTotalLength();
      gsap.set(svgPathRef.current, { strokeDasharray: length, strokeDashoffset: length });

      tl.to(svgPathRef.current, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: "power2.inOut",
        onComplete: () => setSvgComplete(true),
      });
    }

    tl.to(obj, {
      val: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(obj.val)),
    }, "-=1.2");

    tl.to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.3,
      ease: "power2.in",
    }, "-=0.2");

    tl.to(containerRef.current, {
      yPercent: -100,
      duration: 0.7,
      ease: "power3.inOut",
      onComplete,
    }, "-=0.1");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] bg-zinc-950 flex items-center justify-center"
    >
      <div ref={textRef} className="flex flex-col items-center justify-center gap-6 md:gap-8 text-center">
        <svg width="80" height="80" viewBox="0 0 120 120" fill="none" className="mb-2 md:mb-4 md:w-[120px] md:h-[120px] shrink-0">
          <path
            ref={svgPathRef}
            d="M60 10 L110 35 L110 85 L60 110 L10 85 L10 35 Z"
            stroke="#987B5B"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M60 25 L95 42 L95 78 L60 95 L25 78 L25 42 Z"
            stroke="#987B5B"
            strokeWidth="1"
            fill="none"
            opacity="0.4"
          />
          <text x="60" y="58" textAnchor="middle" fill="white" fontSize="14" fontFamily="Playfair Display" fontWeight="300" letterSpacing="0.1em" opacity={svgComplete ? 1 : 0}>
            TDF
          </text>
          <text x="60" y="72" textAnchor="middle" fill="#987B5B" fontSize="6" fontFamily="monospace" letterSpacing="0.3em" opacity={svgComplete ? 1 : 0}>
            EST. 2005
          </text>
        </svg>

        <div className="text-white/40 text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] font-mono">
          Loading Experience
        </div>
        <div className="text-white text-5xl md:text-8xl font-serif font-light tracking-tight">
          <span>{count}</span>
          <span className="text-[#987B5B]">%</span>
        </div>
        <div className="w-36 md:w-48 h-[1px] bg-white/10 relative overflow-hidden shrink-0">
          <div
            className="absolute inset-y-0 left-0 bg-[#987B5B] transition-all duration-100"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  );
}
