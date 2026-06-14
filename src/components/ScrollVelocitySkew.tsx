import { useRef, useEffect, useState } from "react";
import { useScrollVelocity } from "../hooks/useScrollVelocity";

interface ScrollVelocitySkewProps {
  children: React.ReactNode;
  className?: string;
  maxSkew?: number;
}

export default function ScrollVelocitySkew({ children, className = "", maxSkew = 3 }: ScrollVelocitySkewProps) {
  const velocity = useScrollVelocity();
  const [skew, setSkew] = useState(0);
  const lastScrollY = useRef(0);
  const direction = useRef(1);

  useEffect(() => {
    const currentScrollY = window.scrollY;
    direction.current = currentScrollY > lastScrollY.current ? 1 : -1;
    lastScrollY.current = currentScrollY;

    const skewAmount = Math.min(velocity * 0.15, maxSkew) * direction.current;
    setSkew(skewAmount);
  }, [velocity, maxSkew]);

  return (
    <div
      className={className}
      style={{
        transform: `skewY(${skew}deg)`,
        transition: "transform 0.15s cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      {children}
    </div>
  );
}
