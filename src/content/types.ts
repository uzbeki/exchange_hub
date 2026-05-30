import type { Locale } from "@/i18n/routing";

/** A value provided in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

export interface SiteConfig {
  /** Brand / guide display name — change once here to rename everything. */
  brandName: string;
  guideName: string;
  email: string;
  phone: string;
  whatsapp: string; // full international number, digits only
  telegram: string; // username without @
  instagram?: string;
  city: string;
  tagline: Localized;
}

export interface GuideProfile {
  photo: string; // path under /public
  intro: Localized;
  story: Localized<string[]>; // paragraphs
  languages: Localized<string[]>;
  facts: Array<{ label: Localized; value: Localized }>;
}

export interface Destination {
  slug: string;
  name: Localized;
  tagline: Localized;
  description: Localized<string[]>;
  highlights: Localized<string[]>;
  bestTime: Localized;
  image: string;
  /** Approx position on the SVG map of Uzbekistan, in 0–100 viewBox units. */
  map: { x: number; y: number };
  accent: string; // tailwind-friendly hex for theming the card
}

export interface ItineraryDay {
  title: Localized;
  description: Localized;
}

export interface Tour {
  slug: string;
  name: Localized;
  summary: Localized;
  durationDays: number;
  priceFrom: number; // USD, placeholder
  regions: string[]; // destination slugs
  image: string;
  highlights: Localized<string[]>;
  includes: Localized<string[]>;
  itinerary: ItineraryDay[];
  featured?: boolean;
}

export interface Testimonial {
  name: string;
  country: Localized;
  quote: Localized;
}

export type TalkTopic = "about" | "places" | "tours" | "practical" | "booking";

export interface TalkNode {
  id: string;
  topic: TalkTopic;
  /** Short label shown on the tappable suggestion button. */
  label: Localized;
  /** Keywords / phrasings used to match free-form (spoken or typed) questions. */
  patterns: Localized<string[]>;
  /** Transcript of the answer — shown as caption and used for accessibility/SEO. */
  answer: Localized<string>;
  /** Video clip the guide records for this answer (see docs/video-production-guide.md). */
  video?: { src: string; poster?: string };
  /** Ids of follow-up questions suggested after this answer — drives the conversation. */
  followUps: string[];
}
