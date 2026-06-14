import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StrokeTextProps {
  text: string;
  className?: string;
  fillClassName?: string;
}

export default function StrokeText({ text, className = "", fillClassName = "" }: StrokeTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current || !fillRef.current) return;

    gsap.to(fillRef.current, {
      backgroundPosition: "100% 0",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "top 30%",
        scrub: true,
      },
    });
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <span
        ref={fillRef}
        className={fillClassName}
        style={{
          background: `linear-gradient(to right, currentColor 0%, currentColor 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundSize: "0% 100%",
          backgroundRepeat: "no-repeat",
        }}
      >
        {text}
      </span>
    </div>
  );
}
