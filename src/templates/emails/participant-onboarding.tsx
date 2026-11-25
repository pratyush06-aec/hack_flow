import React from "react";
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
  LineBreak,
  Link,
} from "@hyper-elements/react";
import { EventHeader, EventFooter, Badge } from "@/components/common";
import { createEventTheme } from "@/themes/event-theme";
import type { EventConfig } from "@/config/types";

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
 * Comprehensive check-in guide, Discord onboarding, Wi-Fi credentials, and code of conduct.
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
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Participant Onboarding: Welcome to ${config.meta.name}`}
      previewText={`Your official onboarding guide, Wi-Fi credentials, and Discord access for ${config.meta.name}.`}
      style={{
        backgroundColor: config.branding.colors.background,
        color: config.branding.colors.text,
        fontFamily: config.branding.fonts.body,
      }}
    >
      <EventHeader
        meta={config.meta}
        dates={config.dates}
        location={config.location}
        subtitle="Participant Onboarding & Handbook"
        backgroundColor={config.branding.colors.surface}
        borderColor={config.branding.colors.border}
      />

      <Section
        style={{
          padding: "36px 32px 20px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 16,
        }}
      >
        <Row style={{ alignItems: "center" }}>
          <Column style={{ width: 140 }}>
            <Badge variant="primary" size="md">
              HACKER ONBOARDING
            </Badge>
          </Column>
        </Row>

        <Heading
          level={2}
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.25,
          }}
        >
          Welcome aboard, {participantName}!
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          As a confirmed hacker representing team <Span style={{ color: "#38BDF8", fontWeight: 700 }}>{teamName}</Span>, please review these essential arrival instructions, communication links, and venue access credentials before arriving at {config.location.venueName}.
        </Text>
      </Section>

      {/* Access Credentials Box */}
      <Section
        style={{
          padding: "0 32px 24px 32px",
          backgroundColor: config.branding.colors.surface,
        }}
      >
        <Column
          style={{
            backgroundColor: "#0F172A",
            border: `1px solid ${config.branding.colors.border}`,
            borderRadius: 12,
            padding: "20px 24px",
            gap: 12,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#94A3B8",
              textTransform: "uppercase",
            }}
          >
            Venue Network & Portal Credentials
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>High-Speed Wi-Fi SSID</Text>
              <Text style={{ fontSize: 14, fontWeight: 700, color: "#F8FAFC" }}>
                {wifiSsid}
              </Text>
            </Column>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Wi-Fi Security Key</Text>
              <Text style={{ fontSize: 14, fontWeight: 700, color: "#38BDF8" }}>
                {wifiPassword}
              </Text>
            </Column>
          </Row>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Row style={{ alignItems: "center", justifyContent: "center" }}>
            <Column style={{ alignItems: "center", gap: 10 }}>
              <Button
                href={discordInviteUrl}
                style={{
                  backgroundColor: "#5865F2",
                  color: "#FFFFFF",
                  borderRadius: 8,
                  padding: "12px 24px",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                Join Official Discord Community →
              </Button>
            </Column>
          </Row>
        </Column>
      </Section>

      {/* Essential Check-in Instructions */}
      <Section
        style={{
          padding: "20px 32px 32px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 14,
        }}
      >
        <Heading
          level={3}
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#F8FAFC",
          }}
        >
          Four Steps for Friday Check-In
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          1. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Arrival Window:</Span> Doors open Friday at 09:00 AM. Arrive before 10:30 AM to collect your badge, swags, and table assignment.
          <LineBreak />
          2. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Photo Identification:</Span> Bring a government-issued photo ID (or valid student ID) matching your registered name.
          <LineBreak />
          3. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Hardware & Software:</Span> Ensure development environments, Docker engines, and Git clients are pre-installed on your laptop.
          <LineBreak />
          4. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Code of Conduct:</Span> HackVelocity is committed to a harassment-free and inclusive experience for all builders. Respect your peers and follow all volunteer instructions.
        </Text>

        <Row style={{ padding: "16px 0 0 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center" }}>
            <Button
              href={portalUrl}
              style={{
                backgroundColor: config.branding.colors.primary,
                color: "#FFFFFF",
                borderRadius: 8,
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              Access Hacker Portal
            </Button>
          </Column>
        </Row>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
