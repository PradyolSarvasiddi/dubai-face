import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import ConsultationModal from "./components/ConsultationModal";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";
import Preloader from "./components/Preloader";
import FilmGrain from "./components/FilmGrain";
import Marquee from "./components/Marquee";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<string>("General Inquiry");
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "services", "why-choose", "projects", "testimonials"];
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handlePropertyInquiry = (propertyName: string) => {
    setSelectedProperty(propertyName);
    setIsConsultationOpen(true);
  };

  const handleGeneralInquiry = () => {
    setSelectedProperty("General Inquiry");
    setIsConsultationOpen(true);
  };

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      <ScrollProgress />
      <FilmGrain />

      <SmoothScroll>
        <div className="min-h-screen bg-[#F9F9F6] text-zinc-950 flex flex-col font-sans select-none antialiased selection:bg-zinc-950/15">
          <div className="w-full flex flex-col">
            <Header onOpenConsultation={handleGeneralInquiry} activeSection={activeSection} />

            <main className="flex-grow">
              <Hero onOpenConsultation={handleGeneralInquiry} />
              <Marquee text="Luxury Villas  •  Bespoke Design  •  Global Clientele  •  Turnkey Delivery  •  Award Winning Architecture" speed={35} />
              <About onLearnMore={handleGeneralInquiry} />
              <Services onDiscoverMore={handlePropertyInquiry} />
              <Marquee text="Waterfront Estates  •  Sand Cliffs  •  Symmetry & Light  •  Nature Integration  •  Modern Masterpieces" speed={40} direction="right" />
              <WhyChooseUs />
              <Projects onProjectInquiry={handlePropertyInquiry} />
              <Testimonials />
            </main>

            <Footer onOpenConsultation={handleGeneralInquiry} />
          </div>

          <ConsultationModal
            isOpen={isConsultationOpen}
            onClose={() => setIsConsultationOpen(false)}
            selectedProperty={selectedProperty}
          />
        </div>
      </SmoothScroll>
    </>
  );
}
