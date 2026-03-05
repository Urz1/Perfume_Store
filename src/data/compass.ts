import {
  Sofa,
  Sun,
  Moon,
  Flower2,
  CloudRain,
  Sunset,
  Flame,
  Package,
} from "lucide-react";

import type { Mood, Season, Intensity } from "@/types";

export const moods: Mood[] = [
  {
    id: "cozy-evening",
    label: "Cozy Evening",
    description: "Warm blankets, candles, a hot drink in hand",
    icon: Sofa,
  },
  {
    id: "fresh-morning",
    label: "Fresh Morning",
    description: "Clean air, sunshine, that first cup of coffee",
    icon: Sun,
  },
  {
    id: "night-out",
    label: "Night Out",
    description: "Dressed up, confident, ready to turn heads",
    icon: Moon,
  },
  {
    id: "garden-walk",
    label: "Garden Walk",
    description: "Flowers, sunshine, a lazy afternoon",
    icon: Flower2,
  },
  {
    id: "rainy-day",
    label: "Rainy Day",
    description: "Warm sweater, a good book, rain on the window",
    icon: CloudRain,
  },
  {
    id: "beach-sunset",
    label: "Beach Sunset",
    description: "Salt air, warm skin, total relaxation",
    icon: Sunset,
  },
  {
    id: "winter-fire",
    label: "By the Fire",
    description: "Smoky warmth, spiced drinks, good company",
    icon: Flame,
  },
  {
    id: "spice-market",
    label: "Spice Market",
    description: "Exotic spices, warm leather, something exciting",
    icon: Package,
  },
];

export const seasons: Season[] = [
  { id: "spring", label: "Spring", description: "Light florals, fresh starts" },
  { id: "summer", label: "Summer", description: "Bright citrus, beach vibes" },
  { id: "autumn", label: "Autumn", description: "Warm spices, cozy woods" },
  { id: "winter", label: "Winter", description: "Rich amber, deep warmth" },
];

export const intensities: Intensity[] = [
  {
    id: "whisper",
    label: "Subtle",
    value: 1,
    description: "Just for me close to the skin",
  },
  {
    id: "intimate",
    label: "Soft",
    value: 2,
    description: "Only people close to me will notice",
  },
  {
    id: "signature",
    label: "Noticeable",
    value: 3,
    description: "People around me can smell it",
  },
  {
    id: "statement",
    label: "Bold",
    value: 4,
    description: "I want to fill the room",
  },
];