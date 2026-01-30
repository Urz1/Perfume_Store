import type { JournalEntry } from "@/types";
import heroImage from "@/assets/hero-atmosphere.jpg";

export const journalEntries: JournalEntry[] = [
  {
    id: "grandmother-vanity",
    title: "My Grandmother's Vanity Table, 1994",
    author: "Elena V.",
    excerpt:
      "The crystal atomizer sat untouched for decades, yet the scent lingered in the wood. When I finally pressed the bulb, time collapsed...",
    category: "Memory",
    readTime: "8 min",
    image: heroImage,
  },
  {
    id: "night-fired",
    title: "What I Wore the Night I Got Fired",
    author: "Marcus T.",
    excerpt:
      "I remember choosing it deliberately—something bold, something that said I would not be diminished. Noir Absolu became my armor...",
    category: "Memoir",
    readTime: "6 min",
    image: heroImage,
  },
  {
    id: "art-of-layering",
    title: "The Art of Layering: A Master Class",
    author: "House Perfumer",
    excerpt:
      "Layering is not about addition—it's about conversation. Two scents must speak to each other, not over each other...",
    category: "Guide",
    readTime: "12 min",
    image: heroImage,
  },
  {
    id: "monsoon-mumbai",
    title: "Monsoon Season, Mumbai, 3 AM",
    author: "Priya S.",
    excerpt:
      "The petrichor was overwhelming, mixing with jasmine from the vendor's cart. I understood then why some fragrances can only exist in memory...",
    category: "Memory",
    readTime: "5 min",
    image: heroImage,
  },
  {
    id: "skin-chemistry",
    title: "Understanding Skin Chemistry",
    author: "Dr. Sarah Chen",
    excerpt:
      "Your skin's pH, your diet, even the medications you take—all of these transform how a fragrance evolves over the hours...",
    category: "Science",
    readTime: "10 min",
    image: heroImage,
  },
  {
    id: "kyoto-autumn",
    title: "What Kyoto Smells Like in Autumn",
    author: "James K.",
    excerpt:
      "Temple incense mixing with fallen maple leaves. The warm sake from the corner izakaya. This is the scent I've been trying to recreate...",
    category: "Travel",
    readTime: "7 min",
    image: heroImage,
  },
];

export const journalCategories = [
  "All",
  "Memory",
  "Memoir",
  "Guide",
  "Science",
  "Travel",
];

export const getJournalEntryById = (id: string): JournalEntry | undefined => {
  return journalEntries.find((entry) => entry.id === id);
};

export const getJournalEntriesByCategory = (
  category: string,
): JournalEntry[] => {
  if (category === "All") return journalEntries;
  return journalEntries.filter((entry) => entry.category === category);
};
