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

export interface JudgeInvitationEmailProps {
  config: EventConfig;
  judgeName?: string;
  companyOrAffiliation?: string;
  invitationReason?: string;
  judgingDate?: string;
  timeCommitment?: string;
  confirmationUrl?: string;
}

/**
 * Judge Invitation Email Template
 * Formal invitation highlighting evaluation criteria, event scale, and judging logistics.
 */
export function JudgeInvitationEmail({
  config,
  judgeName = "{{judge_name}}",
  companyOrAffiliation = "Synthetix AI",
  invitationReason = "your distinguished leadership and pioneering research in distributed neural architectures",
  judgingDate = "Sunday, April 19, 2026",
  timeCommitment = "11:00 AM – 3:30 PM UTC (Approx. 4.5 hours)",
  confirmationUrl = "https://hackvelocity2026.dev/judges/accept",
}: JudgeInvitationEmailProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Email
      theme={theme}
      title={`Invitation to Judge: ${config.meta.name}`}
      previewText={`Honored invitation: join the distinguished judging panel for ${config.meta.name}.`}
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
        subtitle="Distinguished Judge Invitation"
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
            <Badge variant="primary" size="md">
              OFFICIAL INVITATION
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
          Dear {judgeName}{companyOrAffiliation ? ` (${companyOrAffiliation})` : ""},
        </Heading>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          On behalf of the {config.meta.name} organizing committee, it is an honor to invite you to serve on our distinguished panel of judges for this year's hackathon.
        </Text>

        <Text
          style={{
            fontSize: 15,
            color: "#CBD5E1",
            lineHeight: 1.6,
          }}
        >
          Given {invitationReason}, your expert perspective would be invaluable in evaluating the next generation of autonomous AI and distributed systems created by over 500 competitive engineers.
        </Text>
      </Section>

      {/* Judging Details Box */}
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
            Judging Engagement Details
          </Text>

          <Row style={{ alignItems: "center" }}>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Judging Date</Text>
              <Text style={{ fontSize: 14, fontWeight: 700, color: "#F8FAFC" }}>
                {judgingDate}
              </Text>
            </Column>
            <Column style={{ width: "50%", gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Time Commitment</Text>
              <Text style={{ fontSize: 13, fontWeight: 700, color: "#38BDF8" }}>
                {timeCommitment}
              </Text>
            </Column>
          </Row>

          <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />

          <Row style={{ alignItems: "center" }}>
            <Column style={{ gap: 4 }}>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Location & Format</Text>
              <Text style={{ fontSize: 13, fontWeight: 600, color: "#F8FAFC" }}>
                {config.location.venueName} (In-Person Exhibition Hall) or Private Remote Stream
              </Text>
            </Column>
          </Row>
        </Column>
      </Section>

      {/* Judging Criteria */}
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
          Core Evaluation Criteria
        </Heading>

        <Text style={{ fontSize: 14, color: "#CBD5E1", lineHeight: 1.6 }}>
          1. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Technical Depth (35%):</Span> Complexity, systems elegance, architectural resilience, and code quality.
          <LineBreak />
          2. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Originality & Innovation (25%):</Span> Novel approaches to autonomous tool-use and decentralized infrastructure.
          <LineBreak />
          3. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Execution & Usability (25%):</Span> Working demo, functional reliability, and interface polish.
          <LineBreak />
          4. <Span style={{ color: "#F8FAFC", fontWeight: 600 }}>Impact & Scalability (15%):</Span> Potential for open-source adoption or venture growth.
        </Text>

        <Row style={{ padding: "16px 0 0 0", justifyContent: "center" }}>
          <Column style={{ alignItems: "center", gap: 10 }}>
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
              Accept Judging Invitation →
            </Button>
            <Text style={{ fontSize: 12, color: "#94A3B8" }}>
              Unable to attend? Please{" "}
              <Link href={`mailto:${config.meta.organizerEmail}`} style={{ color: "#60A5FA" }}>
                let us know or recommend a colleague
              </Link>
            </Text>
          </Column>
        </Row>
      </Section>

      <EventFooter meta={config.meta} />
    </Email>
  );
}
