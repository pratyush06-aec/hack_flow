import {
  Email,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Button,
  Divider,
  Image,
  Link,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { editorialTheme } from "@/themes/editorial-theme";

export interface ParticipantOnboardingEmailProps {
  config: EventConfig;
  participantName?: string;
  teamName?: string;
  discordInviteUrl?: string;
  portalUrl?: string;
  wifiSsid?: string;
  wifiPassword?: string;
}

/**
 * Participant Onboarding Email Template
 * Editorial Broadsheet Newspaper Format inspired by assets/mail.jpg
 * Built with Swiss Minimalist Design Tokens (Lenbachhaus Reference).
 */
export function ParticipantOnboardingEmail({
  config,
  participantName = "{{participant_name}}",
  teamName = "{{team_name}}",
  discordInviteUrl = "https://discord.gg/hackvelocity",
  portalUrl = "https://hackvelocity2026.dev/portal",
  wifiSsid = "Metropolis-Guest-5G",
  wifiPassword = "hack-velocity-2026",
}: ParticipantOnboardingEmailProps) {
  return (
    <Email
      theme={editorialTheme}
      title={`Participant Onboarding: Welcome to ${config.meta.name}`}
      previewText={`Your official onboarding guide, Wi-Fi credentials, and Discord access for ${config.meta.name}.`}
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
              HACKER ONBOARDING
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
              CREW BRIEFING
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
          GET READY TO BUILD!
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
          WELCOME {participantName.toUpperCase()} • TEAM {teamName.toUpperCase()}
        </Heading>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 5. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 14, alignItems: "start" }}>
          {/* Left Column: Wi-Fi & Venue Credentials */}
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
              VENUE CREDENTIALS
            </Heading>
            <Column
              style={{
                backgroundColor: "#F4F4F0",
                padding: [8, 10],
                border: "1px solid #DADADA",
                gap: 4,
              }}
            >
              <Text style={{ fontSize: 9.5, fontWeight: 700, color: "#666666", textTransform: "uppercase" }}>
                NETWORK SSID
              </Text>
              <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>
                {wifiSsid}
              </Text>
              <Text style={{ fontSize: 9.5, fontWeight: 700, color: "#666666", textTransform: "uppercase" }}>
                WPA2 KEY
              </Text>
              <Text style={{ fontSize: 13, fontWeight: 800, color: "#C53B2C" }}>
                {wifiPassword}
              </Text>
            </Column>
            <Text style={{ fontSize: 10, color: "#555555" }}>
              Venue: {config.location.venueName}, {config.location.city}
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
              alt="Densely packed crowd in dramatic spotlight illuminating selected hackers"
              style={{
                width: "100%",
                borderRadius: 0,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Check-in Protocol */}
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
              CHECK-IN PROTOCOL
            </Heading>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              1. Present government ID at Badge Desk.
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              2. Collect hardware lab pass and swag package.
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              3. Connect to discord channels for live mentor routing.
            </Text>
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
          Preparation is the first step toward breakthrough innovation. Set up your environment, connect with mentors early, and build relentlessly.
        </Text>

        {/* 7. ACTION BUTTON */}
        <Row style={{ justifyContent: "center", padding: [4, 0, 8, 0] }}>
          <Button
            href={discordInviteUrl}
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
            Join Official Discord Community →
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
            Access Portal: <Link href={portalUrl} style={{ color: "#111111", textDecoration: "underline" }}>{portalUrl}</Link>. © 2026 {config.meta.name} Foundation.
          </Text>
        </Column>
      </Section>
    </Email>
  );
}
