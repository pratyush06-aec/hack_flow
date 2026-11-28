import {
  Email,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Span,
  Button,
  Divider,
  Image,
  Link,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { editorialTheme } from "@/themes/editorial-theme";

export interface ThankYouEmailProps {
  config: EventConfig;
  recipientName?: string;
  roleType?: "participant" | "judge" | "mentor" | "sponsor" | "partner";
  projectsSubmitted?: number;
  highlightStats?: {
    participants: number;
    hoursHacked: number;
    prizesAwarded: string;
  };
  showcaseUrl?: string;
}

const roleAppreciationText: Record<
  NonNullable<ThankYouEmailProps["roleType"]>,
  { title: string; message: string }
> = {
  participant: {
    title: "Thank You for Building the Future",
    message: "Your perseverance, late-night code sprints, and creative courage made HackVelocity 2026 an unforgettable showcase of engineering excellence.",
  },
  judge: {
    title: "Thank You for Your Expert Evaluation",
    message: "Your insightful questions, rigorous technical standards, and fair assessments provided invaluable feedback to every competing builder.",
  },
  mentor: {
    title: "Thank You for Guiding Our Hackers",
    message: "Your generosity, patience, and domain expertise unblocked countless hurdles and inspired our teams to build with confidence.",
  },
  sponsor: {
    title: "Thank You for Powering Innovation",
    message: "Your generous sponsorship, cutting-edge APIs, and team engagement directly fueled the creation of over 120 groundbreaking software and hardware prototypes.",
  },
  partner: {
    title: "Thank You for Amplifying Our Vision",
    message: "Your community leadership and mobilization brought together the brightest developer talent in the region.",
  },
};

/**
 * Confirmation & Thank-You Email Template
 * Editorial Broadsheet Newspaper Format inspired by assets/mail.jpg
 * Built with Swiss Minimalist Design Tokens (Lenbachhaus Reference).
 */
export function ThankYouEmail({
  config,
  recipientName = "{{recipient_name}}",
  roleType = "participant",
  projectsSubmitted = 124,
  highlightStats = {
    participants: 512,
    hoursHacked: 36,
    prizesAwarded: "$27,500",
  },
  showcaseUrl = "https://hackvelocity2026.dev/showcase",
}: ThankYouEmailProps) {
  const appreciation = roleAppreciationText[roleType];

  return (
    <Email
      theme={editorialTheme}
      title={`Thank You: Celebrating the Impact of ${config.meta.name}`}
      previewText={`A heartfelt thank you for being an indispensable part of ${config.meta.name}.`}
      style={{
        backgroundColor: "#F4F4F0",
        color: "#111111",
        fontFamily: "'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <Section
        style={{
          padding: [32, 28, 24, 28],
          backgroundColor: "#FFFFFF",
          gap: 16,
          border: "1px solid #DADADA",
        }}
      >
        {/* 1. TOP BROADSHEET MASTHEAD */}
        <Row style={{ alignItems: "center" }}>
          <Column
            style={{
              width: 155,
              border: "1px solid #111111",
              padding: [6, 8],
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 8.5,
                fontWeight: 800,
                letterSpacing: 1.2,
                textAlign: "center",
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.2,
              }}
            >
              WITH OUR GRATITUDE
            </Text>
          </Column>

          <Column style={{ flex: 1, alignItems: "center" }}>
            <Heading
              level={2}
              style={{
                fontSize: 22,
                fontWeight: 800,
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                letterSpacing: -0.5,
                color: "#111111",
                textAlign: "center",
                lineHeight: 1.0,
              }}
            >
              {config.meta.name}
            </Heading>
          </Column>

          <Column
            style={{
              width: 155,
              border: "1px solid #111111",
              padding: [6, 8],
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 8.5,
                fontWeight: 800,
                letterSpacing: 1.2,
                textAlign: "center",
                textTransform: "uppercase",
                color: "#C53B2C",
                lineHeight: 1.2,
              }}
            >
              FINAL WRAP-UP
            </Text>
          </Column>
        </Row>

        {/* 2. DOUBLE HAIRLINE RULE DIVIDER */}
        <Column style={{ gap: 2 }}>
          <Divider style={{ borderTop: "2px solid #111111" }} />
          <Divider style={{ borderTop: "1px solid #111111" }} />
        </Column>

        {/* 3. DISPLAY HERO HEADLINE */}
        <Heading
          level={1}
          style={{
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: -2,
            lineHeight: 0.95,
            textAlign: "center",
            color: "#111111",
            textTransform: "uppercase",
          }}
        >
          THANK YOU ALL!
        </Heading>

        {/* 4. SUBTITLE */}
        <Heading
          level={2}
          style={{
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            textAlign: "center",
            color: "#111111",
            lineHeight: 1.2,
          }}
        >
          {appreciation.title.toUpperCase()} • {recipientName.toUpperCase()}
        </Heading>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 5. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 14, alignItems: "start" }}>
          {/* Left Column: Personal Appreciation */}
          <Column style={{ flex: 1, gap: 8 }}>
            <Heading
              level={3}
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.3,
              }}
            >
              OUR GRATITUDE
            </Heading>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              Dear {recipientName},
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              {appreciation.message}
            </Text>
          </Column>

          {/* Center Column: Editorial Photography */}
          <Column style={{ flex: 1.15, alignItems: "center" }}>
            <Image
              src={{
                src: "/assets/selection.jpg",
                width: 190,
                height: 245,
              }}
              alt="Celebration of hackathon achievements and demo day"
              style={{
                width: "100%",
                borderRadius: 0,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Event Impact Metrics */}
          <Column style={{ flex: 1, gap: 8 }}>
            <Heading
              level={3}
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.3,
              }}
            >
              EVENT IMPACT
            </Heading>
            <Column
              style={{
                backgroundColor: "#F4F4F0",
                padding: [8, 10],
                border: "1px solid #DADADA",
                gap: 4,
              }}
            >
              <Text style={{ fontSize: 10, color: "#444444" }}>
                • <Span style={{ fontWeight: 800, color: "#111111" }}>{highlightStats.participants}</Span> Active Hackers
              </Text>
              <Text style={{ fontSize: 10, color: "#444444" }}>
                • <Span style={{ fontWeight: 800, color: "#111111" }}>{projectsSubmitted}</Span> Submitted Projects
              </Text>
              <Text style={{ fontSize: 10, color: "#444444" }}>
                • <Span style={{ fontWeight: 800, color: "#111111" }}>{highlightStats.hoursHacked}</Span> Hours of Continuous Sprint
              </Text>
              <Text style={{ fontSize: 10, color: "#444444" }}>
                • <Span style={{ fontWeight: 800, color: "#C53B2C" }}>{highlightStats.prizesAwarded}</Span> in Cash Bounties
              </Text>
            </Column>
          </Column>
        </Row>

        {/* Thin Divider */}
        <Divider style={{ borderTop: "1px solid #E5E5E0" }} />

        {/* 6. FULL-WIDTH EDITORIAL SUMMARY */}
        <Text
          style={{
            fontSize: 11.5,
            lineHeight: 1.6,
            color: "#222222",
            textAlign: "center",
            fontStyle: "italic",
          }}
        >
          True engineering is measured not only by lines of code, but by the community that comes together to build what did not exist before. See you in 2027!
        </Text>

        {/* 7. ACTION BUTTON */}
        <Row style={{ justifyContent: "center", padding: [4, 0, 8, 0] }}>
          <Button
            href={showcaseUrl}
            style={{
              backgroundColor: "#111111",
              color: "#FFFFFF",
              padding: [12, 32],
              borderRadius: 0,
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            Browse 2026 Winner Showcase →
          </Button>
        </Row>

        {/* 8. SOLID DARK BANNER / TICKER (Official Social Links) */}
        <Column
          style={{
            backgroundColor: "#111111",
            padding: [12, 16],
            gap: 0,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: "#FFFFFF",
              textAlign: "center",
              textTransform: "uppercase",
              lineHeight: 1.3,
            }}
          >
            <Link href={config.meta.websiteUrl} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              WEBSITE
            </Link>
            {" ✱ "}
            <Link href={config.meta.socialLinks.discord || "#"} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              DISCORD
            </Link>
            {" ✱ "}
            <Link href={config.meta.socialLinks.twitter || "#"} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              TWITTER / X
            </Link>
            {" ✱ "}
            <Link href={config.meta.socialLinks.github || "#"} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              GITHUB
            </Link>
          </Text>
        </Column>

        {/* 9. MINIMAL EDITORIAL FOOTER */}
        <Column style={{ gap: 6, alignItems: "center", padding: [8, 0, 0, 0] }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#666666",
              textAlign: "center",
            }}
          >
            {config.meta.name.toUpperCase()} • {config.location.venueName.toUpperCase()} — {config.location.city.toUpperCase()}
          </Text>
          <Text
            style={{
              fontSize: 9.5,
              color: "#888888",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            Delivered with heartfelt appreciation to {recipientName}. © 2026 {config.meta.name} Organizing Committee.
          </Text>
        </Column>
      </Section>
    </Email>
  );
}
