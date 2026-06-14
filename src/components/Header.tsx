import { useState, useEffect } from "react";
import { FloatingDock } from "./ui/floating-dock";
import {
  IconHome,
  IconInfoCircle,
  IconApps,
  IconBuildingSkyscraper,
  IconTrophy,
  IconMessageCircle,
  IconCalendarEvent,
} from "@tabler/icons-react";

interface HeaderProps {
  onOpenConsultation: () => void;
  activeSection: string;
}

export default function Header({ onOpenConsultation, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const links = [
    {
      title: "Home",
      icon: <IconHome className="h-full w-full text-zinc-600" />,
      href: "#",
      onClick: () => handleScrollTo("home"),
    },
    {
      title: "About Us",
      icon: <IconInfoCircle className="h-full w-full text-zinc-600" />,
      href: "#",
      onClick: () => handleScrollTo("about"),
    },
    {
      title: "Services",
      icon: <IconApps className="h-full w-full text-zinc-600" />,
      href: "#",
      onClick: () => handleScrollTo("services"),
    },
    {
      title: "Projects",
      icon: <IconBuildingSkyscraper className="h-full w-full text-zinc-600" />,
      href: "#",
      onClick: () => handleScrollTo("projects"),
    },
    {
      title: "Why Choose Us",
      icon: <IconTrophy className="h-full w-full text-zinc-600" />,
      href: "#",
      onClick: () => handleScrollTo("why-choose"),
    },
    {
      title: "Testimonials",
      icon: <IconMessageCircle className="h-full w-full text-zinc-600" />,
      href: "#",
      onClick: () => handleScrollTo("testimonials"),
    },
    {
      title: "Book a Consultation",
      icon: <IconCalendarEvent className="h-full w-full text-[#7C6348]" />,
      href: "#",
      onClick: onOpenConsultation,
    },
  ];

  return (
    <>
      <FloatingDock items={links} />
    </>
  );
}
