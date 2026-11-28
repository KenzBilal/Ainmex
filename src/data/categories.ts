export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  productCount: number;
  featured?: boolean;
}

export const categories: Category[] = [
  {
    id: "cat-01",
    slug: "vfd-drives",
    name: "VFD & Inverters",
    description: "Variable Frequency Drives for precise motor speed control and energy efficiency across industrial applications.",
    icon: "Gauge",
    productCount: 18,
    featured: true,
  },
  {
    id: "cat-02",
    slug: "plc-hmi-scada",
    name: "PLC, HMI & SCADA",
    description: "Programmable Logic Controllers, Human-Machine Interfaces, and industrial automation control systems.",
    icon: "Cpu",
    productCount: 22,
    featured: true,
  },
  {
    id: "cat-03",
    slug: "lv-switchgear",
    name: "Low Voltage Switchgear",
    description: "MCBs, MCCBs, contactors, and motor protection switches from leading global manufacturers.",
    icon: "Zap",
    productCount: 24,
    featured: true,
  },
  {
    id: "cat-04",
    slug: "air-circuit-breakers",
    name: "Air Circuit Breakers",
    description: "High-capacity ACBs for power distribution, panel protection, and industrial electrical systems.",
    icon: "ShieldCheck",
    productCount: 10,
    featured: true,
  },
  {
    id: "cat-05",
    slug: "sensors",
    name: "Sensors & Temperature Controllers",
    description: "Proximity sensors, photoelectric sensors, temperature transmitters, and process measurement instruments.",
    icon: "Radio",
    productCount: 20,
    featured: true,
  },
  {
    id: "cat-06",
    slug: "relays",
    name: "Relays & Protection",
    description: "Electromechanical and solid-state relays, overload relays, timing relays, and protective relay modules.",
    icon: "GitBranch",
    productCount: 14,
  },
  {
    id: "cat-07",
    slug: "motors-servo",
    name: "Motors & Servo Motors",
    description: "Three-phase induction motors, servo motors, stepper motors, and motor accessories for automation.",
    icon: "Settings2",
    productCount: 12,
    featured: true,
  },
  {
    id: "cat-08",
    slug: "cables-wires",
    name: "Cables & Wires",
    description: "Industrial control cables, power cables, instrumentation cables, and flexible wiring solutions.",
    icon: "Cable",
    productCount: 16,
  },
  {
    id: "cat-09",
    slug: "wiring-accessories",
    name: "Wiring Accessories",
    description: "Terminal blocks, cable trays, conduits, cable ties, and wiring management products.",
    icon: "Plug",
    productCount: 18,
  },
  {
    id: "cat-10",
    slug: "industrial-sockets",
    name: "Industrial Sockets",
    description: "IP-rated industrial plugs and sockets, CEE-form connectors, and power distribution units.",
    icon: "PlugZap",
    productCount: 10,
  },
  {
    id: "cat-11",
    slug: "networking-communication",
    name: "Networking & Communication",
    description: "Industrial Ethernet switches, Profibus/Profinet modules, fieldbus communication, and IO-Link devices.",
    icon: "Network",
    productCount: 12,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export const featuredCategories = categories.filter((c) => c.featured);
