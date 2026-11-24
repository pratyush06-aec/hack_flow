/**
 * HackFlow Core Domain Data Types
 * Aligned with GLOSSARY.md and Matt Pocock Real Engineering standards.
 */

export interface EventMeta {
  name: string;
  tagline: string;
  edition: string;
  websiteUrl: string;
  organizerName: string;
  organizerEmail: string;
  socialLinks: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    discord?: string;
  };
}

export interface EventDates {
  startDate: string; // ISO 8601 date string
  endDate: string;
  registrationDeadline: string;
  timezone: string;
  displayDate: string; // e.g., "April 18-20, 2026"
}

export interface EventLocation {
  type: "in-person" | "virtual" | "hybrid";
  venueName: string;
  address: string;
  city: string;
  country: string;
  mapUrl?: string;
}

export interface BrandingColors {
  primary: string;    // Core accent brand color
  secondary: string;  // Supporting brand color
  background: string; // Background shade
  surface: string;    // Card & container surface
  text: string;       // Primary text color
  muted: string;      // Subdued secondary text
  border: string;     // Dividing borders
}

export interface BrandingFonts {
  heading: string;
  body: string;
  mono?: string;
}

export interface EventBranding {
  logoUrl: string;
  faviconUrl?: string;
  colors: BrandingColors;
  fonts: BrandingFonts;
}

export interface EventTrack {
  id: string;
  title: string;
  description: string;
  bounty?: string;
  icon?: string;
}

export interface EventPrize {
  id: string;
  title: string;
  amount: string;
  description: string;
  category: "track" | "overall" | "special";
}

export interface ScheduleItem {
  id: string;
  day: string; // e.g., "Day 1 - Friday"
  time: string; // e.g., "09:00 AM"
  title: string;
  description?: string;
  category: "ceremony" | "hacking" | "workshop" | "mentorship" | "judging" | "meal";
  location?: string;
  speaker?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: "title" | "platinum" | "gold" | "silver" | "community";
  logoUrl: string;
  websiteUrl: string;
  deliverables?: string[];
}

export interface PersonProfile {
  id: string;
  name: string;
  title: string;
  company: string;
  avatarUrl: string;
  bio?: string;
  expertise?: string[];
  socialHandle?: string;
}

export interface EventStakeholders {
  judges: PersonProfile[];
  mentors: PersonProfile[];
  organizers: PersonProfile[];
  communityPartners?: Array<{
    id: string;
    name: string;
    logoUrl: string;
    websiteUrl: string;
  }>;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EventConfig {
  meta: EventMeta;
  dates: EventDates;
  location: EventLocation;
  branding: EventBranding;
  tracks: EventTrack[];
  prizes: EventPrize[];
  schedule: ScheduleItem[];
  sponsors: Sponsor[];
  stakeholders: EventStakeholders;
  faqs: FaqItem[];
}
