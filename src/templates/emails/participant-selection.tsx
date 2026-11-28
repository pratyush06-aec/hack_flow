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

export interface ParticipantSelectionEmailProps {
  config: EventConfig;
  participantName?: string;
  teamName?: string;
  teamId?: string;
  confirmationDeadline?: string;
  confirmationUrl?: string;
  onboardingUrl?: string;
}

/**
 * Team Selection / Acceptance Email Template
 * Editorial Broadsheet Newspaper Format inspired by assets/mail.jpg
 * Built with Swiss Minimalist Design Tokens (Lenbachhaus Reference):
 * - Pure off-white/monochromatic palette (#FFFFFF, #F4F4F0, #111111, #666666, #DADADA)
 * - Tri-box masthead (BREAKING NEWS, Broadside publication title, SPECIAL EDITION)
 * - Double hairline rule divider
 * - Massive bold display headline: "YOU GOT THIS!"
 * - Three-column broadsheet layout: Journey statement, editorial photography, process instructions
 * - Full-width cursive/editorial summary statement
 * - High-contrast black action CTA
 * - Bottom ticker banner: "JULIET GOT THIS! ✱ TEAM GOT THIS! ✱ 500 BUILDERS"
 */
export function ParticipantSelectionEmail({
  config,
  participantName = "{{participant_name}}",
  teamName = "NeuralFlow",
  teamId = "HV-9482",
  confirmationDeadline = "April 10, 2026 at 11:59 PM UTC",
  confirmationUrl = "https://hackvelocity2026.dev/confirm",
}: ParticipantSelectionEmailProps) {
  return (
    <Email
      theme={editorialTheme}
      title={`Congratulations! Your team has been selected for ${config.meta.name}`}
      previewText={`You're in! Congratulations ${teamName}, your team is selected for ${config.meta.name}.`}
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
        {/* 1. TOP BROADSHEET MASTHEAD (3 Boxes from mail.jpg) */}
        <Row style={{ alignItems: "center" }}>
          {/* Left: Breaking News Badge Box */}
          <Column
            style={{
              width: 130,
              border: "1px solid #111111",
              padding: [6, 8],
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: 1.5,
                textAlign: "center",
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.2,
              }}
            >
              BREAKING NEWS
            </Text>
          </Column>

          {/* Center: Publication Wordmark Title */}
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

          {/* Right: Special Edition Badge Box */}
          <Column
            style={{
              width: 130,
              border: "1px solid #111111",
              padding: [6, 8],
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: 1.5,
                textAlign: "center",
                textTransform: "uppercase",
                color: "#C53B2C",
                lineHeight: 1.2,
              }}
            >
              SPECIAL EDITION
            </Text>
          </Column>
        </Row>

        {/* 2. DOUBLE HAIRLINE RULE DIVIDER (From mail.jpg) */}
        <Column style={{ gap: 2 }}>
          <Divider style={{ borderTop: "2px solid #111111" }} />
          <Divider style={{ borderTop: "1px solid #111111" }} />
        </Column>

        {/* 3. DISPLAY HERO HEADLINE (From mail.jpg: YOU GOT THIS!) */}
        <Heading
          level={1}
          style={{
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: -2,
            lineHeight: 0.95,
            textAlign: "center",
            color: "#111111",
            textTransform: "uppercase",
          }}
        >
          YOU GOT THIS!
        </Heading>

        {/* 4. SUBTITLE (From mail.jpg: KEEP BELIEVING IN YOURSELF) */}
        <Heading
          level={2}
          style={{
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            textAlign: "center",
            color: "#111111",
            lineHeight: 1.2,
          }}
        >
          KEEP BELIEVING IN YOURSELF — SELECTION CONFIRMED
        </Heading>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 5. THREE-COLUMN BROADSHEET SECTION (From mail.jpg) */}
        <Row style={{ gap: 14, alignItems: "start" }}>
          {/* Left Column: Embrace the Journey */}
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
              EMBRACE THE JOURNEY, TRUST YOUR ABILITIES.
            </Heading>
            <Text
              style={{
                fontSize: 10.5,
                color: "#333333",
                lineHeight: 1.55,
              }}
            >
              Unlock the doors of possibility with the key of self-belief. Out of over 1,400 competitive applications, the review committee was unanimous in selecting <Span style={{ fontWeight: 700, color: "#111111" }}>{teamName}</Span> (Team Ref: <Span style={{ fontWeight: 700, color: "#111111" }}>{teamId}</Span>) for {config.meta.name}. Embrace your inner strength and prepare to build the future.
            </Text>
          </Column>

          {/* Center Column: Editorial Photography (selection.jpg) */}
          <Column style={{ flex: 1.15, alignItems: "center" }}>
            <Image
              src={{
                src: "/assets/selection.jpg",
                width: 190,
                height: 245,
              }}
              alt="Densely packed crowd in dramatic spotlight illuminating selected hackers"
              style={{
                width: "100%",
                borderRadius: 0,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Every Step Forward */}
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
              EVERY STEP FORWARD IS A VICTORY, TRUST THE PROCESS.
            </Heading>
            <Text
              style={{
                fontSize: 10.5,
                color: "#333333",
                lineHeight: 1.55,
              }}
            >
              Your journey is special, and every challenge helps you grow. Confirm your desk attendance by <Span style={{ fontWeight: 700, color: "#C53B2C" }}>{confirmationDeadline}</Span>. Access your credential manifest, join the builder discord, and prepare for 36 hours of relentless execution.
            </Text>
          </Column>
        </Row>

        {/* Thin Divider */}
        <Divider style={{ borderTop: "1px solid #E5E5E0" }} />

        {/* 6. FULL-WIDTH EDITORIAL SUMMARY (From mail.jpg) */}
        <Text
          style={{
            fontSize: 11.5,
            lineHeight: 1.6,
            color: "#222222",
            textAlign: "center",
            fontStyle: "italic",
          }}
        >
          Trust the process and celebrate small victories that pave the way to your dreams. You've got the strength to turn aspirations into reality; your sprint is a canvas awaiting your unique architecture. Embrace the adventure, face uncertainties with a fearless heart, and remember: <Span style={{ fontWeight: 700, fontStyle: "normal" }}>You got this!</Span> Believe in the incredible potential within your team.
        </Text>

        {/* 7. ACTION CALL TO ACTION BUTTON */}
        <Row style={{ justifyContent: "center", padding: [4, 0, 8, 0] }}>
          <Button
            href={confirmationUrl}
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
            Confirm Team Attendance & Onboarding →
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
            <Link
              href={config.meta.websiteUrl}
              style={{ color: "#FFFFFF", textDecoration: "none" }}
            >
              WEBSITE
            </Link>
            {" ✱ "}
            <Link
              href={config.meta.socialLinks.discord || "https://discord.gg/hackvelocity"}
              style={{ color: "#FFFFFF", textDecoration: "none" }}
            >
              DISCORD
            </Link>
            {" ✱ "}
            <Link
              href={config.meta.socialLinks.twitter || "https://x.com/hackvelocity"}
              style={{ color: "#FFFFFF", textDecoration: "none" }}
            >
              TWITTER / X
            </Link>
            {" ✱ "}
            <Link
              href={config.meta.socialLinks.github || "https://github.com/hackvelocity"}
              style={{ color: "#FFFFFF", textDecoration: "none" }}
            >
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
            Official notification dispatched to {participantName}. © 2026 {config.meta.name} Foundation. All rights reserved.
          </Text>
        </Column>
      </Section>
    </Email>
  );
}
