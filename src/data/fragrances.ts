import type { Fragrance } from "@/types";
import fragranceNoir from "@/assets/fragrance-noir.jpg";
import fragranceBlanc from "@/assets/fragrance-blanc.jpg";
import fragranceOud from "@/assets/fragrance-oud.jpg";

export const fragrances: Fragrance[] = [
  {
    id: "noir-absolu",
    name: "Noir Absolu",
    house: "Maison Noir",
    image: fragranceNoir,
    family: "Oriental",
    gender: "unisex",
    notes: {
      top: ["Black Pepper", "Cardamom"],
      heart: ["Rose Absolute", "Oud"],
      base: ["Amber", "Leather"],
    },
    sillage: 8,
    longevity: 10,
    description: "Bold and warm. Perfect for evenings and special occasions.",
    price: 285,
    sizes: [
      { ml: 10, price: 65, label: "Travel" },
      { ml: 50, price: 285, label: "Full Size" },
      { ml: 100, price: 420, label: "Large" },
    ],
    rating: 4.8,
    reviewCount: 124,
    isBestseller: true,
  },
  {
    id: "jasmine-soleil",
    name: "Jasmine Soleil",
    house: "Jardin d'Or",
    image: fragranceBlanc,
    family: "Floral",
    gender: "women",
    notes: {
      top: ["Bergamot", "Neroli"],
      heart: ["Jasmine Sambac", "Orange Blossom"],
      base: ["White Musk", "Sandalwood"],
    },
    sillage: 6,
    longevity: 7,
    description: "Light, fresh, and perfect for everyday wear.",
    price: 245,
    sizes: [
      { ml: 10, price: 55, label: "Travel" },
      { ml: 50, price: 245, label: "Full Size" },
      { ml: 100, price: 380, label: "Large" },
    ],
    rating: 4.7,
    reviewCount: 98,
    isBestseller: true,
  },
  {
    id: "tobacco-leather",
    name: "Tobacco & Leather",
    house: "Atelier Bois",
    image: fragranceOud,
    family: "Woody",
    gender: "men",
    notes: {
      top: ["Plum", "Clove"],
      heart: ["Tobacco Absolute", "Iris"],
      base: ["Benzoin", "Vetiver"],
    },
    sillage: 9,
    longevity: 12,
    description: "Rich and sophisticated. A classic that never goes out of style.",
    price: 320,
    sizes: [
      { ml: 10, price: 72, label: "Travel" },
      { ml: 50, price: 320, label: "Full Size" },
      { ml: 100, price: 480, label: "Large" },
    ],
    rating: 4.9,
    reviewCount: 156,
    isBestseller: true,
  },
  {
    id: "velvet-smoke",
    name: "Velvet Smoke",
    house: "Maison Noir",
    image: fragranceNoir,
    family: "Smoky",
    gender: "unisex",
    notes: {
      top: ["Saffron", "Pink Pepper"],
      heart: ["Incense", "Labdanum"],
      base: ["Oud", "Castoreum"],
    },
    sillage: 10,
    longevity: 14,
    description: "Mysterious and long-lasting. Makes a statement wherever you go.",
    price: 365,
    sizes: [
      { ml: 10, price: 85, label: "Travel" },
      { ml: 50, price: 365, label: "Full Size" },
      { ml: 100, price: 540, label: "Large" },
    ],
    rating: 4.6,
    reviewCount: 72,
  },
  {
    id: "citrus-garden",
    name: "Citrus Garden",
    house: "Jardin d'Or",
    image: fragranceBlanc,
    family: "Fresh",
    gender: "unisex",
    notes: {
      top: ["Yuzu", "Grapefruit"],
      heart: ["Neroli", "Petitgrain"],
      base: ["Cedar", "White Tea"],
    },
    sillage: 4,
    longevity: 5,
    description: "Clean and energizing. Great for warm days and casual wear.",
    price: 195,
    sizes: [
      { ml: 10, price: 45, label: "Travel" },
      { ml: 50, price: 195, label: "Full Size" },
      { ml: 100, price: 295, label: "Large" },
    ],
    rating: 4.5,
    reviewCount: 87,
  },
  {
    id: "amber-nights",
    name: "Amber Nights",
    house: "Atelier Bois",
    image: fragranceOud,
    family: "Oriental",
    gender: "unisex",
    notes: {
      top: ["Rum", "Cinnamon"],
      heart: ["Amber", "Vanilla"],
      base: ["Musk", "Sandalwood"],
    },
    sillage: 7,
    longevity: 9,
    description: "Warm and cozy. Like wrapping yourself in a soft blanket.",
    price: 275,
    sizes: [
      { ml: 10, price: 62, label: "Travel" },
      { ml: 50, price: 275, label: "Full Size" },
      { ml: 100, price: 410, label: "Large" },
    ],
    rating: 4.7,
    reviewCount: 103,
  },
  {
    id: "rose-oud-royal",
    name: "Rose Oud Royal",
    house: "Maison Noir",
    image: fragranceOud,
    family: "Oriental",
    gender: "unisex",
    notes: {
      top: ["Turkish Rose", "Saffron"],
      heart: ["Oud", "Raspberry"],
      base: ["Musk", "Patchouli"],
    },
    sillage: 9,
    longevity: 11,
    description: "Luxurious and captivating. A true showstopper for special moments.",
    price: 395,
    sizes: [
      { ml: 10, price: 90, label: "Travel" },
      { ml: 50, price: 395, label: "Full Size" },
      { ml: 100, price: 590, label: "Large" },
    ],
    rating: 4.9,
    reviewCount: 89,
    isNew: true,
  },
  {
    id: "white-linen",
    name: "White Linen Breeze",
    house: "Jardin d'Or",
    image: fragranceBlanc,
    family: "Fresh",
    gender: "women",
    notes: {
      top: ["Green Apple", "Aldehydes"],
      heart: ["Lily of the Valley", "White Rose"],
      base: ["Clean Musk", "Cedarwood"],
    },
    sillage: 5,
    longevity: 6,
    description: "Fresh, clean, and effortless. Like freshly laundered sheets in the sun.",
    price: 210,
    sizes: [
      { ml: 10, price: 48, label: "Travel" },
      { ml: 50, price: 210, label: "Full Size" },
      { ml: 100, price: 320, label: "Large" },
    ],
    rating: 4.6,
    reviewCount: 64,
    isNew: true,
  },
  {
    id: "midnight-vetiver",
    name: "Midnight Vetiver",
    house: "Atelier Bois",
    image: fragranceNoir,
    family: "Woody",
    gender: "men",
    notes: {
      top: ["Grapefruit", "Elemi"],
      heart: ["Vetiver", "Geranium"],
      base: ["Oakmoss", "Amber"],
    },
    sillage: 7,
    longevity: 10,
    description: "Grounded and confident. The perfect everyday signature for him.",
    price: 265,
    sizes: [
      { ml: 10, price: 60, label: "Travel" },
      { ml: 50, price: 265, label: "Full Size" },
      { ml: 100, price: 395, label: "Large" },
    ],
    rating: 4.8,
    reviewCount: 112,
    isBestseller: true,
  },
  {
    id: "peony-silk",
    name: "Peony & Silk",
    house: "Jardin d'Or",
    image: fragranceBlanc,
    family: "Floral",
    gender: "women",
    notes: {
      top: ["Pear", "Pink Pepper"],
      heart: ["Peony", "Rose de Mai"],
      base: ["Cashmere Musk", "Ambroxan"],
    },
    sillage: 6,
    longevity: 8,
    description: "Feminine and modern. Delicate but unforgettable.",
    price: 255,
    sizes: [
      { ml: 10, price: 58, label: "Travel" },
      { ml: 50, price: 255, label: "Full Size" },
      { ml: 100, price: 385, label: "Large" },
    ],
    rating: 4.7,
    reviewCount: 91,
    isNew: true,
  },
  {
    id: "sandalwood-cream",
    name: "Sandalwood Cream",
    house: "Atelier Bois",
    image: fragranceOud,
    family: "Woody",
    gender: "unisex",
    notes: {
      top: ["Cardamom", "Violet Leaf"],
      heart: ["Sandalwood", "Iris Butter"],
      base: ["Vanilla", "Musk"],
    },
    sillage: 6,
    longevity: 9,
    description: "Smooth and creamy. A skin-scent that people lean in to smell.",
    price: 295,
    sizes: [
      { ml: 10, price: 68, label: "Travel" },
      { ml: 50, price: 295, label: "Full Size" },
      { ml: 100, price: 440, label: "Large" },
    ],
    rating: 4.8,
    reviewCount: 78,
  },
  {
    id: "wild-fig",
    name: "Wild Fig & Cassis",
    house: "Maison Noir",
    image: fragranceNoir,
    family: "Fresh",
    gender: "unisex",
    notes: {
      top: ["Blackcurrant", "Green Fig"],
      heart: ["Fig Leaf", "Coconut"],
      base: ["Cedarwood", "Tonka"],
    },
    sillage: 5,
    longevity: 7,
    description: "Fruity and unique. Stand out from the crowd without trying too hard.",
    price: 235,
    sizes: [
      { ml: 10, price: 54, label: "Travel" },
      { ml: 50, price: 235, label: "Full Size" },
      { ml: 100, price: 355, label: "Large" },
    ],
    rating: 4.5,
    reviewCount: 56,
    isNew: true,
  },
];

export const getFragranceById = (id: string): Fragrance | undefined => {
  return fragrances.find((f) => f.id === id);
};

export const getFragrancesByFamily = (family: string): Fragrance[] => {
  if (family === "All") return fragrances;
  return fragrances.filter((f) => f.family === family);
};

export const getFragrancesByGender = (gender: string): Fragrance[] => {
  if (gender === "All") return fragrances;
  return fragrances.filter((f) => f.gender === gender);
};

export const getBestsellers = (): Fragrance[] => {
  return fragrances.filter((f) => f.isBestseller);
};

export const getNewArrivals = (): Fragrance[] => {
  return fragrances.filter((f) => f.isNew);
};

export const fragranceFamilies = [
  "All",
  "Oriental",
  "Floral",
  "Woody",
  "Smoky",
  "Fresh",
];

export const fragranceGenders = ["All", "Women", "Men", "Unisex"];
