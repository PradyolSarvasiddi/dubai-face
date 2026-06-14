import { useState, useEffect, useRef } from "react";

interface TextScrambleProps {
  children: string;
  className?: string;
  speed?: number;
}

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

export default function TextScramble({ children, className = "", speed = 40 }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(children);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const originalText = children;

  useEffect(() => {
    if (isHovering) {
      let iteration = 0;
      intervalRef.current = setInterval(() => {
        setDisplayText(
          originalText
            .split("")
            .map((char, i) => {
              if (i < iteration) return originalText[i];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );
        iteration += 1 / 2;
        if (iteration >= originalText.length) {
          setDisplayText(originalText);
          if (intervalRef.current) clearInterval(intervalRef.current);
        }
      }, speed);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setDisplayText(originalText);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovering, originalText, speed]);

  return (
    <span
      className={className}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {displayText}
    </span>
  );
}
