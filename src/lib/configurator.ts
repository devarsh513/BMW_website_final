import type { BMWModel } from "@/data/models";

export interface ExteriorColorOption {
  name: string;
  hex: string;
  priceUsd: number;
}

export interface RimOption {
  name: string;
  size: string;
  priceUsd: number;
}

export interface InteriorOption {
  name: string;
  trim: string;
  priceUsd: number;
}

export interface AddOnOption {
  name: string;
  priceUsd: number;
}

export interface ConfiguratorOptions {
  exteriorColors: ExteriorColorOption[];
  wheelRims: RimOption[];
  interiorColors: InteriorOption[];
  addOns: AddOnOption[];
}

export const getConfiguratorOptions = (model: BMWModel): ConfiguratorOptions => {
  const isPerformance = model.id.startsWith("m");
  const isElectric = model.electric;

  const exteriorColors: ExteriorColorOption[] = isElectric
    ? [
        { name: "Mineral White", hex: "#f5f6f7", priceUsd: 0 },
        { name: "Phytonic Blue", hex: "#255f9e", priceUsd: 600 },
        { name: "Storm Bay", hex: "#6d7482", priceUsd: 750 },
        { name: "Frozen Pure Grey", hex: "#a6adb7", priceUsd: 1400 },
      ]
    : [
        { name: "Alpine White", hex: "#f6f6f6", priceUsd: 0 },
        { name: "Black Sapphire", hex: "#1f2326", priceUsd: 500 },
        { name: "Brooklyn Grey", hex: "#7a8088", priceUsd: 700 },
        { name: "Tanzanite Blue", hex: "#1a2d52", priceUsd: 1300 },
      ];

  const wheelRims: RimOption[] = isPerformance
    ? [
        { name: "M Forged Double-Spoke", size: "19 in", priceUsd: 0 },
        { name: "M Star-Spoke Bicolor", size: "20 in", priceUsd: 1200 },
        { name: "M Carbon Performance", size: "20 in", priceUsd: 2600 },
      ]
    : [
        { name: "Aerodynamic Alloy", size: "18 in", priceUsd: 0 },
        { name: "Y-Spoke Light Alloy", size: "19 in", priceUsd: 900 },
        { name: "M Sport Double-Spoke", size: "20 in", priceUsd: 1800 },
      ];

  const interiorColors: InteriorOption[] = [
    { name: "Black", trim: "Sensatec", priceUsd: 0 },
    { name: "Canberra Beige", trim: "Vernasca Leather", priceUsd: 1000 },
    { name: "Cognac", trim: "Vernasca Leather", priceUsd: 1250 },
    {
      name: isElectric ? "Mocha Atelier" : "Tartufo",
      trim: isElectric ? "BMW Individual Wool Blend" : "Merino Leather",
      priceUsd: 1800,
    },
  ];

  const addOns: AddOnOption[] = [
    { name: "Driving Assistant Professional", priceUsd: 1700 },
    { name: "Parking Assistant Plus", priceUsd: 900 },
    { name: "Premium Package", priceUsd: 2200 },
    { name: "Harman Kardon Surround Sound", priceUsd: 875 },
  ];

  return { exteriorColors, wheelRims, interiorColors, addOns };
};

