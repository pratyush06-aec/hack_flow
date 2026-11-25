import {
  Canvas,
  Row,
  Column,
  Heading,
  Text,
  Divider,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";

export interface CountdownGraphicProps {
  config: EventConfig;
  headline?: string;
  subheadline?: string;
  daysRemaining?: number;
  highlightText?: string;
  width?: number;
  height?: number;
}

/**
 * CountdownGraphic: High-impact social countdown and schedule announcement banner.
 */
export function CountdownGraphic({
  config,
  headline = "THE COUNTDOWN IS ON",
  subheadline = "36 Hours of Non-Stop Engineering",
  daysRemaining = 3,
  highlightText = "$50,000+ IN CASH & BOUNTIES",
  width = 1200,
  height = 630,
}: CountdownGraphicProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Canvas
      theme={theme}
      width={width}
      height={height}
      style={{
        backgroundColor: "#0B1120",
        padding: 48,
        justifyContent: "space-between",
        fontFamily: config.branding.fonts.body,
      }}
    >
      {/* Top Banner */}
      <Row style={{ alignItems: "center", justifyContent: "space-between" }}>
        <Column style={{ gap: 4 }}>
          <Text style={{ fontSize: 13, fontWeight: 800, color: "#2DD4BF", letterSpacing: 2 }}>
            {config.meta.name.toUpperCase()} {config.meta.edition}
          </Text>
          <Text style={{ fontSize: 16, fontWeight: 700, color: "#94A3B8" }}>
            {config.dates.displayDate} • {config.location.city}
          </Text>
        </Column>

        <Column
          style={{
            backgroundColor: "#0F172A",
            border: "1px solid #F59E0B",
            borderRadius: 8,
            padding: [6, 14],
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: 800, color: "#F59E0B" }}>
            {highlightText}
          </Text>
        </Column>
      </Row>

      {/* Main Countdown Display */}
      <Row
        style={{
          backgroundColor: "#0F172A",
          border: `1px solid ${config.branding.colors.border}`,
          borderRadius: 16,
          padding: 36,
          alignItems: "center",
          gap: 36,
        }}
      >
        {/* Giant Number Indicator */}
        <Column
          style={{
            width: 150,
            height: 150,
            borderRadius: 16,
            backgroundColor: "rgba(45, 212, 191, 0.1)",
            border: "2px solid #2DD4BF",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Text style={{ fontSize: 56, fontWeight: 900, color: "#2DD4BF" }}>
            {daysRemaining}
          </Text>
          <Text style={{ fontSize: 11, fontWeight: 800, color: "#94A3B8", textTransform: "uppercase" }}>
            DAYS TO GO
          </Text>
        </Column>

        {/* Copy & Details */}
        <Column style={{ flex: 1, gap: 10 }}>
          <Text style={{ fontSize: 13, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
            {headline}
          </Text>

          <Heading
            level={1}
            style={{
              fontSize: 40,
              fontWeight: 900,
              color: "#F8FAFC",
              lineHeight: 1.15,
            }}
          >
            {subheadline}
          </Heading>

          <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 1.5 }}>
            500 builders. 36 hours. 6 competitive tracks. Final registrations and confirmation onboarding close soon.
          </Text>
        </Column>
      </Row>

      {/* Footer */}
      <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />
      <Row
        style={{
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text style={{ fontSize: 12, color: "#64748B" }}>
          Venue: {config.location.venueName} • Check-in: Friday 05:00 PM UTC
        </Text>
        <Text style={{ fontSize: 13, fontWeight: 800, color: "#2DD4BF" }}>
          {config.meta.websiteUrl}
        </Text>
      </Row>
    </Canvas>
  );
}
