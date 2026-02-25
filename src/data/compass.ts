import type { Mood, Season, Intensity } from "@/types";

export const moods: Mood[] = [
  {
    id: "buna-ceremony",
    label: "The Buna Ceremony",
    description: "Roasting coffee, smoldering frankincense, warm clay cups",
    icon: "☕",
  },
  {
    id: "meskel-bonfire",
    label: "Meskel Bonfire",
    description: "Blazing demera, eucalyptus smoke, the crowd's warmth at dusk",
    icon: "🔥",
  },
  {
    id: "highland-rain",
    label: "Highland Rain",
    description: "Petrichor on red earth, eucalyptus groves, the Simien mist",
    icon: "🌧️",
  },
  {
    id: "merkato-dusk",
    label: "Merkato at Dusk",
    description: "Berbere mountains, tanned leather, amber resin, warm bodies",
    icon: "🧂",
  },
  {
    id: "simien-dawn",
    label: "Simien Dawn",
    description: "Crisp mountain air, wild koseret, dew on giant lobelia",
    icon: "🏔️",
  },
  {
    id: "harar-night",
    label: "Harar by Night",
    description: "Dark roasted coffee, church incense, ancient stone corridors",
    icon: "🌙",
  },
  {
    id: "tej-house",
    label: "The Tej House",
    description: "Fermented honey wine, gesho bitterness, warm wooden benches",
    icon: "🍯",
  },
  {
    id: "lalibela-prayer",
    label: "Lalibela at Prayer",
    description: "Myrrh and frankincense, beeswax candles, centuries of devotion",
    icon: "🕯️",
  },
];

export const seasons: Season[] = [
  {
    id: "spring",
    label: "Tseday (Spring)",
    description: "Adey Abeba blooms, fresh rains, renewal",
  },
  {
    id: "summer",
    label: "Bega (Dry Season)",
    description: "Golden light, warm earth, harvest air",
  },
  {
    id: "autumn",
    label: "Meher (Autumn)",
    description: "Meskel celebrations, warm spices, bonfire smoke",
  },
  {
    id: "winter",
    label: "Kiremt (Rainy Season)",
    description: "Deep petrichor, lush green, misty highlands",
  },
];

export const intensities: Intensity[] = [
  {
    id: "whisper",
    label: "Whisper",
    value: 1,
    description: "A skin scent, for yourself alone",
  },
  {
    id: "intimate",
    label: "Intimate",
    value: 2,
    description: "Close encounters only",
  },
  {
    id: "signature",
    label: "Signature",
    value: 3,
    description: "Your personal aura",
  },
  {
    id: "statement",
    label: "Statement",
    value: 4,
    description: "Enter the room before you do",
  },
];
