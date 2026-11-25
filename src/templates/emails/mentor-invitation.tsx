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

export interface MentorInvitationEmailProps {
  config: EventConfig;
  mentorName?: string;
  expertiseTrack?: string;
  mentorshipSlots?: string;
  confirmationUrl?: string;
}

/**
 * Mentor Invitation Email Template
 * Outreach for engineering leaders to mentor hackathon teams during technical sprint hours.
 */
export function MentorInvitationEmail({
  config,
  mentorName = "{{mentor_name}}",
  expertiseTrack = "Autonomous Agents & Distributed Systems",
  mentorshipSlots = "Saturday, April 18 (Morning & Afternoon Office Hours)",
  confirmationUrl = "https://hackvelocity2026.dev/mentors/accept",
}: MentorInvitationEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Mentorship Invitation: Empower Builders at ${config.meta.name}`}
      previewText={`Guide emerging engineers at ${config.meta.name} as a domain mentor.`}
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
        subtitle="Mentor & Technical Advisor Invitation"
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
          <Column style={{ width: 180 }}>
            <Badge variant="secondary" size="md">
              MENTORSHIP OPPORTUNITY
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
          Shape the future of engineering, {mentorName}
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          Hackathons are where career-defining breakthroughs happen. At {config.meta.name}, 500+ developers will spend 36 intense hours pushing the boundaries of {expertiseTrack}.
        </Text>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          We would love to invite you to join as a <Span style={{ color: "#2DD4BF", fontWeight: 700 }}>Technical Mentor</Span>. Your real-world guidance can help unblock architectural bottlenecks, prevent dead-ends, and inspire teams to achieve greatness.
        </Text>
      </Section>

      {/* Format Box */}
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
            Mentorship Commitment
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Recommended Availability</Text>
              <Text style={{ fontSize: 13, fontWeight: 700, color: "#2DD4BF" }}>
                2 to 4 Hours Flexible
              </Text>
            </Column>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Primary Office Hours</Text>
              <Text style={{ fontSize: 13, fontWeight: 700, color: "#F8FAFC" }}>
                Saturday, April 18
              </Text>
            </Column>
          </Row>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Text style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.5 }}>
            <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Format:</Span> Mentors rotate across team tables, host 15-minute 1-on-1 desk consultations, or answer questions via dedicated Discord track channels.
          </Text>
        </Column>
      </Section>

      {/* Perks Section */}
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
          What We Offer Our Mentors
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          • Exclusive access to the private Mentor & Speaker Lounge with high-speed Wi-Fi and quiet workspaces.
          <LineBreak />
          • Full VIP catering, barista coffee, and invitation to the private VIP post-hackathon dinner.
          <LineBreak />
          • High-visibility mentor profile on the hackathon website, mobile app, and printed event guides.
        </Text>

        <Row style={{ padding: "16px 0 0 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center" }}>
            <Button
              href={confirmationUrl}
              style={{
                backgroundColor: config.branding.colors.secondary,
                color: "#FFFFFF",
                borderRadius: 8,
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Confirm Mentorship Availability →
            </Button>
          </Column>
        </Row>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
