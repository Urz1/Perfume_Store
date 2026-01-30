import type { Fragrance } from "@/types";
import fragranceNoir from "@/assets/fragrance-noir.jpg";
import fragranceBlanc from "@/assets/fragrance-blanc.jpg";
import fragranceOud from "@/assets/fragrance-oud.jpg";

export const fragrances: Fragrance[] = [
  {
    id: "noir-absolu",
    name: "Noir Absolu",
    house: "House of Shadows",
    image: fragranceNoir,
    family: "Oriental",
    notes: {
      top: ["Black Pepper", "Cardamom"],
      heart: ["Rose Absolute", "Oud"],
      base: ["Amber", "Leather"],
    },
    sillage: 8,
    longevity: 10,
    description:
      "A declaration worn in the dark hours. This is the scent of secrets kept.",
    price: 285,
  },
  {
    id: "jasmine-soleil",
    name: "Jasmine Soleil",
    house: "Jardin Perdu",
    image: fragranceBlanc,
    family: "Floral",
    notes: {
      top: ["Bergamot", "Neroli"],
      heart: ["Jasmine Sambac", "Orange Blossom"],
      base: ["White Musk", "Sandalwood"],
    },
    sillage: 6,
    longevity: 7,
    description:
      "Morning light through linen curtains. The promise of a day worth living.",
    price: 245,
  },
  {
    id: "tobacco-ritual",
    name: "Tobacco Ritual",
    house: "Maison Fumée",
    image: fragranceOud,
    family: "Woody",
    notes: {
      top: ["Plum", "Clove"],
      heart: ["Tobacco Absolute", "Iris"],
      base: ["Benzoin", "Vetiver"],
    },
    sillage: 9,
    longevity: 12,
    description: "The closing chapter of an old book. Wisdom wears this coat.",
    price: 320,
  },
  {
    id: "velvet-smoke",
    name: "Velvet Smoke",
    house: "House of Shadows",
    image: fragranceNoir,
    family: "Smoky",
    notes: {
      top: ["Saffron", "Pink Pepper"],
      heart: ["Incense", "Labdanum"],
      base: ["Oud", "Castoreum"],
    },
    sillage: 10,
    longevity: 14,
    description: "Temples at dawn, smoke curling through sacred halls.",
    price: 365,
  },
  {
    id: "citrus-ceremony",
    name: "Citrus Ceremony",
    house: "Jardin Perdu",
    image: fragranceBlanc,
    family: "Fresh",
    notes: {
      top: ["Yuzu", "Grapefruit"],
      heart: ["Neroli", "Petitgrain"],
      base: ["Cedar", "White Tea"],
    },
    sillage: 4,
    longevity: 5,
    description: "First light on Mediterranean waters. Awakening incarnate.",
    price: 195,
  },
  {
    id: "amber-reverie",
    name: "Amber Reverie",
    house: "Maison Fumée",
    image: fragranceOud,
    family: "Oriental",
    notes: {
      top: ["Rum", "Cinnamon"],
      heart: ["Amber", "Vanilla"],
      base: ["Musk", "Sandalwood"],
    },
    sillage: 7,
    longevity: 9,
    description:
      "Sunset over ancient ruins. Warmth that lingers after the light fades.",
    price: 275,
  },
];

export const getFragranceById = (id: string): Fragrance | undefined => {
  return fragrances.find((f) => f.id === id);
};

export const getFragrancesByFamily = (family: string): Fragrance[] => {
  if (family === "All") return fragrances;
  return fragrances.filter((f) => f.family === family);
};

export const fragranceFamilies = [
  "All",
  "Oriental",
  "Floral",
  "Woody",
  "Smoky",
  "Fresh",
];
