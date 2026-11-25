import {
  Canvas,
  Row,
  Column,
  Heading,
  Text,
  Image,
  Divider,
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
 * SponsorGraphic: Co-branded announcement card acknowledging confirmed sponsors and partners.
 */
export function SponsorGraphic({
  config,
  sponsor,
  customAppreciation,
  width = 1200,
  height = 630,
}: SponsorGraphicProps) {
  const theme = createEventTheme(config.branding);

  const tierColors: Record<string, string> = {
    title: "#2DD4BF",
    platinum: "#38BDF8",
    gold: "#F59E0B",
    silver: "#94A3B8",
    community: "#A855F7",
  };

  const badgeColor = tierColors[sponsor.tier] || "#2DD4BF";
  const tierName = sponsor.tier.toUpperCase() + " PARTNER";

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
      {/* Header */}
      <Row style={{ alignItems: "center", justifyContent: "space-between" }}>
        <Column style={{ gap: 4 }}>
          <Text style={{ fontSize: 13, fontWeight: 800, color: badgeColor, letterSpacing: 2 }}>
            OFFICIAL PARTNERSHIP ANNOUNCEMENT
          </Text>
          <Text style={{ fontSize: 18, fontWeight: 800, color: "#F8FAFC" }}>
            {config.meta.name.toUpperCase()} {config.meta.edition}
          </Text>
        </Column>

        <Column
          style={{
            backgroundColor: "#0F172A",
            border: `1px solid ${badgeColor}`,
            borderRadius: 8,
            padding: [6, 14],
          }}
        >
          <Text style={{ fontSize: 11, fontWeight: 800, color: badgeColor }}>
            {tierName}
          </Text>
        </Column>
      </Row>

      {/* Main Sponsor Card */}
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
        {/* Logo container */}
        <Column
          style={{
            width: 160,
            height: 160,
            borderRadius: 16,
            backgroundColor: "#1E293B",
            border: `1px solid ${config.branding.colors.border}`,
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          {sponsor.logoUrl && sponsor.logoUrl.startsWith("data:") ? (
            <Image
              src={{ src: sponsor.logoUrl, width: 128, height: 128 }}
              alt={sponsor.name}
              style={{ width: 128, height: 128, borderRadius: 8 }}
            />
          ) : (
            <Text style={{ fontSize: 32, fontWeight: 900, color: badgeColor }}>
              {sponsor.name.slice(0, 3).toUpperCase()}
            </Text>
          )}
        </Column>

        {/* Sponsor Bio & Copy */}
        <Column style={{ flex: 1, gap: 12 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 12, fontWeight: 700, color: badgeColor }}>
              WELCOMING OUR {tierName}
            </Text>
            <Heading
              level={1}
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: "#F8FAFC",
                lineHeight: 1.15,
              }}
            >
              {sponsor.name}
            </Heading>
          </Column>

          <Text style={{ fontSize: 15, color: "#CBD5E1", lineHeight: 1.5 }}>
            {customAppreciation ||
              `We are proud to welcome ${sponsor.name} as an official ${sponsor.tier} partner of ${config.meta.name}. Together, we are powering 500+ builders to create world-changing autonomous AI and developer tooling.`}
          </Text>

          {sponsor.deliverables && sponsor.deliverables.length > 0 && (
            <Row style={{ gap: 8 }}>
              {sponsor.deliverables.slice(0, 2).map((deliv, idx) => (
                <Column key={idx} style={{ backgroundColor: "#1E293B", borderRadius: 6, padding: [4, 10] }}>
                  <Text style={{ fontSize: 10, fontWeight: 600, color: "#94A3B8" }}>
                    ✓ {deliv}
                  </Text>
                </Column>
              ))}
            </Row>
          )}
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
          Empowering Builders • {config.dates.displayDate} • {config.location.venueName}
        </Text>
        <Text style={{ fontSize: 12, fontWeight: 700, color: "#2DD4BF" }}>
          {sponsor.websiteUrl}
        </Text>
      </Row>
    </Canvas>
  );
}
