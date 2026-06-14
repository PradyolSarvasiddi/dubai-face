import { Property, Service, WhyChooseUsItem, Testimonial, Metric } from "./types";

export const SERVICES: Service[] = [
  {
    index: "01 -- 03",
    title: "Luxury Villa Sales",
    description: "Handpicked, architecturally striking villas in the most desirable locations. Each property offers privacy, sophistication, and world-class amenities.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
  },
  {
    index: "02 -- 03",
    title: "Exterior Design",
    description: "Sculpting outdoor environments that seamlessly integrate with nature. Striking facades, custom water features, and expansive terrace concepts.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    index: "03 -- 03",
    title: "Interior Design",
    description: "Crafting bespoke interiors with refined neutral palettes, custom furnishings, and rich textures. Every detail configured for comfort and opulence.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "01",
    index: "01",
    title: "CURATED COLLECTION OF LUXURY VILLAS",
    description: "Handpicked, architecturally striking villas in the most desirable locations. Each property offers privacy, sophistication, and world-class amenities."
  },
  {
    id: "02",
    index: "02",
    title: "BESPOKE INTERIOR & EXTERIOR DESIGN",
    description: "Our design services are fully personalized, crafted to match your vision, lifestyle, and taste. Whether you seek timeless elegance or bold modernity."
  },
  {
    id: "03",
    index: "03",
    title: "END-TO-END PROJECT MANAGEMENT",
    description: "From initial concept to final turnkey delivery, we manage every detail. Our seamless process ensures a stress-free journey to your masterpiece."
  },
  {
    id: "04",
    index: "04",
    title: "GLOBAL CLIENTELE & TURNKEY SERVICE",
    description: "We work with discerning clients around the world, offering comprehensive solutions requiring minimal effort. Hassle-free luxury living, ready-to-move."
  },
  {
    id: "05",
    index: "05",
    title: "EXCEPTIONAL QUALITY & TIMELESS AESTHETIC",
    description: "We prioritize craftsmanship, premium materials, and design that transcends ephemeral trends. The result is a home that inspires for decades."
  }
];

export const PROJECTS: Property[] = [
  {
    id: "project-1",
    index: "01",
    name: "VILLA SERENE",
    location: "Bali, Indonesia",
    tagline: "Tropical luxury meets modern minimalism.",
    description: "A 5-bedroom beachfront villa with panoramic ocean views, infinity pool, and fully integrated smart home automation. Harmonious open-air lounges set in a lush volcanic stone setting.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "project-2",
    index: "02",
    name: "CASA ÉLAN",
    location: "Marbella, Spain",
    tagline: "A fusion of classic elegance and contemporary living.",
    description: "An architectural marvel featuring limestone walls, a sun-drenched central courtyard, and designer interiors finished with high-end European fixtures and bespoke natural stone accents.",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "project-3",
    index: "03",
    name: "THE OASIS",
    location: "Dubai, UAE",
    tagline: "Urban luxury wrapped in lush greenery.",
    description: "A sleek, glass-and-steel statement home combining desert-edge drama with custom active water gardens, private pool decks, and state-of-the-art climate-controlled biophilic spaces.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "project-4",
    index: "04",
    name: "MAISON AZURE",
    location: "Côte d'Azur, France",
    tagline: "Seaside sophistication with a modern twist.",
    description: "Perched multi-level modern estate facing the French Riviera. Features panoramic glass walls, private yacht docking access, custom wellness wing, and wine cellars carved in mountain rock.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1100&q=80"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    index: "01",
    quote: "An exceptional experience from start to finish! Their attention to detail and ability to bring ideas to life is truly unmatched. Highly recommended for anyone looking for top-tier master renderings and timeless design work.",
    author: "Michael Carter",
    role: "Real Estate Developer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "t2",
    index: "02",
    quote: "Working with them was a total game-changer for our international portfolio. The virtual tours and bespoke materials they curated were so immersive and engaging that our VIP clients made acquisitions immediately.",
    author: "Sophia Roberts",
    role: "Interior Designer & Partner",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const METRICS: Metric[] = [
  {
    value: "194",
    targetValue: 200,
    suffix: "%",
    label: "Project Completed",
    description: "Over 200 successful premium projects completed, representing our extensive experience."
  },
  {
    value: "14",
    targetValue: 15,
    suffix: "+",
    label: "Years of Expertise",
    description: "With 15 years in the architectural sector, we bring deep technical knowledge and artistry."
  },
  {
    value: "145",
    targetValue: 150,
    suffix: "+",
    label: "Happy Clients",
    description: "Proudly serving more than 150 high-net-worth clients worldwide with exquisite spaces."
  }
];
