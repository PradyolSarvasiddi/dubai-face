import { useEffect, useRef } from "react";
import { WHY_CHOOSE_US } from "../data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-label", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });

      gsap.from(".why-heading", {
        y: 80,
        opacity: 0,
        rotationX: -30,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });

      gsap.from(".why-desc", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 75%" },
      });

      gsap.from(".why-card", {
        y: 80,
        opacity: 0,
        scale: 0.9,
        rotationY: 5,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
      });

      const cards = gsap.utils.toArray<HTMLElement>(".why-card");
      cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { scale: 1.03, y: -8, duration: 0.4, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { scale: 1, y: 0, duration: 0.5, ease: "power2.out" });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-choose" className="py-12 md:py-28 bg-[#F9F9F6] px-6 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="mb-7 md:mb-12 max-w-2xl">
          <span className="why-label text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-500 font-bold block mb-2">
            Why Choose Us
          </span>
          <h2 className="why-heading text-[28px] sm:text-4xl md:text-5xl font-serif text-zinc-900 font-bold tracking-tight leading-tight">
            WHERE EXCELLENCE<br />IS STANDARD.
          </h2>
          <p className="why-desc mt-4 text-zinc-600 text-[14px] md:text-sm font-sans font-light leading-relaxed">
            By combining visionary architecture with premium materials, we craft environments designed to stand the test of time.
          </p>

        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              className={`why-card p-6 md:p-8 rounded-2xl bg-white border border-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:border-zinc-400 transition-all flex flex-col justify-between group cursor-default relative overflow-hidden min-h-[220px] md:min-h-[260px] will-change-transform ${
                index === 3 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-900/5 rounded-full blur-2xl group-hover:bg-[#987B5B]/10 transition-all duration-700" />
              <div>
                <div className="text-sm font-mono text-zinc-400 font-bold tracking-widest mb-5">
                  {item.index}
                </div>
                <h3 className="text-lg md:text-xl font-serif text-zinc-900 font-semibold tracking-tight transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-zinc-600 text-[13px] md:text-sm font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 h-[1.5px] w-8 bg-zinc-200 group-hover:w-full group-hover:bg-[#987B5B] transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
