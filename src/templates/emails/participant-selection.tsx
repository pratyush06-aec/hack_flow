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
 * Personalized acceptance notice with team details, venue logistics, and RSVP call to action.
 */
export function ParticipantSelectionEmail({
  config,
  participantName = "{{participant_name}}",
  teamName = "{{team_name}}",
  teamId = "{{team_id}}",
  confirmationDeadline = "April 10, 2026 at 11:59 PM UTC",
  confirmationUrl = "https://hackvelocity2026.dev/confirm",
  onboardingUrl = "https://hackvelocity2026.dev/onboarding",
}: ParticipantSelectionEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Congratulations! Your team has been selected for ${config.meta.name}`}
      previewText={`You're in! Congratulations ${teamName}, your team is selected for ${config.meta.name}.`}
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
        subtitle="Official Selection Announcement"
        backgroundColor={config.branding.colors.surface}
        borderColor={config.branding.colors.border}
      />

      {/* Hero Announcement */}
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
              SELECTION CONFIRMED
            </Badge>
          </Column>
        </Row>

        <Heading
          level={2}
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.25,
          }}
        >
          Congratulations, {participantName}! You're invited to {config.meta.name}.
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          Out of hundreds of competitive applications, the review committee was blown away by your proposal. We are thrilled to formally invite you and your team to compete in person at {config.meta.name} this {config.dates.displayDate}.
        </Text>
      </Section>

      {/* Team Details Box */}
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
            Confirmed Team Credentials
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Team Name</Text>
              <Text style={{ fontSize: 16, fontWeight: 700, color: "#F8FAFC" }}>
                {teamName}
              </Text>
            </Column>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Team Identifier</Text>
              <Text style={{ fontSize: 16, fontWeight: 700, color: "#38BDF8" }}>
                {teamId}
              </Text>
            </Column>
          </Row>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Event Dates</Text>
              <Text style={{ fontSize: 14, fontWeight: 600, color: "#F8FAFC" }}>
                {config.dates.displayDate}
              </Text>
            </Column>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Venue</Text>
              <Text style={{ fontSize: 14, fontWeight: 600, color: "#F8FAFC" }}>
                {config.location.venueName}, {config.location.city}
              </Text>
            </Column>
          </Row>
        </Column>
      </Section>

      {/* Required Next Steps */}
      <Section
        style={{
          padding: "24px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 16,
        }}
      >
        <Heading
          level={3}
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#F8FAFC",
          }}
        >
          Mandatory Confirmation Required
        </Heading>

        <Text
          style={{
            fontSize: 14,
            color: "#CBD5E1",
            lineHeight: 1.5,
          }}
        >
          Due to venue capacity, all selected teams must confirm attendance before{" "}
          <Span style={{ color: "#F59E0B", fontWeight: 700 }}>{confirmationDeadline}</Span>. Slots that are not confirmed by this date will be automatically offered to teams on our waitlist.
        </Text>

        <Row style={{ padding: "8px 0", justifyContent: "center" }}>
          <Column style={{ width: "100%", alignItems: "center", gap: 12 }}>
            <Button
              href={confirmationUrl}
              style={{
                backgroundColor: config.branding.colors.primary,
                color: "#FFFFFF",
                borderRadius: 8,
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Confirm Team Attendance →
            </Button>
            <Text style={{ fontSize: 12, color: "#94A3B8" }}>
              Need to modify team roster?{" "}
              <Link href={onboardingUrl} style={{ color: "#60A5FA" }}>
                Visit Team Dashboard
              </Link>
            </Text>
          </Column>
        </Row>
      </Section>

      {/* Event Details and Perks */}
      <Section
        style={{
          padding: "24px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 12,
        }}
      >
        <Text
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#94A3B8",
            textTransform: "uppercase",
          }}
        >
          What We Provide for You:
        </Text>
        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          • Complete catering: 6 gourmet meals, midnight snacks, and artisan coffee.
          <LineBreak />
          • Direct mentorship from industry leaders at Synthetix AI, HyperScale Cloud & Frontier Ventures.
          <LineBreak />
          • Access to hardware lab (ESP32, Raspberry Pi 5, Edge TPU devkits).
          <LineBreak />
          • Over $25,000 in cash bounties and grand champion prizes.
        </Text>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
