import { Wrench, Droplets, Flame, Search, Bath, Building2, Hammer, ArrowRight, ShieldCheck, Clock, MapPin } from "lucide-react";

export const services = [
  {
    id: "emergency",
    title: "24/7 Emergency Service",
    description: "Burst pipes, major leaks, and urgent repairs anytime, day or night.",
    icon: Clock,
    href: "/services/emergency"
  },
  {
    id: "drain",
    title: "Drain Cleaning",
    description: "Professional unclogging for sinks, toilets, showers, and main sewer lines.",
    icon: Droplets,
    href: "/services/drain-cleaning"
  },
  {
    id: "water-heater",
    title: "Water Heaters",
    description: "Installation, repair, and maintenance for tank and tankless water heaters.",
    icon: Flame,
    href: "/services/water-heaters"
  },
  {
    id: "leak-detection",
    title: "Leak Detection",
    description: "Advanced technology to find and fix hidden leaks in slabs and walls.",
    icon: Search,
    href: "/services/leak-detection"
  },
  {
    id: "bathroom",
    title: "Bathroom Plumbing",
    description: "Toilet repair, faucet installation, shower valves, and remodeling.",
    icon: Bath,
    href: "/services/bathroom"
  },
  {
    id: "commercial",
    title: "Commercial Plumbing",
    description: "Full-service plumbing solutions for businesses and office buildings.",
    icon: Building2,
    href: "/services/commercial"
  },
  {
    id: "repiping",
    title: "Whole Home Repiping",
    description: "Replace old, corroded pipes with modern PEX or copper solutions.",
    icon: Hammer,
    href: "/services/repiping"
  },
  {
    id: "sewer",
    title: "Sewer Line Repair",
    description: "Camera inspections, trenchless repair, and sewer line replacement.",
    icon: Wrench,
    href: "/services/sewer"
  }
];

export const areas = [
  "Downtown Dallas", "Uptown Dallas", "Highland Park", "University Park",
  "Oak Lawn", "Lake Highlands", "Plano", "Frisco", "McKinney",
  "Richardson", "Garland", "Irving", "Arlington", "Fort Worth",
  "Carrollton", "Addison", "Mesquite", "Grand Prairie"
];

export const testimonials = [
  {
    name: "Sarah Jenkins",
    location: "Highland Park",
    text: "Absolutely fantastic service. My water heater burst at 2 AM and they were here within an hour. The technician was polite, professional, and fixed it quickly.",
    rating: 5
  },
  {
    name: "Michael Torres",
    location: "Plano",
    text: "We used Dallas Plumbing Pros for a full bathroom remodel. Their attention to detail was impressive and they finished ahead of schedule.",
    rating: 5
  },
  {
    name: "David Chen",
    location: "Uptown",
    text: "Honest pricing and great work. They cleared a stubborn drain clog that two other plumbers couldn't fix. Highly recommended!",
    rating: 5
  }
];
