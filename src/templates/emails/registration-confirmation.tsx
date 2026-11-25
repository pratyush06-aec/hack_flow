import React from "react";
import {
  Email,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Span,
  Divider,
  LineBreak,
  Link,
} from "@hyper-elements/react";
import { EventHeader, EventFooter, Badge } from "@/components/common";
import { createEventTheme } from "@/themes/event-theme";
import type { EventConfig } from "@/config/types";

export interface RegistrationConfirmationEmailProps {
  config: EventConfig;
  participantName?: string;
  registrationId?: string;
  trackTitle?: string;
  submissionDate?: string;
}

/**
 * Registration Confirmation Email Template
 * Sent immediately after participant or team submits application.
 */
export function RegistrationConfirmationEmail({
  config,
  participantName = "{{participant_name}}",
  registrationId = "{{registration_id}}",
  trackTitle = "Autonomous Agents & Tool-Use",
  submissionDate = "March 28, 2026",
}: RegistrationConfirmationEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Application Received: ${config.meta.name}`}
      previewText={`We received your application for ${config.meta.name}. Reference: ${registrationId}`}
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
        subtitle="Application Acknowledgement"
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
          <Column style={{ width: 170 }}>
            <Badge variant="info" size="md">
              REGISTRATION RECEIVED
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
          We've received your application, {participantName}!
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          Thank you for applying to {config.meta.name}. Your submission has been logged into our admissions review system. Our technical review committee is currently reviewing applications on a rolling basis.
        </Text>
      </Section>

      {/* Submission Receipt Box */}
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
            Application Summary
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Application ID</Text>
              <Text style={{ fontSize: 15, fontWeight: 700, color: "#38BDF8" }}>
                {registrationId}
              </Text>
            </Column>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Date Submitted</Text>
              <Text style={{ fontSize: 14, fontWeight: 600, color: "#F8FAFC" }}>
                {submissionDate}
              </Text>
            </Column>
          </Row>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Row style={{ alignItems: "center" }}>
            <Column style={{ gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Preferred Track</Text>
              <Text style={{ fontSize: 14, fontWeight: 600, color: "#F8FAFC" }}>
                {trackTitle}
              </Text>
            </Column>
          </Row>
        </Column>
      </Section>

      {/* Timeline Section */}
      <Section
        style={{
          padding: "20px 32px 32px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 16,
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
          What to Expect Next
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          1. <Span style={{ color: "#38BDF8", fontWeight: 600 }}>Review Window:</Span> Reviewers evaluate project proposals, GitHub profiles, and architectural intent.
          <LineBreak />
          2. <Span style={{ color: "#38BDF8", fontWeight: 600 }}>Selection Decisions:</Span> Team invitations and waitlist notices will be dispatched on or before April 8, 2026.
          <LineBreak />
          3. <Span style={{ color: "#38BDF8", fontWeight: 600 }}>Preparation:</Span> In the meantime, join our community Discord to connect with fellow hackers and participate in pre-event AMAs.
        </Text>

        <Row style={{ padding: "12px 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center" }}>
            <Text style={{ fontSize: 13, color: "#94A3B8" }}>
              Questions about your registration? Email our admissions team at{" "}
              <Link href={`mailto:${config.meta.organizerEmail}`} style={{ color: "#60A5FA" }}>
                {config.meta.organizerEmail}
              </Link>
            </Text>
          </Column>
        </Row>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
