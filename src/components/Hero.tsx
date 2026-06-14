import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const italicRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.2 });

      tl.from(badgeRef.current, {
        opacity: 0,
        y: -20,
        scale: 0.95,
        duration: 0.6,
        ease: "power3.out",
      });

      tl.from(".hero-word", {
        y: 100,
        opacity: 0,
        rotationX: -40,
        transformOrigin: "top center",
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.3");

      tl.from(italicRef.current, {
        x: -50,
        opacity: 0,
        skewX: 5,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.4");

      tl.from(subRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      }, "-=0.4");

      tl.from(ctaRef.current, {
        y: 20,
        opacity: 0,
        scale: 0.95,
        duration: 0.6,
        ease: "power3.out",
      }, "-=0.3");

      gsap.to(videoRef.current, {
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(overlayRef.current, {
        opacity: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleScrollToNextSection = () => {
    const nextSection = document.getElementById("about");
    if (nextSection) {
      const headerOffset = 90;
      const elementPosition = nextSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 pt-24 pb-0 md:pb-8"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div ref={overlayRef} className="absolute inset-0 bg-black/30 z-10" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto text-center flex flex-col items-center">
        <div ref={badgeRef} className="mb-6">
          <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 text-white font-sans text-[10px] uppercase font-bold tracking-[0.3em] backdrop-blur-sm shadow-sm inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#987B5B] animate-pulse" />
            Villas & Spatial Masterpieces
          </span>
        </div>

        <div ref={headingRef} className="w-full text-left overflow-hidden">
          <h1 className="font-serif text-[36px] sm:text-[55px] md:text-[72px] lg:text-[88px] text-white font-light tracking-[-0.04em] leading-[0.9] uppercase flex flex-col selection:bg-[#987B5B] selection:text-white" style={{ perspective: "1000px" }}>
            {"LIVE THE ART".split(" ").map((word, i) => (
              <span key={i} className="hero-word block overflow-hidden">
                <span className="block">{word}</span>
              </span>
            ))}
          </h1>
          <h1
            ref={italicRef}
            className="self-end md:mr-12 mt-2 italic font-thin text-[#987B5B] text-[28px] sm:text-[42px] md:text-[56px] lg:text-[68px]"
          >
            of luxury.
          </h1>
        </div>

        <p
          ref={subRef}
          className="mt-8 text-sm md:text-base lg:text-lg text-white/70 font-sans font-light max-w-xl leading-relaxed text-center"
        >
          Handpicked, architecturally striking villas in the most desirable coastal and desert layouts. Discover spaces sculpted with artistic design precision in every block.
        </p>

        <div
          ref={ctaRef}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-0 bg-white/10 backdrop-blur-md shadow-md p-2 rounded-xl sm:rounded-full border border-white/20"
        >
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#987B5B] text-stone-900 hover:text-white font-sans font-semibold text-xs tracking-widest uppercase rounded-lg sm:rounded-full transition-all flex items-center justify-center gap-2 group cursor-pointer active:scale-[0.98]"
          >
            Contact Us
          </button>
          <button
            onClick={onOpenConsultation}
            className="w-12 h-12 rounded-full bg-white/10 border border-white/30 text-white flex items-center justify-center hover:bg-[#987B5B] hover:text-white hover:border-[#987B5B] transition-all group hidden sm:flex cursor-pointer active:scale-[0.95]"
          >
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <button
          onClick={handleScrollToNextSection}
          className="absolute bottom-4 md:bottom-8 z-20 p-2 rounded-full text-white hover:text-[#987B5B] hover:bg-white/10 border border-white/20 backdrop-blur-sm cursor-pointer animate-bounce"
          aria-label="Scroll down to About section"
        >
          <ChevronDown size={20} />
        </button>
      </div>
    </section>
  );
}
