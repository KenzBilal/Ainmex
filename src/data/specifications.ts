export const specifications: Record<string, string[]> = {
  "electrical-solutions": [
    "Rated current, number of poles and breaking capacity",
    "System voltage, current rating and installation type",
    "Panel dimensions, enclosure rating and layout drawing",
  ],
  "mechanical-components": [
    "Valve type, nominal size, connection and pressure class",
    "Flow rate, head, fluid and motor details",
    "Reduction ratio, mounting arrangement and shaft dimensions",
    "Travel, supply type, torque or thrust and control signal",
  ],
  "automation-control": [
    "CPU model, firmware and required I/O modules",
    "Motor power, supply voltage and load type",
    "Screen size, panel cutout and communications protocol",
    "Platform, version, licence type and tag count",
  ],
  construction: [
    "Machine make, serial number and spare part reference",
    "Application, size, power source and accessories",
  ],
  "oil-gas": [
    "Product reference, viscosity grade and pack size",
    "Product reference, consistency grade and quantity",
    "Element code, filtration rating and housing model",
  ],
  "fire-safety": [
    "Detector type, panel model and required approvals",
    "Agent type, capacity and required approvals",
    "Equipment type, size range and protection standard",
  ],
};
export const categoryBrandMap: Record<string, string[]> = {
  "electrical-solutions": [
    "Schneider Electric",
    "ABB",
    "General Electric",
    "Hensel",
    "Fumagalli",
    "Fluke",
  ],
  "mechanical-components": [
    "ABB",
    "Festo",
    "Parker Hannifin",
    "Endress+Hauser",
    "Bently Nevada",
  ],
  "automation-control": [
    "Siemens",
    "Allen-Bradley",
    "Schneider Electric",
    "Omron",
    "Danfoss",
    "ifm electronic",
  ],
  construction: [
    "Hensel",
    "Fumagalli",
    "Fluke",
    "General Electric",
    "Parker Hannifin",
  ],
  "oil-gas": [
    "Pepperl+Fuchs",
    "Endress+Hauser",
    "Bently Nevada",
    "ABB",
    "ifm electronic",
  ],
  "fire-safety": ["Pilz", "SICK", "Omron", "Pepperl+Fuchs", "Autonics"],
};
