export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  items: string[];
}

export const categories: Category[] = [
  {
    slug: "electrical-solutions",
    name: "Electrical Solutions",
    description:
      "Reliable electrical equipment for distribution, protection, and infrastructure projects.",
    icon: "Zap",
    items: ["Circuit breakers", "Switchgear", "Panels"],
  },
  {
    slug: "mechanical-components",
    name: "Mechanical Components",
    description:
      "Core mechanical equipment for fluid handling and motion control across industrial operations.",
    icon: "Cog",
    items: ["Valves", "Pumps", "Gearboxes", "Actuators"],
  },
  {
    slug: "automation-control",
    name: "Automation & Control",
    description:
      "Control and monitoring systems that help teams automate processes and manage equipment.",
    icon: "Cpu",
    items: ["PLCs", "VFDs", "HMIs", "SCADA systems"],
  },
  {
    slug: "construction",
    name: "Construction",
    description:
      "Practical equipment and tools for construction sites and demanding project environments.",
    icon: "HardHat",
    items: ["Heavy equipment parts", "Tools"],
  },
  {
    slug: "oil-gas",
    name: "Oil & Gas",
    description:
      "Essential maintenance and process supplies for oil and gas operations.",
    icon: "Droplets",
    items: ["Lubricants", "Greases", "Filters"],
  },
  {
    slug: "fire-safety",
    name: "Fire & Safety",
    description:
      "Safety equipment that supports detection, response, and personal protection.",
    icon: "ShieldCheck",
    items: ["Detectors", "Extinguishers", "PPE"],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
