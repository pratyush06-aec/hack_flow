import {
  Canvas,
  Row,
  Column,
  Heading,
  Text,
  Divider,
  Image,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";

export interface CountdownGraphicProps {
  config: EventConfig;
  headline?: string;
  subheadline?: string;
  daysRemaining?: number;
  highlightText?: string;
  reportingTime?: string;
  width?: number;
  height?: number;
}

/**
 * CountdownGraphic: Official 24-Hour Final Countdown Announcement Card (PNG & SVG Vector).
 * Directly mirrors the Swiss Minimalist Broadsheet Newspaper format from event-reminder.tsx:
 * - Pure off-white/monochromatic palette (#FFFFFF, #F4F4F0, #111111, #666666, #DADADA)
 * - Tri-box masthead (Event title, STARTS IN 24 HOURS, FINAL COUNTDOWN)
 * - Double hairline rule divider
 * - Bold display headline: "24 HOURS TO GO!"
 * - Three-column broadsheet layout: Schedule Highlights, Crowd Photography, Packing Checklist
 * - Full-width cursive/editorial summary statement
 * - High-contrast black action CTA
 * - Bottom ticker banner and minimal footer
 */
export function CountdownGraphic({
  config,
  headline = "24 HOURS TO GO!",
  subheadline = "READY YOUR REPOS • REPORTING: FRIDAY 05:00 PM UTC",
  daysRemaining = 1,
  highlightText = "STARTS IN 24 HOURS",
  reportingTime = "Friday 05:00 PM UTC",
  width = 1200,
  height = 630,
}: CountdownGraphicProps) {
  const theme = createEventTheme(config.branding);

  const countdownHeadline =
    daysRemaining === 1 ? "24 HOURS TO GO!" : `${daysRemaining} DAYS TO GO!`;

  const countdownBadge =
    daysRemaining === 1 ? "STARTS IN 24 HOURS" : `${daysRemaining} DAYS REMAINING`;

  return (
    <Canvas
      theme={theme}
      width={width}
      height={height}
      title={`${config.meta.name} - Final Countdown Announcement`}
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
                {highlightText || countdownBadge}
              </Text>
            </Column>
            <Column style={{ border: "1px solid #111111", padding: [2, 8] }}>
              <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#C53B2C" }}>
                FINAL COUNTDOWN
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
            {headline || countdownHeadline}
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
            {subheadline || `READY YOUR REPOS • REPORTING: ${reportingTime.toUpperCase()}`}
          </Text>
        </Column>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 4. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 16, alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          {/* Left Column: Schedule Highlights */}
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
              SCHEDULE HIGHLIGHTS
            </Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 05:00 PM — Doors & Hacker Check-in</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 07:00 PM — Opening Keynote & Tracks</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 09:00 PM — Hacking Timer Commences</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• 11:00 PM — Systems Workshop Lab</Text>
          </Column>

          {/* Center Column: Crowd Spotlight Photography */}
          <Column style={{ width: "32%", alignItems: "center" }}>
            <Image
              src={{
                src: "/assets/selection.jpg",
                width: 320,
                height: 200,
              }}
              alt="Densely packed crowd in dramatic spotlight illuminating selected hackers"
              style={{
                width: 250,
                height: 125,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Packing Checklist */}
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
              WHAT TO PACK IN YOUR BAG
            </Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Laptop, chargers & hardware devkits</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Government photo ID & attendee badge</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Sleeping bag, jacket & water bottle</Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>• Devpost team submission credentials</Text>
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
            "Over 500 builders arrive tomorrow at {config.location.venueName}. Prepare your dev stack and get ready for 36 hours of focused creation."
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
              VIEW VENUE & SCHEDULE GUIDE →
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
            24 HOURS REMAINING ✱ 500 BUILDERS ✱ 36 HOURS NON-STOP ✱ {config.location.venueName.toUpperCase()} ✱ {config.meta.websiteUrl.toUpperCase()}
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
            Official 24-Hour Event Countdown • © 2026 {config.meta.name} Foundation. All rights reserved.
          </Text>
        </Row>
      </Column>
    </Canvas>
  );
}
