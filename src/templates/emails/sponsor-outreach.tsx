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

export interface SponsorOutreachEmailProps {
  config: EventConfig;
  contactName?: string;
  companyName?: string;
  brochureUrl?: string;
  calendarUrl?: string;
}

/**
 * Sponsor Outreach Email Template
 * High-impact institutional outreach presenting hackathon scale, audience metrics, and tier packages.
 */
export function SponsorOutreachEmail({
  config,
  contactName = "{{contact_name}}",
  companyName = "{{company_name}}",
  brochureUrl = "https://hackvelocity2026.dev/documents/sponsorship-brochure.pdf",
  calendarUrl = "https://hackvelocity2026.dev/sponsor-call",
}: SponsorOutreachEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Partnering with ${config.meta.name}: Empowering 500+ Elite Builders`}
      previewText={`Explore strategic sponsorship & developer engagement opportunities at ${config.meta.name}.`}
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
        subtitle="Strategic Sponsorship Proposal"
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
              STRATEGIC PARTNERSHIP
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
          Accelerating Developer Adoption with {companyName}
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          Hi {contactName},
          <LineBreak />
          {config.meta.name} is gathering 500+ of the most driven engineers, researchers, and technical founders in San Francisco this {config.dates.displayDate}. We are reaching out because {companyName}'s developer tools and infrastructure are a natural catalyst for the autonomous agent and distributed systems projects our hackers will build.
        </Text>
      </Section>

      {/* Metrics Banner */}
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
            Expected Event Scale & Demographics
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "33%", alignItems: "center", gap: 2 }}>
              <Text style={{ fontSize: 22, fontWeight: 800, color: "#38BDF8" }}>500+</Text>
              <Text style={{ fontSize: 11, color: "#94A3B8", textAlign: "center" }}>In-Person Hackers</Text>
            </Column>
            <Column style={{ width: "33%", alignItems: "center", gap: 2 }}>
              <Text style={{ fontSize: 22, fontWeight: 800, color: "#34D399" }}>$25k+</Text>
              <Text style={{ fontSize: 11, color: "#94A3B8", textAlign: "center" }}>Prize Bounties</Text>
            </Column>
            <Column style={{ width: "33%", alignItems: "center", gap: 2 }}>
              <Text style={{ fontSize: 22, fontWeight: 800, color: "#FBBF24" }}>36 Hrs</Text>
              <Text style={{ fontSize: 11, color: "#94A3B8", textAlign: "center" }}>Intense Hacking</Text>
            </Column>
          </Row>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Text style={{ fontSize: 12, color: "#94A3B8", textAlign: "center", lineHeight: 1.4 }}>
            72% Senior developers & graduate engineers • 50+ Top tech universities represented
          </Text>
        </Column>
      </Section>

      {/* Value Pillars */}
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
          High-Yield Sponsorship Deliverables
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          1. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>API & Product Adoption:</Span> Put your SDKs directly into developers' hands with a dedicated sponsor bounty track.
          <LineBreak />
          2. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Targeted Technical Recruiting:</Span> Receive resume books, conduct on-site interviews, and interact with pre-vetted engineers.
          <LineBreak />
          3. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Keynote & Workshop Stage:</Span> Showcase your platform in a 45-minute live technical workshop.
        </Text>

        <Row style={{ padding: "20px 0 0 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center", gap: 12 }}>
            <Button
              href={calendarUrl}
              style={{
                backgroundColor: config.branding.colors.primary,
                color: "#FFFFFF",
                borderRadius: 8,
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Schedule 15-Min Partnership Call →
            </Button>
            <Text style={{ fontSize: 13, color: "#94A3B8" }}>
              Or download the full{" "}
              <Link href={brochureUrl} style={{ color: "#60A5FA", textDecoration: "underline" }}>
                Sponsorship Brochure Deck (PDF)
              </Link>
            </Text>
          </Column>
        </Row>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
