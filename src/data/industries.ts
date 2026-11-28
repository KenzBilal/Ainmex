export interface Industry {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
  details: string;
  relatedCategories: string[];
}

export const industries: Industry[] = [
  {
    id: "ind-01",
    slug: "oil-gas",
    name: "Oil & Gas",
    icon: "Flame",
    description: "Automation and control components for upstream, midstream, and downstream oil and gas operations.",
    details: "Oil and gas facilities demand the highest levels of reliability and safety. AINMEX supplies explosion-proof sensors, certified VFDs, motor protection relays, and intrinsically safe instrumentation for onshore and offshore environments where downtime is not an option.",
    relatedCategories: ["sensors", "relays", "vfd-drives", "plc-hmi-scada"],
  },
  {
    id: "ind-02",
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "Factory",
    description: "Comprehensive automation components for discrete and process manufacturing production lines.",
    details: "Modern manufacturing demands seamless coordination between machines, production lines, and control systems. AINMEX supplies PLCs, HMIs, VFDs, servo motors, and industrial sensors that keep production flowing at peak efficiency.",
    relatedCategories: ["plc-hmi-scada", "motors-servo", "vfd-drives", "sensors"],
  },
  {
    id: "ind-03",
    slug: "power-energy",
    name: "Power & Energy",
    icon: "Zap",
    description: "Switchgear, protection relays, and control systems for power generation and distribution facilities.",
    details: "Power generation and distribution require robust protection and switching equipment. AINMEX provides air circuit breakers, low voltage switchgear, protection relays, and control systems designed for high-availability electrical infrastructure.",
    relatedCategories: ["air-circuit-breakers", "lv-switchgear", "relays", "networking-communication"],
  },
  {
    id: "ind-04",
    slug: "water-wastewater",
    name: "Water & Wastewater",
    icon: "Droplets",
    description: "Process control and measurement equipment for water treatment and distribution systems.",
    details: "Water treatment facilities require precise flow control, chemical dosing, and remote monitoring. AINMEX supplies VFDs for pump control, instrumentation for flow and level measurement, and PLCs for SCADA integration in water infrastructure projects.",
    relatedCategories: ["vfd-drives", "sensors", "plc-hmi-scada", "relays"],
  },
  {
    id: "ind-05",
    slug: "food-beverage",
    name: "Food & Beverage",
    icon: "UtensilsCrossed",
    description: "Hygienic and stainless steel components for food processing, packaging, and beverage production.",
    details: "Food and beverage operations demand equipment that meets hygiene standards without sacrificing reliability. AINMEX sources food-grade sensors, washdown-rated motors, and compliant control components suitable for HACCP-certified environments.",
    relatedCategories: ["sensors", "motors-servo", "plc-hmi-scada", "vfd-drives"],
  },
  {
    id: "ind-06",
    slug: "construction",
    name: "Construction",
    icon: "HardHat",
    description: "Electrical distribution, wiring, and power components for large-scale construction projects.",
    details: "Construction projects require reliable temporary and permanent electrical systems. AINMEX provides industrial sockets, distribution boards, cables, wiring accessories, and circuit protection equipment for contractors and project developers.",
    relatedCategories: ["industrial-sockets", "cables-wires", "wiring-accessories", "lv-switchgear"],
  },
  {
    id: "ind-07",
    slug: "marine",
    name: "Marine",
    icon: "Anchor",
    description: "Corrosion-resistant and marine-certified electrical and automation equipment for offshore and vessel applications.",
    details: "Marine environments present unique challenges — saltwater corrosion, vibration, and stringent safety requirements. AINMEX supplies marine-grade components including sealed enclosures, marine-rated cables, and certified automation systems for vessels and offshore platforms.",
    relatedCategories: ["cables-wires", "relays", "sensors", "networking-communication"],
  },
  {
    id: "ind-08",
    slug: "building-automation",
    name: "Building Automation",
    icon: "Building2",
    description: "Smart building control systems, HVAC automation, and energy management equipment.",
    details: "Modern buildings require intelligent control of HVAC, lighting, access, and energy systems. AINMEX provides VFDs for HVAC fan and pump control, building automation controllers, sensors, and low voltage electrical components for commercial and mixed-use developments.",
    relatedCategories: ["vfd-drives", "sensors", "plc-hmi-scada", "wiring-accessories"],
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
