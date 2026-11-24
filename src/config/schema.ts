import { z } from "zod";

export const BrandingColorsSchema = z.object({
  primary: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid primary hex color"),
  secondary: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid secondary hex color"),
  background: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid background hex color"),
  surface: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid surface hex color"),
  text: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid text hex color"),
  muted: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid muted hex color"),
  border: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid border hex color"),
});

export const BrandingFontsSchema = z.object({
  heading: z.string().min(1),
  body: z.string().min(1),
  mono: z.string().optional(),
});

export const EventBrandingSchema = z.object({
  logoUrl: z.string().url(),
  faviconUrl: z.string().url().optional(),
  colors: BrandingColorsSchema,
  fonts: BrandingFontsSchema,
});

export const EventMetaSchema = z.object({
  name: z.string().min(2, "Event name must be at least 2 characters"),
  tagline: z.string().min(5, "Tagline must be descriptive"),
  edition: z.string().min(1),
  websiteUrl: z.string().url(),
  organizerName: z.string().min(2),
  organizerEmail: z.string().email(),
  socialLinks: z.object({
    twitter: z.string().url().optional(),
    github: z.string().url().optional(),
    linkedin: z.string().url().optional(),
    discord: z.string().url().optional(),
  }),
});

export const EventDatesSchema = z.object({
  startDate: z.string().datetime({ message: "startDate must be an ISO 8601 string" }),
  endDate: z.string().datetime({ message: "endDate must be an ISO 8601 string" }),
  registrationDeadline: z.string().datetime(),
  timezone: z.string().min(1),
  displayDate: z.string().min(1),
});

export const EventLocationSchema = z.object({
  type: z.enum(["in-person", "virtual", "hybrid"]),
  venueName: z.string().min(1),
  address: z.string().min(1),
  city: z.string().min(1),
  country: z.string().min(1),
  mapUrl: z.string().url().optional(),
});

export const EventTrackSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  bounty: z.string().optional(),
  icon: z.string().optional(),
});

export const EventPrizeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  amount: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(["track", "overall", "special"]),
});

export const ScheduleItemSchema = z.object({
  id: z.string().min(1),
  day: z.string().min(1),
  time: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  category: z.enum(["ceremony", "hacking", "workshop", "mentorship", "judging", "meal"]),
  location: z.string().optional(),
  speaker: z.string().optional(),
});

export const SponsorSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  tier: z.enum(["title", "platinum", "gold", "silver", "community"]),
  logoUrl: z.string().url(),
  websiteUrl: z.string().url(),
  deliverables: z.array(z.string()).optional(),
});

export const PersonProfileSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  title: z.string().min(1),
  company: z.string().min(1),
  avatarUrl: z.string().url(),
  bio: z.string().optional(),
  expertise: z.array(z.string()).optional(),
  socialHandle: z.string().optional(),
});

export const EventStakeholdersSchema = z.object({
  judges: z.array(PersonProfileSchema),
  mentors: z.array(PersonProfileSchema),
  organizers: z.array(PersonProfileSchema),
  communityPartners: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      logoUrl: z.string().url(),
      websiteUrl: z.string().url(),
    })
  ).optional(),
});

export const FaqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const EventConfigSchema = z.object({
  meta: EventMetaSchema,
  dates: EventDatesSchema,
  location: EventLocationSchema,
  branding: EventBrandingSchema,
  tracks: z.array(EventTrackSchema),
  prizes: z.array(EventPrizeSchema),
  schedule: z.array(ScheduleItemSchema),
  sponsors: z.array(SponsorSchema),
  stakeholders: EventStakeholdersSchema,
  faqs: z.array(FaqItemSchema),
});

/**
 * Validates raw event configuration and returns typed EventConfig
 */
export function validateEventConfig(data: unknown) {
  return EventConfigSchema.parse(data);
}
