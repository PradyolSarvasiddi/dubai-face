import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
  className?: string;
  stagger?: number;
  threshold?: number;
}

export default function AnimatedText({ text, className = "", stagger = 0.03, threshold = 0.8 }: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chars = containerRef.current.querySelectorAll(".anim-char");

    gsap.fromTo(
      chars,
      {
        opacity: 0,
        y: 60,
        rotateX: -40,
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: `top ${threshold * 100}%`,
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [stagger, threshold]);

  return (
    <div ref={containerRef} className={className} style={{ perspective: "1000px" }}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="anim-char inline-block"
          style={{ transformOrigin: "bottom center" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}
