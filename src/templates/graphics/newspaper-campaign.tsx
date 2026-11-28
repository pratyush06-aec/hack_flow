import {
  Canvas,
  Layer,
  Image,
  Column,
  Row,
  Heading,
  Text,
  Divider,
} from "@hyper-elements/react";

export const newspaperBackgroundSrc = "https://hackflow.local/assets/download.jpg";

export type CampaignVariant =
  | "coming-soon"
  | "registration"
  | "judges"
  | "mentors"
  | "sponsors"
  | "selection"
  | "commencement"
  | "custom";

export interface CampaignDetail {
  label: string;
  value: string;
}

export interface NewspaperCampaignProps {
  eventName?: string;
  edition?: string;
  headline?: string;
  subtitle?: string;
  announcementDate?: string;
  websiteUrl?: string;
  backgroundImage?: string;
  width?: number;
  height?: number;
  variant?: CampaignVariant;
  kicker?: string;
  details?: CampaignDetail[];
  paperTone?: string;
  darkOverlay?: string;
}

const variantDefaults: Record<
  CampaignVariant,
  { headline: string; subtitle: string; kicker: string; details: CampaignDetail[] }
> = {
  "coming-soon": {
    headline: "COMING SOON",
    subtitle: "A NEW GENERATION OF BUILDERS.",
    kicker: "THE OFFICIAL EVENT ANNOUNCEMENT",
    details: [
      { label: "FORMAT", value: "36H IN-PERSON SPRINT" },
      { label: "VENUE", value: "METROPOLIS INNOVATION CENTER" },
      { label: "PURSE", value: "$50,000 BOUNTIES" },
    ],
  },
  registration: {
    headline: "APPLICATIONS ARE OPEN.",
    subtitle: "YOUR NEXT BIG IDEA STARTS HERE.",
    kicker: "CALL FOR INNOVATORS & HACKERS",
    details: [
      { label: "DEADLINE", value: "APRIL 10, 2026" },
      { label: "TEAM SIZE", value: "2–4 BUILDERS" },
      { label: "ADMISSION", value: "100% FREE & MERIT-BASED" },
    ],
  },
  judges: {
    headline: "THE MINDS BEHIND THE BUILD.",
    subtitle: "DISTINGUISHED INDUSTRY JURY & CRITICS.",
    kicker: "OFFICIAL COMMITTEE REVEAL",
    details: [
      { label: "JURY LEAD", value: "DR. ARIS THORNE (SYNTHESIS)" },
      { label: "CRITERIA", value: "TECHNICAL ARCHITECTURE & IMPACT" },
      { label: "ROUNDS", value: "LIVE PROTOTYPE DEMONSTRATIONS" },
    ],
  },
  mentors: {
    headline: "GUIDING THE FRONTIER.",
    subtitle: "HANDS-ON ADVISORY FROM PRINCIPAL ENGINEERS.",
    kicker: "FACULTY & ARCHITECT ROSTER",
    details: [
      { label: "COVERAGE", value: "DISTRIBUTED SYSTEMS & AI AGENTS" },
      { label: "AVAILABILITY", value: "24/7 ROUND-THE-CLOCK CLINICS" },
      { label: "OFFICE HOURS", value: "SATURDAY APR 18 MORNING & EVE" },
    ],
  },
  sponsors: {
    headline: "THE PARTNERS MAKING IT POSSIBLE.",
    subtitle: "POWERING 500+ BUILDERS WITH HARDWARE & APIS.",
    kicker: "STRATEGIC PARTNERSHIP DISPATCH",
    details: [
      { label: "TITLE SPONSOR", value: "ANTHROPIC & HYPER ELEMENTS" },
      { label: "INFRASTRUCTURE", value: "ZEROVAULT DISTRIBUTED LABS" },
      { label: "HARDWARE", value: "EDGE LABS WORKSTATIONS" },
    ],
  },
  selection: {
    headline: "THE RESULTS ARE IN.",
    subtitle: "ONE HUNDRED TEAMS ADVANCE TO THE FLOOR.",
    kicker: "WAVE 1 TEAM SELECTION DISPATCH",
    details: [
      { label: "TEAMS SELECTED", value: "100 COHORT TEAMS" },
      { label: "ACCEPTANCE RATE", value: "7.1% FROM 1,400+ APPS" },
      { label: "CONFIRMATION", value: "REQUIRED BY APRIL 10" },
    ],
  },
  commencement: {
    headline: "THE COUNTDOWN IS OVER.",
    subtitle: "THE SPRINT COMMENCES TODAY AT 09:00 AM.",
    kicker: "COMMENCEMENT & OPENING KEYNOTE",
    details: [
      { label: "DOORS OPEN", value: "08:00 AM CHECK-IN" },
      { label: "KEYNOTE", value: "10:00 AM MAIN STAGE" },
      { label: "HACKING COMMENCES", value: "11:00 AM CLOCK STARTS" },
    ],
  },
  custom: {
    headline: "SPECIAL DISPATCH.",
    subtitle: "ANNOUNCEMENT FROM THE ORGANIZING COMMITTEE.",
    kicker: "THE HACKATHON TIMES BULLETIN",
    details: [],
  },
};

/**
 * NewspaperCampaign:
 * Luxury Newspaper Editorial Campaign Graphic.
 * Inspired by reference asset download.jpg.
 * Rendered using @hyper-elements/react Canvas, Layer, Image, Column, Row, Heading, Text, Divider.
 */
export function NewspaperCampaign({
  eventName = "HackVelocity 2026",
  edition = "Spring Edition 2026",
  headline,
  subtitle,
  announcementDate = "April 17–19, 2026",
  websiteUrl = "hackvelocity2026.dev",
  backgroundImage = newspaperBackgroundSrc,
  width = 1080,
  height = 1350,
  variant = "coming-soon",
  kicker,
  details,
  paperTone = "#F7F3EA",
  darkOverlay = "rgba(36, 21, 15, 0.92)",
}: NewspaperCampaignProps) {
  const defaults = variantDefaults[variant] || variantDefaults["coming-soon"];
  const resolvedHeadline = headline || defaults.headline;
  const resolvedSubtitle = subtitle || defaults.subtitle;
  const resolvedKicker = kicker || defaults.kicker;
  const resolvedDetails = details && details.length > 0 ? details : defaults.details;

  // Responsive typography sizing to prevent overflow
  const headlineFontSize =
    resolvedHeadline.length > 28 ? 48 : resolvedHeadline.length > 18 ? 56 : 68;

  return (
    <Canvas
      width={width}
      height={height}
      title={`${eventName} - Newspaper Campaign (${variant})`}
      style={{
        backgroundColor: "#24150F",
        color: paperTone,
        fontFamily: "Georgia, 'Times New Roman', serif",
        padding: 0,
        gap: 0,
      }}
    >
      <Layer
        style={{
          width,
          height,
        }}
      >
        {/* 1. Background photograph (Person holding newspaper in warm cinematic studio) */}
        <Image
          src={{
            src: backgroundImage,
            width: 736,
            height: 920,
          }}
          alt="Editorial photograph of a person holding The Hackathon Times newspaper in warm cinematic lighting"
          style={{
            width,
            height,
          }}
        />

        {/* 2. Campaign Editorial Overlay */}
        <Column
          style={{
            width,
            height,
            padding: 56,
            justifyContent: "space-between",
            backgroundColor: "rgba(24, 15, 10, 0.22)",
            gap: 24,
          }}
        >
          {/* Top Masthead */}
          <Column style={{ gap: 10 }}>
            <Row
              style={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2.5,
                  textTransform: "uppercase",
                  color: "#E8DDCA",
                }}
              >
                HACKFLOW PRESENTS • {eventName.toUpperCase()}
              </Text>

              <Text
                style={{
                  fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "#D8C7B0",
                }}
              >
                {edition}
              </Text>
            </Row>

            <Heading
              level={1}
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 60,
                fontWeight: 700,
                letterSpacing: -1.5,
                color: "#F7F3EA",
                textAlign: "center",
                lineHeight: 1.0,
                textTransform: "uppercase",
              }}
            >
              THE HACKATHON TIMES.
            </Heading>

            <Column style={{ gap: 3 }}>
              <Divider
                style={{
                  borderTop: "2px solid #E8DDCA",
                }}
              />
              <Row style={{ justifyContent: "space-between" }}>
                <Text
                  style={{
                    fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                    fontSize: 9.5,
                    letterSpacing: 1.5,
                    color: "#D8C7B0",
                    textTransform: "uppercase",
                  }}
                >
                  VOL. XXIV — NO. 104
                </Text>
                <Text
                  style={{
                    fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                    fontSize: 9.5,
                    letterSpacing: 1.5,
                    color: "#D8C7B0",
                    textTransform: "uppercase",
                  }}
                >
                  DAILY DISPATCH FOR ARCHITECTS & HACKERS
                </Text>
                <Text
                  style={{
                    fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                    fontSize: 9.5,
                    letterSpacing: 1.5,
                    color: "#D8C7B0",
                    textTransform: "uppercase",
                  }}
                >
                  PRICE: FREE OF CHARGE
                </Text>
              </Row>
              <Divider
                style={{
                  borderTop: "1px solid #9A8975",
                }}
              />
            </Column>
          </Column>

          {/* Bottom Campaign Information Panel */}
          <Column
            style={{
              backgroundColor: darkOverlay,
              border: "1px solid #9A8975",
              padding: 32,
              gap: 16,
            }}
          >
            {/* Kicker Tag */}
            <Text
              style={{
                fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 3,
                color: "#D8C7B0",
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              {resolvedKicker}
            </Text>

            {/* Main Headline */}
            <Heading
              level={1}
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: headlineFontSize,
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: -1.5,
                color: "#F7F3EA",
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              {resolvedHeadline}
            </Heading>

            {/* Subtitle */}
            <Text
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 21,
                color: "#E8DDCA",
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              {resolvedSubtitle}
            </Text>

            {/* Structured Details Matrix (When available) */}
            {resolvedDetails.length > 0 && (
              <Column style={{ gap: 8 }}>
                <Divider style={{ borderTop: "1px solid #9A8975" }} />
                <Row
                  style={{
                    justifyContent: "space-between",
                    padding: [6, 0],
                  }}
                >
                  {resolvedDetails.map((item, idx) => (
                    <Column key={idx} style={{ gap: 4, flex: 1, alignItems: "center" }}>
                      <Text
                        style={{
                          fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                          fontSize: 9.5,
                          fontWeight: 700,
                          letterSpacing: 1.5,
                          color: "#9A8975",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.label}
                      </Text>
                      <Text
                        style={{
                          fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: 0.5,
                          color: "#F7F3EA",
                          textTransform: "uppercase",
                          textAlign: "center",
                        }}
                      >
                        {item.value}
                      </Text>
                    </Column>
                  ))}
                </Row>
                <Divider style={{ borderTop: "1px solid #9A8975" }} />
              </Column>
            )}

            {/* Bottom Meta & URL */}
            <Row
              style={{
                justifyContent: "space-between",
                alignItems: "center",
                padding: [4, 0, 0, 0],
              }}
            >
              <Text
                style={{
                  fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: "#E8DDCA",
                  textTransform: "uppercase",
                }}
              >
                {eventName.toUpperCase()}
              </Text>

              <Text
                style={{
                  fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                  fontSize: 12,
                  letterSpacing: 2,
                  color: "#D8C7B0",
                  textTransform: "uppercase",
                }}
              >
                {announcementDate}
              </Text>

              <Text
                style={{
                  fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: "#F7F3EA",
                  textDecoration: "underline",
                }}
              >
                {websiteUrl}
              </Text>
            </Row>
          </Column>
        </Column>
      </Layer>
    </Canvas>
  );
}

export default NewspaperCampaign;
