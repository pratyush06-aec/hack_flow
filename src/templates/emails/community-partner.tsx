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

export interface CommunityPartnerEmailProps {
  config: EventConfig;
  partnerLeadName?: string;
  communityName?: string;
  perksDescription?: string;
  collabUrl?: string;
}

/**
 * Community Partner Outreach Email Template
 * Tailored outreach to grassroots developer communities, clubs, and technical meetups.
 */
export function CommunityPartnerEmail({
  config,
  partnerLeadName = "{{partner_lead_name}}",
  communityName = "SF Developers Guild",
  perksDescription = "Reserved priority tickets for your members, community co-branding on event stages, and a dedicated exhibition booth.",
  collabUrl = "https://hackvelocity2026.dev/community-partner",
}: CommunityPartnerEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Community Partnership: ${communityName} × ${config.meta.name}`}
      previewText={`Join hands to empower developer communities at ${config.meta.name}.`}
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
        subtitle="Community Co-Branding Opportunity"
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
            <Badge variant="warning" size="md">
              COMMUNITY PARTNERSHIP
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
          Partnering with {communityName}
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          Hi {partnerLeadName},
          <LineBreak />
          We have long admired the high-signal technical community you’ve cultivated at {communityName}. We are organizing {config.meta.name} this {config.dates.displayDate} to unite the Bay Area developer ecosystem, and we would love to have {communityName} as an official Community Partner.
        </Text>
      </Section>

      {/* Collaboration Box */}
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
            What We Offer Your Community
          </Text>

          <Text style={{ fontSize: 14, color: "#F8FAFC", lineHeight: 1.5 }}>
            {perksDescription}
          </Text>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Text
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#94A3B8",
              textTransform: "uppercase",
            }}
          >
            What We Ask in Return
          </Text>

          <Text style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.5 }}>
            A shoutout in your newsletter or community Discord and cross-posting our official announcement to give your members first access to hacker registration.
          </Text>
        </Column>
      </Section>

      {/* CTA Section */}
      <Section
        style={{
          padding: "20px 32px 32px 32px",
          backgroundColor: config.branding.colors.surface,
          gap: 14,
        }}
      >
        <Row style={{ padding: "8px 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center", gap: 10 }}>
            <Button
              href={collabUrl}
              style={{
                backgroundColor: config.branding.colors.secondary,
                color: "#FFFFFF",
                borderRadius: 8,
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Confirm Community Partnership →
            </Button>
            <Text style={{ fontSize: 12, color: "#94A3B8" }}>
              Direct questions? Reply to this email or reach us at{" "}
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
