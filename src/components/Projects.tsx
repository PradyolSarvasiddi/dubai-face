import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Sparkles, MapPin, Search } from "lucide-react";
import { PROJECTS } from "../data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ProjectsProps {
  onProjectInquiry: (projectName: string) => void;
}

export default function Projects({ onProjectInquiry }: ProjectsProps) {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-label", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });

      gsap.from(".projects-heading", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });

      gsap.from(".project-tab", {
        x: -60,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sidebarRef.current, start: "top 82%" },
      });

      gsap.from(showcaseRef.current, {
        x: 80,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: showcaseRef.current, start: "top 82%" },
      });

      gsap.from(".geo-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sidebarRef.current, start: "top 60%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentProject = PROJECTS[activeProjectIndex];

  return (
    <section ref={sectionRef} id="projects" className="py-5 md:py-16 bg-[#F9F9F6] px-4 sm:px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="text-center md:text-left mb-4 md:mb-10 pb-3 md:pb-6 border-b border-zinc-200">
          <span className="projects-label text-zinc-500 font-mono text-[10px] uppercase tracking-[0.3em] font-bold block mb-3">
            Architectural Anthology
          </span>
          <h2 className="projects-heading text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-tight font-serif text-zinc-900 font-bold tracking-tight uppercase max-w-4xl">
            DISCOVER THE ART OF LIVING THROUGH <br className="hidden lg:block" />
            <span className="text-zinc-950 italic font-mono normal-case">our finest projects.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-start">
          <div ref={sidebarRef} className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-xs uppercase font-mono tracking-widest text-zinc-500 mb-2 block">
              Active Portfolios
            </span>
            {PROJECTS.map((project, index) => {
              const isActive = index === activeProjectIndex;
              return (
                <button
                  key={project.id}
                  onClick={() => setActiveProjectIndex(index)}
                  className={`project-tab w-full p-4 md:p-5 text-left rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer active:scale-[0.98] ${
                    isActive
                      ? "bg-zinc-950 border-zinc-950 text-white font-semibold"
                      : "bg-white border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-mono font-bold ${isActive ? "text-zinc-300" : "text-zinc-400 group-hover:text-zinc-950"}`}>
                      [{project.index}]
                    </span>
                    <span className="text-sm tracking-widest font-mono font-medium">
                      {project.name}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div layoutId="activeDot" className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              );
            })}

            <div className="geo-card mt-6 p-5 rounded-2xl bg-white border border-zinc-200 hidden lg:block shadow-sm">
              <div className="flex gap-2 items-center text-xs text-zinc-400 font-mono mb-2">
                <Compass size={14} className="text-zinc-950" />
                <span>Geographical Coverage</span>
              </div>
              <p className="text-zinc-500 text-[11px] leading-relaxed">
                Our portfolio spans international shores from Dubai beachfronts, Balinese terraces, to Costa del Sol cliffs.
              </p>
            </div>
          </div>

          <div ref={showcaseRef} className="lg:col-span-8 bg-white rounded-2xl md:rounded-3xl border border-zinc-200 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.03)] relative min-h-[400px] md:min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProjectIndex}
                initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, filter: "blur(6px)" }}
                transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-0 h-full"
              >
                <div className="md:col-span-6 relative aspect-video md:aspect-auto h-56 md:h-[500px] overflow-hidden group border-b md:border-b-0 md:border-r border-zinc-200">
                  <img
                    src={currentProject.image}
                    alt={currentProject.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.08] transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-zinc-950/10 transition-all duration-500" />
                  <span className="absolute top-4 left-4 bg-white/80 border border-zinc-200 backdrop-blur-md text-zinc-800 font-mono text-[9px] tracking-widest uppercase px-3 py-1.5 rounded-full inline-flex items-center gap-1">
                    <Sparkles size={10} className="text-zinc-950" />
                    Ultra Lux Render
                  </span>
                </div>

                <div className="md:col-span-6 p-4 sm:p-6 md:p-10 flex flex-col justify-between h-full min-h-[250px] md:min-h-[500px]">
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-100 pb-3 mb-6">
                      <span className="text-xs uppercase font-mono tracking-widest text-[#7C6348] font-bold">
                        Project Index {currentProject.index}
                      </span>
                      <div className="flex items-center gap-1 text-zinc-500 text-xs font-serif font-semibold">
                        <MapPin size={12} />
                        <span>{currentProject.location}</span>
                      </div>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-serif text-zinc-900 font-bold tracking-tight">
                      {currentProject.name}
                    </h3>
                    <h5 className="text-zinc-500 text-xs uppercase font-mono tracking-widest mt-2">
                      {currentProject.tagline}
                    </h5>
                    <p className="mt-4 text-zinc-600 text-xs md:text-sm leading-relaxed font-light font-sans">
                      {currentProject.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center justify-between gap-4">
                    <button
                      onClick={() => onProjectInquiry(currentProject.name)}
                      className="px-5 py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-sans font-bold text-xs tracking-widest uppercase rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-[0.98]"
                    >
                      <span>Inquire Details</span>
                      <Search size={14} />
                    </button>
                    <div className="flex gap-2 items-center text-zinc-500 text-[10px] font-mono uppercase">
                      <span>Ref Code</span>
                      <span className="p-1 px-1.5 rounded bg-zinc-50 border border-zinc-200 text-zinc-600">
                        {currentProject.name.slice(0, 3)}-{currentProject.index}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
