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

export interface WaitlistEmailProps {
  config: EventConfig;
  participantName?: string;
  applicationId?: string;
}

/**
 * Waitlist / Non-Selection Email Template
 * Respectful status notification explaining the waitlist release process and community avenues.
 */
export function WaitlistEmail({
  config,
  participantName = "{{participant_name}}",
  applicationId = "{{application_id}}",
}: WaitlistEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Update regarding your application to ${config.meta.name}`}
      previewText={`Application status update for ${config.meta.name}. Reference: ${applicationId}`}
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
        subtitle="Admissions Status Update"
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
          <Column style={{ width: 140 }}>
            <Badge variant="warning" size="md">
              WAITLIST STATUS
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
          An update on your {config.meta.name} application
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          Dear {participantName},
          <LineBreak />
          Thank you for taking the time to apply to {config.meta.name}. This year we received over 1,400 applications for only 500 in-person hacking desks. Because of physical venue safety constraints, we are unfortunately unable to offer your team immediate admission at this time.
        </Text>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          However, your submission has been placed on our <Span style={{ color: "#FBBF24", fontWeight: 700 }}>Priority Waitlist</Span> (Application Ref: <Span style={{ color: "#38BDF8", fontWeight: 700 }}>{applicationId}</Span>).
        </Text>
      </Section>

      {/* How Waitlist Works */}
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
              fontSize: 13,
              fontWeight: 700,
              color: "#F8FAFC",
            }}
          >
            How the Waitlist Promotion Works
          </Text>

          <Text style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.5 }}>
            Selected teams have until April 10, 2026 to confirm their attendance. As slots become available due to travel changes or declines, we immediately release seats to waitlisted builders in ranked order.
          </Text>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Text style={{ fontSize: 12, color: "#CBD5E1" }}>
            Final waitlist promotions will conclude on <Span style={{ color: "#FBBF24", fontWeight: 600 }}>April 12, 2026</Span>. If promoted, you will receive an immediate SMS and email notification.
          </Text>
        </Column>
      </Section>

      {/* Alternative Opportunities */}
      <Section
        style={{
          padding: "20px 32px 32px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 12,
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
          Ways to Stay Involved
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          • <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Live Keynote Stream:</Span> Opening speeches, sponsor workshops, and closing winner demos will be broadcast live.
          <LineBreak />
          • <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Developer Community:</Span> You are warmly invited to participate in our open Discord developer ecosystem and attend virtual partner workshops.
        </Text>

        <Text style={{ fontSize: 13, color: "#94A3B8" }}>
          We deeply respect the passion in your application and look forward to seeing what you build next.
        </Text>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
