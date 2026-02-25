// Application-wide constants

export const APP_NAME = "Æther & Essence";
export const APP_TAGLINE = "From the Land of Frankincense & Myrrh";

// Pricing
export const SAMPLE_PRICE = 12;
export const SAMPLE_SET_PRICE = 60;
export const SAMPLE_SET_COUNT = 5;
export const SAMPLE_SIZE_ML = 2;
export const SHIPPING_THRESHOLD_FREE = 150;
export const STANDARD_SHIPPING = 10;

// URLs
export const SITE_URL = "https://aetheressence.com";
export const SOCIAL_INSTAGRAM = "@aetheressence";

// Contact
export const CONTACT_EMAIL = "hello@aetheressence.com";
export const SUPPORT_EMAIL = "support@aetheressence.com";

// Limits
export const MAX_MOOD_SELECTIONS = 2;
export const MAX_CART_QUANTITY = 10;
export const WISHLIST_MAX = 50;

// Times (in days)
export const SAMPLE_SETTLING_PERIOD = 14;
export const REFUND_PERIOD = 30;
export const FRAGRANCE_SHELF_LIFE = 36; // months

// Animation timings (in seconds)
export const ANIMATION_DURATION_FAST = 0.3;
export const ANIMATION_DURATION_NORMAL = 0.6;
export const ANIMATION_DURATION_SLOW = 1.0;

// Breakpoints (must match tailwind.config.ts)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1400,
} as const;
