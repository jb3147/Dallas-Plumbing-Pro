import { Wrench, Droplets, Flame, Search, Bath, Building2, Hammer, ArrowRight, ShieldCheck, Clock, MapPin, CheckCircle2 } from "lucide-react";

export const services = [
  {
    id: "emergency",
    title: "24/7 Emergency Service",
    description: "Burst pipes, major leaks, and urgent repairs anytime, day or night.",
    fullDescription: "Plumbing emergencies don't wait for business hours, and neither do we. Our 24/7 emergency response team is ready to tackle burst pipes, severe clogs, gas leaks, and overflowing toilets. We arrive fully stocked to fix the problem on the spot, minimizing water damage to your property.",
    features: [
      "Response time under 60 minutes",
      "Available nights, weekends, and holidays",
      "Fully stocked trucks for immediate repairs",
      "Upfront pricing before work begins",
      "Water damage mitigation advice"
    ],
    icon: Clock,
    image: "/assets/hero-plumber.jpg",
    href: "/services/emergency"
  },
  {
    id: "drain-cleaning",
    title: "Drain Cleaning",
    description: "Professional unclogging for sinks, toilets, showers, and main sewer lines.",
    fullDescription: "Stubborn clogs require professional solutions. We use advanced hydro-jetting and heavy-duty snakes to clear even the toughest blockages. From slow-draining sinks to backed-up sewer lines, we restore proper flow and prevent future issues with our thorough cleaning services.",
    features: [
      "Hydro-jetting technology",
      "Video camera inspection",
      "Rooter service",
      "Safe for all pipe types",
      "Preventative maintenance plans"
    ],
    icon: Droplets,
    image: "/assets/service-drain.jpg",
    href: "/services/drain-cleaning"
  },
  {
    id: "water-heaters",
    title: "Water Heaters",
    description: "Installation, repair, and maintenance for tank and tankless water heaters.",
    fullDescription: "Cold showers? Leaking tank? We specialize in water heater repair and replacement. Whether you have a traditional tank or a modern tankless system, our experts ensure you have reliable hot water. We work with all major brands like Rheem, Bradford White, and Rinnai.",
    features: [
      "Tankless water heater installation",
      "Same-day replacement",
      "Energy-efficiency upgrades",
      "Annual flushing & maintenance",
      "Gas and electric models"
    ],
    icon: Flame,
    image: "/assets/service-waterheater.jpg",
    href: "/services/water-heaters"
  },
  {
    id: "leak-detection",
    title: "Leak Detection",
    description: "Advanced technology to find and fix hidden leaks in slabs and walls.",
    fullDescription: "Hidden leaks can cause massive structural damage if left untreated. Our team uses state-of-the-art acoustic listening devices and thermal imaging to pinpoint leaks behind walls or under concrete slabs without unnecessary destruction to your home.",
    features: [
      "Non-invasive detection methods",
      "Slab leak repair",
      "Thermal imaging technology",
      "High water bill investigation",
      "Pinpoint accuracy"
    ],
    icon: Search,
    image: "/assets/service-leak.jpg",
    href: "/services/leak-detection"
  },
  {
    id: "bathroom",
    title: "Bathroom Plumbing",
    description: "Toilet repair, faucet installation, shower valves, and remodeling.",
    fullDescription: "Create the bathroom of your dreams or simply fix that annoying drip. We handle everything from running toilets and leaky faucets to full shower installations and vanity upgrades. Quality fixtures and expert installation guarantee long-lasting results.",
    features: [
      "Toilet repair & installation",
      "Faucet & showerhead upgrades",
      "Clogged toilet clearing",
      "Shower valve repair",
      "Accessibility modifications"
    ],
    icon: Bath,
    image: "/assets/hero-bathroom.jpg",
    href: "/services/bathroom"
  },
  {
    id: "commercial",
    title: "Commercial Plumbing",
    description: "Full-service plumbing solutions for businesses and office buildings.",
    fullDescription: "Business plumbing issues can halt operations. We provide reliable commercial plumbing services for restaurants, office buildings, retail stores, and multi-family housing. We understand code requirements and work efficiently to minimize downtime for your business.",
    features: [
      "Backflow prevention & testing",
      "Grease trap installation",
      "Commercial water heaters",
      "Urinal & toilet repair",
      "Preventative maintenance contracts"
    ],
    icon: Building2,
    image: "/assets/service-commercial.jpg",
    href: "/services/commercial"
  },
  {
    id: "repiping",
    title: "Whole Home Repiping",
    description: "Replace old, corroded pipes with modern PEX or copper solutions.",
    fullDescription: "If your home has old galvanized pipes, you might be dealing with low water pressure or rusty water. Our whole-home repiping services replace outdated plumbing with durable PEX or Copper piping, improving water quality and flow while eliminating leak risks.",
    features: [
      "PEX and Copper options",
      "Minimal drywall disruption",
      "Turnkey drywall repair available",
      "Improved water pressure",
      "Lifetime warranty on piping"
    ],
    icon: Hammer,
    image: "/assets/service-repiping.jpg",
    href: "/services/repiping"
  },
  {
    id: "sewer",
    title: "Sewer Line Repair",
    description: "Camera inspections, trenchless repair, and sewer line replacement.",
    fullDescription: "Sewer line issues are serious. We offer trenchless sewer repair technology to fix broken or collapsed lines without digging up your entire yard. Our camera inspections verify the problem and the solution, giving you peace of mind.",
    features: [
      "Trenchless pipe bursting",
      "Video camera inspections",
      "Sewer line cleaning",
      "Root intrusion removal",
      "Main line replacement"
    ],
    icon: Wrench,
    image: "/assets/service-sewer.jpg",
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
