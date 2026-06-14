import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useTextReveal(selector: string, options?: { stagger?: number; delay?: number }) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(selector, {
        y: 120,
        opacity: 0,
        rotationX: -80,
        stagger: options?.stagger ?? 0.08,
        duration: 1.2,
        delay: options?.delay ?? 0,
        ease: "power4.out",
        scrollTrigger: {
          trigger: selector,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });
    return () => ctx.revert();
  }, [selector, options?.stagger, options?.delay]);
}

export function useParallax(ref: RefObject<HTMLElement | null>, speed: number = 0.3) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: () => speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, [ref, speed]);
}

export function useFadeInOnScroll(ref: RefObject<HTMLElement | null>, options?: { y?: number; duration?: number; delay?: number }) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: options?.y ?? 60,
        opacity: 0,
        duration: options?.duration ?? 1,
        delay: options?.delay ?? 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });
    return () => ctx.revert();
  }, [ref, options?.y, options?.duration, options?.delay]);
}

export function useStaggerReveal(containerRef: RefObject<HTMLElement | null>, childSelector: string, options?: { stagger?: number }) {
  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(childSelector, {
        y: 50,
        opacity: 0,
        stagger: options?.stagger ?? 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, [containerRef, childSelector, options?.stagger]);
}

export function useMagneticHover(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: "power2.out" });
    };

    const handleLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [ref]);
}

export function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return ref;
}

export function useHorizontalScroll(containerRef: RefObject<HTMLElement | null>, panelSelector: string) {
  useEffect(() => {
    if (!containerRef.current) return;
    const panels = containerRef.current.querySelectorAll(panelSelector);
    if (!panels.length) return;

    const ctx = gsap.context(() => {
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: () => "+=" + (containerRef.current!.offsetWidth * (panels.length - 1)),
        },
      });
    });
    return () => ctx.revert();
  }, [containerRef, panelSelector]);
}

export function useCountUp(ref: RefObject<HTMLElement | null>, target: number, duration: number = 2) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          if (ref.current) ref.current.textContent = Math.round(obj.val).toString();
        },
      });
    });
    return () => ctx.revert();
  }, [ref, target, duration]);
}
