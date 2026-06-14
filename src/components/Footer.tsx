import { useEffect, useRef } from "react";
import { ArrowUp, Instagram, Facebook, Linkedin, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InteractiveCTA from "./InteractiveCTA";
import LogoMarquee from "./LogoMarquee";

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onOpenConsultation: () => void;
}

export default function Footer({ onOpenConsultation }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const bigTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-col", {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 85%" },
      });

      gsap.from(".footer-social", {
        scale: 0,
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: footerRef.current, start: "top 80%" },
      });

      gsap.from(".footer-link", {
        y: 20,
        opacity: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 70%" },
      });

      if (bigTextRef.current) {
        gsap.fromTo(bigTextRef.current,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 80%",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <>
      <InteractiveCTA onOpenConsultation={onOpenConsultation} />
      <LogoMarquee />

      <footer ref={footerRef} className="relative bg-zinc-950 text-zinc-100 px-6 md:px-8 pt-10 md:pt-16 pb-24 md:pb-12 font-sans overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 pointer-events-none select-none z-0 overflow-hidden h-48 md:h-64 flex items-end justify-center">
          <span ref={bigTextRef} className="text-[14vw] font-serif font-bold text-zinc-100/[0.02] tracking-[0.05em] uppercase leading-none select-none">
            DUBAI FACE
          </span>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-10 pb-8 md:pb-12 border-b border-zinc-800">
            <div className="footer-col md:col-span-4 space-y-5">
              <div ref={logoRef} className="flex flex-col uppercase select-none">
                <span className="text-[10px] leading-tight font-sans tracking-[0.2em] text-zinc-400">The</span>
                <span className="text-2xl font-serif font-bold tracking-wider text-zinc-100">DUBAI</span>
                <span className="text-xs font-mono font-medium tracking-[0.380em] text-zinc-400 leading-tight">FACE</span>
              </div>
              <p className="text-zinc-400 text-[13px] md:text-sm font-light max-w-sm leading-relaxed">
                Sculpting high-end, award-winning residential villas and master planned environments across international shores since 2005.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="footer-social w-10 h-10 rounded-full border border-zinc-800 hover:border-[#987B5B] text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110" aria-label="Follow us on Instagram">
                  <Instagram size={14} />
                </a>
                <a href="#" className="footer-social w-10 h-10 rounded-full border border-zinc-800 hover:border-[#987B5B] text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110" aria-label="Follow us on Facebook">
                  <Facebook size={14} />
                </a>
                <a href="#" className="footer-social w-10 h-10 rounded-full border border-zinc-800 hover:border-[#987B5B] text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110" aria-label="Follow us on LinkedIn">
                  <Linkedin size={14} />
                </a>
              </div>
            </div>

            <div className="footer-col md:col-span-5 space-y-5">
              <h4 className="text-[11px] uppercase tracking-widest font-mono text-zinc-500 font-bold border-b border-zinc-900 pb-2">
                CONTACT DETAILS
              </h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Offices</span>
                  <p className="text-zinc-300 text-[12px] md:text-xs leading-relaxed font-light">
                    Yaffa, Palestine<br />Dubai Marina, UAE<br />Costa del Sol, ESP
                  </p>
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block">Inquiries</span>
                  <p className="text-zinc-300 text-[12px] md:text-xs font-light">
                    contact@thedubaiface.com<br />+972-56-618-3881
                  </p>
                </div>
              </div>
            </div>

            <div className="footer-col md:col-span-3 space-y-4">
              <h4 className="text-[11px] uppercase tracking-widest font-mono text-zinc-500 font-bold border-b border-zinc-900 pb-2">
                ACQUISITIONS
              </h4>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Seeking to construct or buy a premium modern estate? Inquire instantly.
              </p>
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 bg-white hover:bg-[#987B5B] hover:text-white text-zinc-950 font-sans font-bold text-xs tracking-widest uppercase rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95 hover:scale-105"
              >
                <Sparkles size={13} className="animate-pulse" />
                <span>Book Call</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 pt-8 relative z-10 text-zinc-500 text-xs font-light">
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
              {["home", "about", "services", "projects"].map((id) => (
                <button
                  key={id}
                  onClick={() => handleScrollToSection(id)}
                  className="footer-link hover:text-white transition-colors cursor-pointer capitalize"
                >
                  {id === "home" ? "Home" : id === "about" ? "About Us" : id === "services" ? "Our Services" : "Projects"}
                </button>
              ))}
            </div>
            <div className="flex gap-6">
              <a href="#" className="footer-link hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="footer-link hover:text-white transition-colors">Privacy Policy</a>
            </div>
            <div className="flex items-center gap-4">
              <span>&copy; {new Date().getFullYear()} The Dubai Face. All rights reserved.</span>
              <button
                onClick={handleScrollToTop}
                className="p-3 rounded-full border border-zinc-800 hover:border-[#987B5B] text-zinc-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer hover:scale-110 hover:-translate-y-1"
                aria-label="Scroll to top of the webpage"
              >
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
