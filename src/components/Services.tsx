import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Eye } from "lucide-react";
import { SERVICES } from "../data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onDiscoverMore: (serviceTitle: string) => void;
}

export default function Services({ onDiscoverMore }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-label", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });

      gsap.from(".services-title", {
        y: 80,
        opacity: 0,
        rotationX: -30,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });

      gsap.from(carouselRef.current, {
        y: 80,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: carouselRef.current, start: "top 85%" },
      });

      gsap.from(".services-side-text", {
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: carouselRef.current, start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % SERVICES.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  const currentService = SERVICES[activeIndex];

  return (
    <section ref={sectionRef} id="services" className="py-5 md:py-16 bg-[#F9F9F6] px-4 sm:px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="text-center mb-4 md:mb-10">
          <span className="services-label text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold block mb-2">
            Bespoke Solutions
          </span>
          <h2 className="services-title text-3xl sm:text-4xl md:text-5xl font-serif text-zinc-900 font-bold mt-2 tracking-tight">
            LUXURY LIVING, DESIGNED <br className="hidden sm:block" /> TO PERFECTION
          </h2>
          <div className="w-16 h-[1px] bg-zinc-300 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative py-2">
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center text-center">
            <span className="services-side-text text-xs font-mono tracking-[0.25em] text-zinc-400 uppercase origin-center -rotate-90 whitespace-nowrap">
              [ Our Services ]
            </span>
          </div>

          <div ref={carouselRef} className="col-span-12 lg:col-span-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center bg-white p-4 sm:p-6 md:p-10 rounded-2xl md:rounded-3xl border border-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.03)] min-h-[360px] md:min-h-[460px]">
            <div className="md:col-span-5 flex flex-col justify-between h-full space-y-4 md:space-y-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold mb-2">
                  {currentService.index}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -30, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  >
                    <h3 className="text-2xl sm:text-3xl font-serif text-zinc-900 font-semibold tracking-tight">
                      {currentService.title}
                    </h3>
                    <p className="mt-3 md:mt-4 text-zinc-600 text-xs sm:text-sm leading-relaxed font-light">
                      {currentService.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 border-t border-zinc-100">
                <button
                  onClick={() => onDiscoverMore(currentService.title)}
                  className="px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-sans font-semibold text-xs tracking-widest uppercase rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer active:scale-[0.98]"
                >
                  <span>Discover More</span>
                  <Eye size={14} className="group-hover:scale-110 transition-transform" />
                </button>
                <div className="flex items-center justify-center gap-2">
                  <button onClick={handlePrev} className="p-3 bg-[#F9F9F6] hover:bg-zinc-100 border border-zinc-200 text-zinc-950 rounded-full transition-colors duration-200 cursor-pointer active:scale-[0.95]" aria-label="Previous service">
                    <ArrowLeft size={14} />
                  </button>
                  <button onClick={handleNext} className="p-3 bg-[#F9F9F6] hover:bg-zinc-100 border border-zinc-200 text-zinc-950 rounded-full transition-colors duration-200 cursor-pointer active:scale-[0.95]" aria-label="Next service">
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 h-48 sm:h-64 md:h-96 rounded-xl md:rounded-2xl overflow-hidden shadow-sm relative border border-zinc-200">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                  src={currentService.image}
                  alt={currentService.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/15 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 flex gap-1.5 bg-zinc-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                {SERVICES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === i ? "bg-white w-3" : "bg-zinc-500 hover:bg-zinc-400"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center text-center">
            <span className="services-side-text text-xs font-mono tracking-[0.25em] text-zinc-400 uppercase origin-center rotate-90 whitespace-nowrap">
              [ Keep Scrolling ]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
