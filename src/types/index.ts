// Core type definitions for the application

export interface FragranceNote {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Fragrance {
  id: string;
  name: string;
  house: string;
  image: string;
  family: string;
  notes: FragranceNote;
  sillage: number;
  longevity: number;
  description: string;
  price: number;
}

export interface Mood {
  id: string;
  label: string;
  description: string;
  icon?: string;
}

export interface Season {
  id: string;
  label: string;
  description: string;
}

export interface Intensity {
  id: string;
  label: string;
  value: number;
  description: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  author: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  content?: string;
}

export interface RitualStep {
  number: string;
  title: string;
  description: string;
}

export interface CartItem {
  fragrance: Fragrance;
  quantity: number;
  type: "full-bottle" | "sample";
}

export interface User {
  id: string;
  name: string;
  email: string;
  wardrobe: string[]; // fragrance IDs
  wishlist: string[]; // fragrance IDs
}

export interface CompassPreferences {
  moods: string[];
  season: string | null;
  intensity: string | null;
}
