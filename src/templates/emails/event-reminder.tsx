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

export interface EventReminderEmailProps {
  config: EventConfig;
  participantName?: string;
  teamName?: string;
  hoursRemaining?: number;
  reportingTime?: string;
}

/**
 * Event Reminder Email Template
 * 24h / 48h final countdown reminder with schedule highlights, reporting instructions, and packing checklist.
 */
export function EventReminderEmail({
  config,
  participantName = "{{participant_name}}",
  teamName = "{{team_name}}",
  hoursRemaining = 24,
  reportingTime = "Friday at 09:00 AM",
}: EventReminderEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Reminder: ${config.meta.name} starts in ${hoursRemaining} hours!`}
      previewText={`Get ready! ${config.meta.name} kicks off in ${hoursRemaining} hours. Reporting time: ${reportingTime}.`}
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
        subtitle="Final Event Countdown"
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
            <Badge variant="primary" size="md">
              {`STARTS IN ${hoursRemaining} HOURS`}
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
          The countdown is on, {participantName}!
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          {config.meta.name} begins tomorrow! Team <Span style={{ color: "#38BDF8", fontWeight: 700 }}>{teamName}</Span> should report to {config.location.venueName} promptly on <Span style={{ color: "#F8FAFC", fontWeight: 700 }}>{reportingTime}</Span>.
        </Text>
      </Section>

      {/* Reporting Logistics Box */}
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
            Arrival & Reporting Details
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Check-in Starts</Text>
              <Text style={{ fontSize: 14, fontWeight: 700, color: "#38BDF8" }}>
                {reportingTime}
              </Text>
            </Column>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Opening Ceremony</Text>
              <Text style={{ fontSize: 14, fontWeight: 700, color: "#F8FAFC" }}>
                11:00 AM Sharp
              </Text>
            </Column>
          </Row>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Row style={{ alignItems: "center" }}>
            <Column style={{ gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Venue Address</Text>
              <Text style={{ fontSize: 14, fontWeight: 600, color: "#F8FAFC" }}>
                {config.location.venueName} — {config.location.address}, {config.location.city}
              </Text>
            </Column>
          </Row>
        </Column>
      </Section>

      {/* Essential Checklist */}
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
          What to Pack in Your Bag
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          ✓ Government photo ID (required for physical security check-in).
          <LineBreak />
          ✓ Laptop, chargers, power extensions, and testing hardware.
          <LineBreak />
          ✓ Comfortable clothing and light jacket (auditoriums get chilly).
          <LineBreak />
          ✓ Reusable water bottle and personal toiletries.
        </Text>

        <Row style={{ padding: "16px 0 0 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center" }}>
            <Button
              href={config.meta.websiteUrl}
              style={{
                backgroundColor: config.branding.colors.primary,
                color: "#FFFFFF",
                borderRadius: 8,
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              View Full Weekend Schedule →
            </Button>
          </Column>
        </Row>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
