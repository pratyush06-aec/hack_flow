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
import type { EventConfig, Sponsor } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";

export interface SponsorGraphicProps {
  config: EventConfig;
  sponsor: Sponsor;
  customAppreciation?: string;
  width?: number;
  height?: number;
}

/**
 * SponsorGraphic: Official Strategic Partner Announcement Card (PNG & SVG Vector).
 * Directly mirrors the Swiss Minimalist Broadsheet Newspaper format from sponsor-outreach.tsx:
 * - Pure off-white/monochromatic palette (#FFFFFF, #F4F4F0, #111111, #666666, #DADADA)
 * - Tri-box masthead (Event title, STRATEGIC PARTNERSHIP, TIER BADGE)
 * - Double hairline rule divider
 * - Bold display headline: "POWER INNOVATION!"
 * - Three-column broadsheet layout: Audience Impact, Editorial Photography, Strategic Packages
 * - Full-width cursive/editorial summary statement
 * - High-contrast black action CTA
 * - Bottom ticker banner and minimal footer
 */
export function SponsorGraphic({
  config,
  sponsor,
  customAppreciation,
  width = 1200,
  height = 630,
}: SponsorGraphicProps) {
  const theme = createEventTheme(config.branding);
  const tierName = sponsor.tier.toUpperCase() + " PARTNER";

  return (
    <Canvas
      theme={theme}
      width={width}
      height={height}
      title={`${config.meta.name} - ${sponsor.name} Partnership Announcement`}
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
                STRATEGIC PARTNERSHIP
              </Text>
            </Column>
            <Column style={{ border: "1px solid #111111", padding: [2, 8] }}>
              <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#C53B2C" }}>
                {sponsor.tier.toUpperCase()} TIER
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
            POWER INNOVATION!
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
            {sponsor.name.toUpperCase()} × {config.meta.name.toUpperCase()} ({tierName})
          </Text>
        </Column>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 4. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 16, alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          {/* Left Column: Audience Impact */}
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
              AUDIENCE IMPACT
            </Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 500+ Handpicked Engineers & Researchers</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 120+ High-Performance Projects Launched</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 72% Senior & Graduate Level Developers</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
              Direct developer adoption for <Span style={{ fontWeight: 800, color: "#111111" }}>{sponsor.name}</Span> APIs.
            </Text>
          </Column>

          {/* Center Column: Editorial Photography */}
          <Column style={{ width: "32%", alignItems: "center" }}>
            <Image
              src={{
                src: "/assets/download.jpg",
                width: 320,
                height: 200,
              }}
              alt={`${sponsor.name} - ${tierName}`}
              style={{
                width: 250,
                height: 125,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Strategic Deliverables */}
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
              STRATEGIC PACKAGES
            </Text>
            {sponsor.deliverables && sponsor.deliverables.length > 0 ? (
              sponsor.deliverables.slice(0, 3).map((d, idx) => (
                <Text key={idx} style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• {d}</Text>
              ))
            ) : (
              <>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Dedicated Track Bounty & Keynote Stage</Text>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Direct API & DevKit Hacker Adoption</Text>
                <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Full Opt-In Resume Book & Hiring Desk</Text>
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
            {customAppreciation ||
              `"Put your tools and platform directly into the hands of the most prolific creators in the ecosystem. Proudly presenting ${sponsor.name} as an official ${sponsor.tier} partner."`}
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
              EXPLORE PARTNERSHIP TIERS →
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
            {sponsor.name.toUpperCase()} ✱ {tierName} ✱ 500 BUILDERS ✱ {config.dates.displayDate.toUpperCase()} ✱ {sponsor.websiteUrl ? sponsor.websiteUrl.toUpperCase() : config.meta.websiteUrl.toUpperCase()}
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
            Official Partner Announcement • © 2026 {config.meta.name} Foundation. All rights reserved.
          </Text>
        </Row>
      </Column>
    </Canvas>
  );
}
