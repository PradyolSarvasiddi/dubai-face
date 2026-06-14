import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonials-label", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });

      gsap.from(".testimonials-heading", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });

      gsap.from(".testimonials-nav-btn", {
        opacity: 0,
        scale: 0.5,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: headingRef.current, start: "top 75%" },
      });

      gsap.from(cardsRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: cardsRef.current, start: "top 82%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNext = () => setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const handlePrev = () => setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const visibleTestimonials = [
    TESTIMONIALS[startIndex],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
  ];

  return (
    <section ref={sectionRef} id="testimonials" className="py-12 md:py-28 bg-[#F9F9F6] px-6 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-7 lg:gap-8 items-start lg:items-center">
          <div ref={headingRef} className="lg:col-span-4 flex flex-col gap-6 md:gap-8">
            <div>
              <span className="testimonials-label text-[11px] uppercase font-mono tracking-widest text-zinc-500 font-bold block mb-3">
                (02) Testimonials
              </span>
              <h2 className="testimonials-heading text-[28px] sm:text-4xl font-serif text-zinc-900 font-bold tracking-tight max-w-sm leading-tight">
                Voices of Trust, Stories of Success.
              </h2>
              <div className="w-12 h-[1px] bg-zinc-200 mt-5" />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="testimonials-nav-btn w-11 h-11 md:w-12 md:h-12 rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-white flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-110 active:scale-90"
                aria-label="Previous testimonials"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                className="testimonials-nav-btn w-11 h-11 md:w-12 md:h-12 rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-white flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-110 active:scale-90"
                aria-label="Next testimonials"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div ref={cardsRef} className="lg:col-span-8 w-full">
            <div className="flex flex-col sm:grid sm:grid-cols-2 gap-4 md:gap-6 relative overflow-hidden">
              <AnimatePresence mode="popLayout">
                {visibleTestimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id + "-" + startIndex + "-" + index}
                    initial={{ opacity: 0, x: 60, rotateY: 10 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    exit={{ opacity: 0, x: -60, rotateY: -10 }}
                    transition={{ type: "spring", stiffness: 80, damping: 18, delay: index * 0.08 }}
                    className="p-5 md:p-8 rounded-2xl bg-white border border-zinc-200 flex flex-col justify-between min-h-[240px] md:min-h-[320px] relative group hover:border-zinc-400 hover:-translate-y-2 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:shadow-xl"
                  >
                    <Quote size={48} className="absolute -top-1 -left-1 text-zinc-100 opacity-60 group-hover:scale-110 group-hover:text-[#987B5B]/20 transition-all duration-500" />
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#7C6348] font-semibold bg-[#F9F9F6] border border-zinc-200 px-3 py-1 rounded-full uppercase inline-block mb-5">
                        {testimonial.index}/ Testimonials
                      </span>
                      <p className="text-zinc-600 text-[13px] md:text-sm italic font-sans leading-relaxed relative z-10 font-light">
                        "{testimonial.quote}"
                      </p>
                    </div>
                    <div className="flex items-center gap-3 mt-5 pt-4 border-t border-zinc-100 z-10">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-zinc-200 shadow-sm flex-shrink-0">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.author}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-zinc-900 font-sans font-semibold text-sm tracking-tight">
                          {testimonial.author}
                        </h4>
                        <span className="text-zinc-500 font-sans text-xs font-light">
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
