export interface FragranceNote {
  top: string[];
  heart: string[];
  base: string[];
}

export interface FragranceSize {
  ml: number;
  price: number;
  label: string;
}

export interface FragranceReview {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Fragrance {
  id: string;
  name: string;
  house: string;
  image: string;
  family: string;
  gender: "unisex" | "men" | "women";
  notes: FragranceNote;
  sillage: number;
  longevity: number;
  description: string;
  price: number;
  sizes: FragranceSize[];
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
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
  selectedSize?: FragranceSize;
}

export interface User {
  id: string;
  name: string;
  email: string;
  wardrobe: string[];
  wishlist: string[];
}

export interface CompassPreferences {
  moods: string[];
  season: string | null;
  intensity: string | null;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  fragrance: string;
}
