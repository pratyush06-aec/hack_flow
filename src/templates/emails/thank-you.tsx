import React from "react";
import {
  Email,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Button,
  Divider,
  LineBreak,
  Link,
} from "@hyper-elements/react";
import { EventHeader, EventFooter, Badge } from "@/components/common";
import { createEventTheme } from "@/themes/event-theme";
import type { EventConfig } from "@/config/types";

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
 * Post-event celebration email adaptable across all stakeholder roles with event impact metrics.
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
  const theme = createEventTheme(config.branding);
  const appreciation = roleAppreciationText[roleType];

  return (
    <Email
      theme={theme}
      title={`Thank You: Celebrating the Impact of ${config.meta.name}`}
      previewText={`A heartfelt thank you for being an indispensable part of ${config.meta.name}.`}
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
        subtitle="Post-Event Wrap-up & Appreciation"
        backgroundColor={config.branding.colors.surface}
        borderColor={config.branding.colors.border}
      />

      <Section
        style={{
          padding: "36px 32px 24px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 16,
        }}
      >
        <Row style={{ alignItems: "center" }}>
          <Column style={{ width: 160 }}>
            <Badge variant="success" size="md">
              WITH OUR GRATITUDE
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
          {appreciation.title}, {recipientName}!
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          {appreciation.message}
        </Text>
      </Section>

      {/* Impact Numbers */}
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
            gap: 16,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#94A3B8",
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            HackVelocity 2026 Weekend Highlights
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "33%", alignItems: "center", gap: 2 }}>
              <Text style={{ fontSize: 22, fontWeight: 800, color: "#38BDF8" }}>
                {highlightStats.participants}
              </Text>
              <Text style={{ fontSize: 11, color: "#94A3B8", textAlign: "center" }}>Builders</Text>
            </Column>
            <Column style={{ width: "33%", alignItems: "center", gap: 2 }}>
              <Text style={{ fontSize: 22, fontWeight: 800, color: "#34D399" }}>
                {projectsSubmitted}
              </Text>
              <Text style={{ fontSize: 11, color: "#94A3B8", textAlign: "center" }}>Projects Built</Text>
            </Column>
            <Column style={{ width: "33%", alignItems: "center", gap: 2 }}>
              <Text style={{ fontSize: 22, fontWeight: 800, color: "#FBBF24" }}>
                {highlightStats.prizesAwarded}
              </Text>
              <Text style={{ fontSize: 11, color: "#94A3B8", textAlign: "center" }}>Prizes Won</Text>
            </Column>
          </Row>
        </Column>
      </Section>

      {/* Showcase CTA */}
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
          Explore the Project Gallery & Recap
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          All 124 project repositories, demo video pitches, and winning team submissions have been immortalized on our public showcase portal.
        </Text>

        <Row style={{ padding: "16px 0 0 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center", gap: 10 }}>
            <Button
              href={showcaseUrl}
              style={{
                backgroundColor: config.branding.colors.primary,
                color: "#FFFFFF",
                borderRadius: 8,
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Browse 2026 Winner Showcase →
            </Button>
            <Text style={{ fontSize: 12, color: "#94A3B8" }}>
              See you next spring at {config.meta.name} 2027!
            </Text>
          </Column>
        </Row>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
