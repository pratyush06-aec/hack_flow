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
  Html,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { editorialTheme } from "@/themes/editorial-theme";

export interface RegistrationConfirmationEmailProps {
  config: EventConfig;
  participantName?: string;
  registrationId?: string;
  trackTitle?: string;
  submissionDate?: string;
}

/**
 * Registration Confirmation Email Template
 * Editorial Broadsheet Newspaper Format inspired by assets/mail.jpg
 * Built with Swiss Minimalist Design Tokens (Lenbachhaus Reference).
 */
export function RegistrationConfirmationEmail({
  config,
  participantName = "{{participant_name}}",
  registrationId = "{{registration_id}}",
  trackTitle = "Autonomous Agents & Tool-Use",
  submissionDate = "March 28, 2026",
}: RegistrationConfirmationEmailProps) {
  return (
    <Email
      theme={editorialTheme}
      title={`Application Received: ${config.meta.name}`}
      previewText={`We received your application for ${config.meta.name}. Reference: ${registrationId}`}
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
        {/* 1. TOP BROADSHEET MASTHEAD (Mobile & Desktop Optimized) */}
        <Column style={{ alignItems: "center", gap: 8 }}>
          <Heading
            level={2}
            style={{
              fontSize: 26,
              fontWeight: 800,
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontStyle: "italic",
              letterSpacing: -0.5,
              color: "#111111",
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            {config.meta.name}
          </Heading>

          <Html
            html={`<div style="text-align: center;">
              <span style="display: inline-block; border: 1px solid #111111; padding: 3px 8px; font-size: 9px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #111111; margin-right: 8px;">REGISTRATION RECEIVED</span>
              <span style="display: inline-block; border: 1px solid #111111; padding: 3px 8px; font-size: 9px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #C53B2C;">ENTRY LOGGED</span>
            </div>`}
            text="REGISTRATION RECEIVED • ENTRY LOGGED"
          />
        </Column>

        {/* 2. DOUBLE HAIRLINE RULE DIVIDER */}
        <Column style={{ gap: 2 }}>
          <Divider style={{ borderTop: "2px solid #111111" }} />
          <Divider style={{ borderTop: "1px solid #111111" }} />
        </Column>

        {/* 3. DISPLAY HERO HEADLINE (Single line on desktop, cleanly breaks into 2 separate lines on mobile) */}
        <Html
          html={`<h1 style="margin: 0; color: #111111; font-family: 'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif; font-size: 42px; font-weight: 900; line-height: 1.0; letter-spacing: -2px; text-align: center; text-transform: uppercase;">
            <span style="display: inline-block; white-space: nowrap;">APPLICATION</span> <span style="display: inline-block; white-space: nowrap;">RECEIVED!</span>
          </h1>`}
          text="APPLICATION RECEIVED!"
        />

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
          WELCOME, {participantName.toUpperCase()} — SUBMISSION LOGGED
        </Heading>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 5. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 14, alignItems: "start" }}>
          {/* Left Column: Application Details */}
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
              APPLICATION MANIFEST
            </Heading>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              Your application has entered our review queue.
            </Text>
            <Column
              style={{
                backgroundColor: "#F4F4F0",
                padding: [8, 10],
                border: "1px solid #DADADA",
                gap: 4,
              }}
            >
              <Text style={{ fontSize: 9.5, fontWeight: 700, color: "#666666", textTransform: "uppercase" }}>
                APPLICATION REF
              </Text>
              <Text style={{ fontSize: 13, fontWeight: 800, color: "#C53B2C" }}>
                {registrationId}
              </Text>
              <Text style={{ fontSize: 9.5, color: "#666666" }}>
                Submitted: {submissionDate}
              </Text>
            </Column>
          </Column>

          {/* Center Column: Editorial Photography (Luxury Newspaper Reference) */}
          <Column style={{ flex: 1.15, alignItems: "center" }}>
            <Image
              src={{
                src: "/assets/download.jpg",
                width: 190,
                height: 238,
              }}
              alt="Editorial portrait of person holding HackVelocity newspaper in warm cinematic lighting"
              style={{
                width: "100%",
                borderRadius: 0,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Track & Review Expectations */}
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
              EVALUATION PIPELINE
            </Heading>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              Preferred Track: <Span style={{ fontWeight: 700, color: "#111111" }}>{trackTitle}</Span>.
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.55 }}>
              Our review committee evaluates GitHub repos, system architecture proposals, and team depth on a rolling basis. Selection notices dispatch by April 8, 2026.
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
          Thank you for applying to {config.meta.name}. We look forward to reviewing your vision and witnessing what your team builds when the spotlight turns on.
        </Text>

        {/* 7. ACTION BUTTON */}
        <Row style={{ justifyContent: "center", padding: [4, 0, 8, 0] }}>
          <Button
            href={config.meta.websiteUrl}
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
            Explore Event Schedule & Tracks →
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
            Official notification dispatched to {participantName}. Questions? Email{" "}
            <Link href={`mailto:${config.meta.organizerEmail}`} style={{ color: "#111111", textDecoration: "underline" }}>
              {config.meta.organizerEmail}
            </Link>
          </Text>
        </Column>
      </Section>
    </Email>
  );
}
