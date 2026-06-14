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
    <section ref={sectionRef} id="why-choose" className="py-5 md:py-16 bg-[#F9F9F6] px-4 sm:px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="mb-4 md:mb-10 max-w-2xl">
          <span className="why-label text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-500 font-bold block mb-2">
            Why Choose Us
          </span>
          <h2 className="why-heading text-3xl sm:text-4xl md:text-5xl font-serif text-zinc-900 font-bold tracking-tight">
            WHERE EXCELLENCE <br /> IS STANDARD.
          </h2>
          <p className="why-desc mt-4 text-zinc-600 text-sm font-sans font-light leading-relaxed">
            By combining visionary architecture with premium materials, we craft environments designed to stand the test of time. Here is the framework guiding every creation.
          </p>

          <div className="mt-4 md:mt-10 flex items-center gap-3 md:gap-6">
            <div className="h-[1px] w-16 bg-zinc-300" />
            <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#7C6348] font-semibold">
              Discovering the Art of Living
            </span>
            <div className="h-[1px] w-16 bg-zinc-300" />
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              className={`why-card p-5 sm:p-8 rounded-xl md:rounded-2xl bg-white border border-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:border-zinc-400 transition-all flex flex-col justify-between group cursor-default relative overflow-hidden min-h-[200px] md:min-h-[260px] will-change-transform ${
                index === 3 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-900/5 rounded-full blur-2xl group-hover:bg-[#987B5B]/10 transition-all duration-700" />
              <div>
                <div className="text-sm font-mono text-zinc-400 font-bold tracking-widest mb-6">
                  {item.index}
                </div>
                <h3 className="text-lg md:text-xl font-serif text-zinc-900 font-semibold tracking-tight transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-zinc-600 text-xs md:text-sm font-light leading-relaxed">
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
