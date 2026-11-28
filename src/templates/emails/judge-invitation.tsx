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
  Image,
  Link,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { editorialTheme } from "@/themes/editorial-theme";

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
 * Editorial Broadsheet Newspaper Format inspired by assets/mail.jpg
 * Built with Swiss Minimalist Design Tokens (Lenbachhaus Reference).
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
  return (
    <Email
      theme={editorialTheme}
      title={`Invitation to Judge: ${config.meta.name}`}
      previewText={`Honored invitation: join the distinguished judging panel for ${config.meta.name}.`}
      style={{
        backgroundColor: "#F4F4F0",
        color: "#111111",
        fontFamily: "'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <Section
        style={{
          padding: [32, 28, 24, 28],
          backgroundColor: "#FFFFFF",
          gap: 16,
          border: "1px solid #DADADA",
        }}
      >
        {/* 1. TOP BROADSHEET MASTHEAD */}
        <Row style={{ alignItems: "center" }}>
          <Column
            style={{
              width: 140,
              border: "1px solid #111111",
              padding: [6, 8],
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: 1.5,
                textAlign: "center",
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.2,
              }}
            >
              FACULTY INVITATION
            </Text>
          </Column>

          <Column style={{ flex: 1, alignItems: "center" }}>
            <Heading
              level={2}
              style={{
                fontSize: 22,
                fontWeight: 800,
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                letterSpacing: -0.5,
                color: "#111111",
                textAlign: "center",
                lineHeight: 1.0,
              }}
            >
              {config.meta.name}
            </Heading>
          </Column>

          <Column
            style={{
              width: 140,
              border: "1px solid #111111",
              padding: [6, 8],
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: 1.5,
                textAlign: "center",
                textTransform: "uppercase",
                color: "#C53B2C",
                lineHeight: 1.2,
              }}
            >
              HONORARY SEAT
            </Text>
          </Column>
        </Row>

        {/* 2. DOUBLE HAIRLINE RULE DIVIDER */}
        <Column style={{ gap: 2 }}>
          <Divider style={{ borderTop: "2px solid #111111" }} />
          <Divider style={{ borderTop: "1px solid #111111" }} />
        </Column>

        {/* 3. DISPLAY HERO HEADLINE */}
        <Heading
          level={1}
          style={{
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: -2,
            lineHeight: 0.95,
            textAlign: "center",
            color: "#111111",
            textTransform: "uppercase",
          }}
        >
          OFFICIAL INVITATION!
        </Heading>

        {/* 4. SUBTITLE */}
        <Heading
          level={2}
          style={{
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            textAlign: "center",
            color: "#111111",
            lineHeight: 1.2,
          }}
        >
          {judgeName.toUpperCase()} • DISTINGUISHED JUDGE PANEL
        </Heading>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 5. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 14, alignItems: "start" }}>
          {/* Left Column: Role Details */}
          <Column style={{ flex: 1, gap: 8 }}>
            <Heading
              level={3}
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.3,
              }}
            >
              APPOINTMENT SCOPE
            </Heading>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              On behalf of the organizing committee, we are honored to invite you, representing <Span style={{ fontWeight: 700, color: "#111111" }}>{companyOrAffiliation}</Span>, to evaluate top finalist engineering teams.
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              Recognizing {invitationReason}.
            </Text>
          </Column>

          {/* Center Column: Editorial Photography */}
          <Column style={{ flex: 1.15, alignItems: "center" }}>
            <Image
              src={{
                src: "/assets/selection.jpg",
                width: 190,
                height: 245,
              }}
              alt="Distinguished judge evaluation"
              style={{
                width: "100%",
                borderRadius: 0,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Evaluation Criteria */}
          <Column style={{ flex: 1, gap: 8 }}>
            <Heading
              level={3}
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.3,
              }}
            >
              SCORING RUBRIC
            </Heading>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              1. <Span style={{ fontWeight: 700, color: "#111111" }}>Technical Depth:</Span> Architectural rigor, code quality, algorithm complexity.
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              2. <Span style={{ fontWeight: 700, color: "#111111" }}>Originality:</Span> Novel paradigm, fresh insight.
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              3. <Span style={{ fontWeight: 700, color: "#111111" }}>Execution & Polish:</Span> Working live demonstration.
            </Text>
            <Text style={{ fontSize: 10, color: "#666666" }}>
              Date: {judgingDate} ({timeCommitment})
            </Text>
          </Column>
        </Row>

        {/* Thin Divider */}
        <Divider style={{ borderTop: "1px solid #E5E5E0" }} />

        {/* 6. FULL-WIDTH EDITORIAL SUMMARY */}
        <Text
          style={{
            fontSize: 11.5,
            lineHeight: 1.6,
            color: "#222222",
            textAlign: "center",
            fontStyle: "italic",
          }}
        >
          Your critical evaluation shapes the next generation of builders. We look forward to welcoming you to the jury room at {config.location.venueName}.
        </Text>

        {/* 7. ACTION BUTTON */}
        <Row style={{ justifyContent: "center", padding: [4, 0, 8, 0] }}>
          <Button
            href={confirmationUrl}
            style={{
              backgroundColor: "#111111",
              color: "#FFFFFF",
              padding: [12, 32],
              borderRadius: 0,
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            Accept Judging Invitation →
          </Button>
        </Row>

        {/* 8. SOLID DARK BANNER / TICKER (Official Social Links) */}
        <Column
          style={{
            backgroundColor: "#111111",
            padding: [12, 16],
            gap: 0,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: "#FFFFFF",
              textAlign: "center",
              textTransform: "uppercase",
              lineHeight: 1.3,
            }}
          >
            <Link href={config.meta.websiteUrl} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              WEBSITE
            </Link>
            {" ✱ "}
            <Link href={config.meta.socialLinks.discord || "#"} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              DISCORD
            </Link>
            {" ✱ "}
            <Link href={config.meta.socialLinks.twitter || "#"} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              TWITTER / X
            </Link>
            {" ✱ "}
            <Link href={config.meta.socialLinks.github || "#"} style={{ color: "#FFFFFF", textDecoration: "none" }}>
              GITHUB
            </Link>
          </Text>
        </Column>

        {/* 9. MINIMAL EDITORIAL FOOTER */}
        <Column style={{ gap: 6, alignItems: "center", padding: [8, 0, 0, 0] }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#666666",
              textAlign: "center",
            }}
          >
            {config.meta.name.toUpperCase()} • {config.location.venueName.toUpperCase()} — {config.location.city.toUpperCase()}
          </Text>
          <Text
            style={{
              fontSize: 9.5,
              color: "#888888",
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            Judge accreditation issued to {judgeName}. Contact: {config.meta.organizerEmail}
          </Text>
        </Column>
      </Section>
    </Email>
  );
}
