import { useEffect, useRef } from "react";
import { ArrowDown, Flame, Award, Users } from "lucide-react";
import { METRICS } from "../data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  onLearnMore: () => void;
}

export default function About({ onLearnMore }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ribbonRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ribbonRef.current, start: "top 85%" },
      });

      gsap.from(".about-heading-line", {
        y: 80,
        opacity: 0,
        rotationX: -40,
        stagger: 0.15,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });

      gsap.from(".about-paragraph", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: textRef.current, start: "top 80%" },
      });

      gsap.from(".about-image", {
        scale: 0.85,
        opacity: 0,
        y: 60,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: imagesRef.current, start: "top 80%" },
      });

      const images = gsap.utils.toArray<HTMLElement>(".about-image");
      images.forEach((img, i) => {
        gsap.to(img, {
          y: (i % 2 === 0 ? -30 : -50),
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      const counterEls = gsap.utils.toArray<HTMLElement>(".metric-counter");
      counterEls.forEach((el) => {
        const target = parseInt(el.dataset.target || "0");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.textContent = Math.round(obj.val).toString(); },
        });
      });

      gsap.from(".metric-card", {
        y: 60,
        opacity: 0,
        scale: 0.92,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: metricsRef.current, start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getIcon = (label: string) => {
    if (label.includes("Project")) return <Award className="text-amber-500" size={24} />;
    if (label.includes("Years")) return <Flame className="text-amber-500" size={24} />;
    return <Users className="text-amber-500" size={24} />;
  };

  return (
    <section ref={sectionRef} id="about" className="py-5 md:py-16 bg-[#F9F9F6] font-sans px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={ribbonRef} className="grid grid-cols-1 md:grid-cols-3 border-y border-zinc-200 py-3 md:py-4 mb-4 md:mb-10 text-center md:text-left gap-2 md:gap-4">
          <div className="text-xs uppercase font-mono tracking-widest text-[#7C6348] font-semibold">
            THE DUBAI FACE
          </div>
          <div className="text-xs uppercase font-mono tracking-widest text-zinc-400 flex items-center justify-center gap-2">
            <span>SCROLL DOWN</span>
            <ArrowDown size={12} className="animate-bounce" />
          </div>
          <div className="text-xs uppercase font-mono tracking-widest text-[#7C6348] md:text-right font-semibold">
            ESTABLISHED IN 2005
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col justify-between h-full">
            <div>
              <span className="about-heading-line text-[12px] uppercase font-mono tracking-[0.25em] text-zinc-400 font-bold block mb-3">
                (01) About Us
              </span>
              <div ref={headingRef}>
                <h2 className="about-heading-line text-3xl sm:text-4xl md:text-[45px] leading-[1.1] font-serif text-zinc-900 font-semibold tracking-tight max-w-xl">
                  Experience Luxury Like Never Before
                </h2>
              </div>

              <div ref={textRef} className="mt-4 md:mt-6 border-l-2 border-zinc-300 pl-4 md:pl-6 text-zinc-600 font-sans leading-relaxed text-sm md:text-base space-y-3 md:space-y-4 font-light">
                <p className="about-paragraph">
                  It all started with a sketch on a coffee-stained napkin. Our founder, Oliver Vance, had a vision—a dream of building not just structures, but genuine multi-sensory experiences.
                </p>
                <p className="about-paragraph">
                  Armed with boundless creativity, a small but dynamic design team, and a shared love for timeless modernism, The Dubai Face was born in 2005. Today, we are a premier architectural and planning firm specializing in ultra-luxury, high-end beachfront villas and curated interior/exterior master layouts.
                </p>
                <p className="about-paragraph">
                  Whether your goal is to locate and acquire your dream shoreline sanctuary or to transform your existing environment into a bespoke modern masterpiece, our team provides turn-key, stress-free architectural services.
                </p>
              </div>
            </div>

            <div className="mt-6 md:mt-8">
              <button
                onClick={onLearnMore}
                className="px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-sans font-bold rounded-lg text-xs tracking-widest uppercase transition-all duration-200 shadow-sm cursor-pointer active:scale-[0.98]"
              >
                Learn More
              </button>
            </div>
          </div>

          <div ref={imagesRef} className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="about-image rounded-xl overflow-hidden aspect-[4/5] border border-zinc-200 shadow-sm relative group">
                <img
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80"
                  alt="High-end exterior design concept"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-zinc-950/5 group-hover:bg-transparent transition-all" />
              </div>
              <div className="about-image p-4 bg-white border border-zinc-200 shadow-sm rounded-xl">
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 block mb-1">
                  LOCATION FOCUS
                </span>
                <span className="text-zinc-900 text-xs font-serif font-semibold">
                  Waterfront Estates & Sand Cliffs
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="about-image p-4 bg-white border border-zinc-200 shadow-sm rounded-xl">
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 block mb-1">
                  CORE PRINCIPLE
                </span>
                <span className="text-zinc-900 text-xs font-serif font-semibold">
                  Symmetry, Light & Nature
                </span>
              </div>
              <div className="about-image rounded-xl overflow-hidden aspect-[4/5] border border-zinc-200 shadow-sm relative group">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80"
                  alt="Luxury exterior landscape water feature"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-zinc-950/5 group-hover:bg-transparent transition-all" />
              </div>
            </div>
          </div>
        </div>

        <div ref={metricsRef} className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8 mt-6 md:mt-12 pt-5 md:pt-10 border-t border-zinc-200">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="metric-card p-6 bg-white hover:bg-zinc-50/50 border border-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-2xl transition-all group hover:border-zinc-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F9F9F6] border border-zinc-200 flex items-center justify-center transition-all shadow-sm">
                  {getIcon(metric.label)}
                </div>
                <span className="text-[10px] tracking-widest uppercase font-mono text-zinc-400 font-bold">
                  Verified Metric
                </span>
              </div>
              <div className="flex items-baseline">
                <span className="metric-counter text-4xl md:text-5xl font-bold font-serif text-zinc-900 transition-colors" data-target={metric.targetValue}>
                  0
                </span>
                <span className="text-2xl font-bold font-serif text-[#7C6348] ml-0.5">
                  {metric.suffix}
                </span>
              </div>
              <h4 className="mt-2 text-zinc-900 text-sm font-semibold tracking-tight font-sans">
                {metric.label}
              </h4>
              <p className="mt-1 text-zinc-600 text-xs leading-relaxed font-sans font-light">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
