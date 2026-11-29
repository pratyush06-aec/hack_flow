import {
  Canvas,
  Row,
  Column,
  Heading,
  Text,
  Span,
  Divider,
  Image,
} from "@hyper-elements/react";
import type { EventConfig, PersonProfile } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";

export interface SpeakerCardGraphicProps {
  config: EventConfig;
  person: PersonProfile;
  roleType?: "judge" | "mentor" | "keynote";
  trackOrTopic?: string;
  width?: number;
  height?: number;
}

/**
 * SpeakerCardGraphic: Official Faculty Announcement Card (PNG & SVG Vector).
 * Directly mirrors the Swiss Minimalist Broadsheet Newspaper format from judge-invitation.tsx
 * and mentor-invitation.tsx:
 * - Pure off-white/monochromatic palette (#FFFFFF, #F4F4F0, #111111, #666666, #DADADA)
 * - Tri-box masthead (Event title, role badges with red accent)
 * - Double hairline rule divider
 * - Bold display headline: "OFFICIAL INVITATION!" / "GUIDE THE BUILDERS!"
 * - Three-column broadsheet layout: Scope & Focus, Editorial Photography, Scoring Rubric / Office Hours
 * - Full-width cursive/editorial summary statement
 * - High-contrast black action CTA
 * - Bottom ticker banner and minimal footer
 */
export function SpeakerCardGraphic({
  config,
  person,
  roleType = "judge",
  trackOrTopic,
  width = 1200,
  height = 630,
}: SpeakerCardGraphicProps) {
  const theme = createEventTheme(config.branding);

  const roleLabel =
    roleType === "judge"
      ? "DISTINGUISHED JUDGE"
      : roleType === "mentor"
      ? "TECHNICAL MENTOR"
      : "KEYNOTE SPEAKER";

  const primaryBadge =
    roleType === "judge"
      ? "FACULTY INVITATION"
      : roleType === "mentor"
      ? "MENTORSHIP OPPORTUNITY"
      : "KEYNOTE ADDRESS";

  const secondaryBadge =
    roleType === "judge"
      ? "HONORARY SEAT"
      : roleType === "mentor"
      ? "TECHNICAL ADVISOR"
      : "DISTINGUISHED GUEST";

  const heroHeadline =
    roleType === "judge"
      ? "OFFICIAL INVITATION!"
      : roleType === "mentor"
      ? "GUIDE THE BUILDERS!"
      : "KEYNOTE ADDRESS!";

  return (
    <Canvas
      theme={theme}
      width={width}
      height={height}
      title={`${config.meta.name} - ${roleLabel} Announcement`}
      style={{
        backgroundColor: "#F4F4F0",
        color: "#111111",
        fontFamily: "'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
        padding: 20,
        gap: 0,
      }}
    >
      {/* Inner White Editorial Broadsheet Card */}
      <Column
        style={{
          width: width - 40,
          height: height - 40,
          backgroundColor: "#FFFFFF",
          border: "1px solid #DADADA",
          padding: [22, 28, 18, 28],
          justifyContent: "space-between",
        }}
      >
        {/* 1. TOP BROADSHEET MASTHEAD */}
        <Column style={{ alignItems: "center", gap: 6, width: "100%" }}>
          <Text
            style={{
              fontSize: 24,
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
          </Text>

          <Row style={{ justifyContent: "center", gap: 10 }}>
            <Column style={{ border: "1px solid #111111", padding: [2, 8] }}>
              <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#111111" }}>
                {primaryBadge}
              </Text>
            </Column>
            <Column style={{ border: "1px solid #111111", padding: [2, 8] }}>
              <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#C53B2C" }}>
                {secondaryBadge}
              </Text>
            </Column>
          </Row>
        </Column>

        {/* 2. DOUBLE HAIRLINE RULE DIVIDER */}
        <Column style={{ gap: 2, width: "100%" }}>
          <Divider style={{ borderTop: "2px solid #111111" }} />
          <Divider style={{ borderTop: "1px solid #111111" }} />
        </Column>

        {/* 3. DISPLAY HERO HEADLINE & SUBTITLE */}
        <Column style={{ alignItems: "center", gap: 3, width: "100%" }}>
          <Heading
            level={1}
            style={{
              fontSize: 42,
              fontWeight: 900,
              letterSpacing: -1.5,
              lineHeight: 0.95,
              textAlign: "center",
              color: "#111111",
              textTransform: "uppercase",
            }}
          >
            {heroHeadline}
          </Heading>

          <Text
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              textAlign: "center",
              color: "#111111",
            }}
          >
            {person.name.toUpperCase()} • {person.title.toUpperCase()} ({person.company.toUpperCase()})
          </Text>
        </Column>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 4. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 16, alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          {/* Left Column: Scope & Focus */}
          <Column style={{ width: "32%", gap: 5 }}>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.3,
              }}
            >
              {roleType === "mentor" ? "MENTORSHIP FOCUS" : "APPOINTMENT SCOPE"}
            </Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
              {roleType === "mentor" ? (
                <>
                  Proudly welcoming <Span style={{ fontWeight: 800, color: "#111111" }}>{person.name}</Span> ({person.company}) to mentor 500+ builders. Your engineering leadership unblocks critical barriers during active sprint hours.
                </>
              ) : (
                <>
                  Honoring <Span style={{ fontWeight: 800, color: "#111111" }}>{person.name}</Span>, representing <Span style={{ fontWeight: 800, color: "#111111" }}>{person.company}</Span>, to evaluate top finalist engineering teams across technical depth and system design.
                </>
              )}
            </Text>
            {trackOrTopic && (
              <Text style={{ fontSize: 9, fontWeight: 700, color: "#8B2500" }}>
                Focus Track: {trackOrTopic}
              </Text>
            )}
          </Column>

          {/* Center Column: Editorial Photography */}
          <Column style={{ width: "32%", alignItems: "center" }}>
            <Image
              src={{
                src: person.avatarUrl && person.avatarUrl.startsWith("data:") ? person.avatarUrl : "/assets/download.jpg",
                width: 320,
                height: 200,
              }}
              alt={`${person.name} - ${roleLabel}`}
              style={{
                width: 250,
                height: 125,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Rubric / Schedule Details */}
          <Column style={{ width: "32%", gap: 3 }}>
            <Text
              style={{
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: "#111111",
                lineHeight: 1.3,
              }}
            >
              {roleType === "mentor" ? "OFFICE HOURS & ADVISORY" : "SCORING RUBRIC"}
            </Text>
            {roleType === "mentor" ? (
              <>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 1-on-1 architecture feedback in Mentor Zone.</Text>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Priority channels on official builder Discord.</Text>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Private faculty lounge and curated meals provided.</Text>
              </>
            ) : (
              <>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
                  1. <Span style={{ fontWeight: 700, color: "#111111" }}>Technical Depth:</Span> Algorithmic rigor & distributed systems.
                </Text>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
                  2. <Span style={{ fontWeight: 700, color: "#111111" }}>Originality:</Span> Novel paradigm & system formulation.
                </Text>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
                  3. <Span style={{ fontWeight: 700, color: "#111111" }}>Polish:</Span> Working live demo in Grand Auditorium.
                </Text>
              </>
            )}
          </Column>
        </Row>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 5. FULL-WIDTH EDITORIAL SUMMARY & ACTION CTA */}
        <Row style={{ alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <Text
            style={{
              fontSize: 9.5,
              lineHeight: 1.4,
              color: "#333333",
              fontStyle: "italic",
              width: "66%",
            }}
          >
            {roleType === "mentor"
              ? '"Your leadership creates ripples that outlast the weekend. Join our faculty and help these ambitious ideas cross the finish line."'
              : '"Your critical evaluation shapes the next generation of builders. We look forward to welcoming you to the jury room."'}
          </Text>

          <Column
            style={{
              backgroundColor: "#111111",
              padding: [8, 16],
              borderRadius: 0,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1.2,
                textTransform: "uppercase",
                color: "#FFFFFF",
              }}
            >
              ACCEPT INVITATION →
            </Text>
          </Column>
        </Row>

        {/* 6. SOLID DARK TICKER BANNER */}
        <Row
          style={{
            backgroundColor: "#111111",
            padding: [6, 14],
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: "#FFFFFF",
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            {person.name.toUpperCase()} ✱ {person.company.toUpperCase()} ✱ {roleLabel} ✱ {config.dates.displayDate.toUpperCase()} ✱ {config.meta.websiteUrl.toUpperCase()}
          </Text>
        </Row>

        {/* 7. MINIMAL EDITORIAL FOOTER */}
        <Row style={{ justifyContent: "space-between", width: "100%", alignItems: "center" }}>
          <Text
            style={{
              fontSize: 8.5,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "#666666",
            }}
          >
            {config.meta.name.toUpperCase()} • {config.location.venueName.toUpperCase()} — {config.location.city.toUpperCase()}
          </Text>
          <Text
            style={{
              fontSize: 8.5,
              color: "#888888",
            }}
          >
            Official Faculty Announcement • © 2026 {config.meta.name} Foundation. All rights reserved.
          </Text>
        </Row>
      </Column>
    </Canvas>
  );
}
