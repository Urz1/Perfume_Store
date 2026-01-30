import type { Mood, Season, Intensity } from "@/types";

export const moods: Mood[] = [
  {
    id: "midnight-library",
    label: "Midnight Library",
    description: "Leather-bound pages, aged wood, a whisper of tobacco",
    icon: "📚",
  },
  {
    id: "rain-pavement",
    label: "Rain on Hot Pavement",
    description: "Petrichor, warm stone, the electricity before a storm",
    icon: "🌧️",
  },
  {
    id: "skin-swimming",
    label: "Skin After Swimming",
    description: "Salt, sun-warmed flesh, clean musk",
    icon: "🏊",
  },
  {
    id: "garden-dusk",
    label: "Garden at Dusk",
    description: "Night-blooming jasmine, damp earth, green stems",
    icon: "🌙",
  },
  {
    id: "silk-sheets",
    label: "Silk Sheets",
    description: "Warm amber, vanilla, intimate woods",
    icon: "🛏️",
  },
  {
    id: "winter-fire",
    label: "Winter by the Fire",
    description: "Smoky warmth, spiced wine, wool and resin",
    icon: "🔥",
  },
  {
    id: "forest-dawn",
    label: "Forest at Dawn",
    description: "Pine needles, morning dew, crisp air",
    icon: "🌲",
  },
  {
    id: "spice-market",
    label: "Spice Market",
    description: "Saffron, cardamom, exotic resins and leather",
    icon: "🧂",
  },
];

export const seasons: Season[] = [
  {
    id: "spring",
    label: "Spring",
    description: "Fresh beginnings, light florals",
  },
  {
    id: "summer",
    label: "Summer",
    description: "Citrus brightness, aquatic notes",
  },
  { id: "autumn", label: "Autumn", description: "Warm spices, cozy woods" },
  { id: "winter", label: "Winter", description: "Deep orientals, rich ambers" },
];

export const intensities: Intensity[] = [
  {
    id: "whisper",
    label: "Whisper",
    value: 1,
    description: "Skin scent, for yourself",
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
