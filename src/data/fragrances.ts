import type { Fragrance } from "@/types";
import fragranceNoir from "@/assets/fragrance-noir.jpg";
import fragranceBlanc from "@/assets/fragrance-blanc.jpg";
import fragranceOud from "@/assets/fragrance-oud.jpg";

export const fragrances: Fragrance[] = [
  {
    id: "lalibela-noir",
    name: "Lalibela Noir",
    house: "Bét Itan",
    image: fragranceNoir,
    family: "Oriental",
    notes: {
      top: ["Ethiopian Long Pepper", "Korarima"],
      heart: ["Ethiopian Frankincense", "Oud"],
      base: ["Amber", "Aged Leather"],
    },
    sillage: 8,
    longevity: 10,
    description:
      "Hewn from stone and silence. The incense-steeped air of Lalibela's underground churches at midnight.",
    price: 285,
  },
  {
    id: "adey-abeba",
    name: "Adey Abeba",
    house: "Gannat Adey",
    image: fragranceBlanc,
    family: "Floral",
    notes: {
      top: ["Bergamot", "Ethiopian Rose"],
      heart: ["Jasmine Sambac", "Meskel Daisy"],
      base: ["White Musk", "Sandalwood"],
    },
    sillage: 6,
    longevity: 7,
    description:
      "Golden fields after the rains. The Meskel flower blooming across the highlands, a season of renewal.",
    price: 245,
  },
  {
    id: "timiz-oud",
    name: "Timiz & Oud",
    house: "Maison Aksum",
    image: fragranceOud,
    family: "Woody",
    notes: {
      top: ["Timiz", "Clove"],
      heart: ["Tobacco Absolute", "Iris"],
      base: ["Benzoin", "Ethiopian Vetiver"],
    },
    sillage: 9,
    longevity: 12,
    description: "The spice trader's final chapter. Ancient wisdom ground between stone and time.",
    price: 320,
  },
  {
    id: "itan-qeddus",
    name: "Itan Qeddus",
    house: "Bét Itan",
    image: fragranceNoir,
    family: "Smoky",
    notes: {
      top: ["Saffron", "Berbere Pepper"],
      heart: ["Ethiopian Myrrh", "Labdanum"],
      base: ["Boswellia Resin", "Castoreum"],
    },
    sillage: 10,
    longevity: 14,
    description: "Holy incense spiraling through the Timket procession. Sacred smoke at the break of dawn.",
    price: 365,
  },
  {
    id: "harar-morning",
    name: "Harar Morning",
    house: "Gannat Adey",
    image: fragranceBlanc,
    family: "Fresh",
    notes: {
      top: ["Ethiopian Coffee Blossom", "Citron"],
      heart: ["Neroli", "Koseret"],
      base: ["Cedar", "White Tea"],
    },
    sillage: 4,
    longevity: 5,
    description: "First light over the walled city. Coffee blossoms and morning prayers drifting through ancient alleys.",
    price: 195,
  },
  {
    id: "axum-amber",
    name: "Axum Amber",
    house: "Maison Aksum",
    image: fragranceOud,
    family: "Oriental",
    notes: {
      top: ["Tej Honey", "Cinnamon"],
      heart: ["Amber", "Vanilla"],
      base: ["Musk", "African Sandalwood"],
    },
    sillage: 7,
    longevity: 9,
    description:
      "Sunset over the stelae. The warmth of tej honey lingering long after the goblet is set down.",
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
