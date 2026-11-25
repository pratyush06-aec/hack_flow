import {
  Canvas,
  Row,
  Column,
  Heading,
  Text,
  Image,
  Divider,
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
 * SpeakerCardGraphic: Professional social announcement card for distinguished judges,
 * mentors, and keynote speakers.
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

  const roleColor =
    roleType === "judge" ? "#A855F7" : roleType === "mentor" ? "#2DD4BF" : "#38BDF8";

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
          <Text style={{ fontSize: 13, fontWeight: 800, color: roleColor, letterSpacing: 2 }}>
            {roleLabel} ANNOUNCEMENT
          </Text>
          <Text style={{ fontSize: 18, fontWeight: 800, color: "#F8FAFC" }}>
            {config.meta.name.toUpperCase()} {config.meta.edition}
          </Text>
        </Column>

        <Column
          style={{
            backgroundColor: "#0F172A",
            border: `1px solid ${roleColor}`,
            borderRadius: 8,
            padding: [6, 14],
          }}
        >
          <Text style={{ fontSize: 11, fontWeight: 800, color: roleColor }}>
            INDUSTRY LEADER
          </Text>
        </Column>
      </Row>

      {/* Main Profile Showcase */}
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
        {/* Avatar / Photo Container */}
        <Column
          style={{
            width: 140,
            height: 140,
            borderRadius: 70,
            backgroundColor: "#1E293B",
            border: `3px solid ${roleColor}`,
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {person.avatarUrl && person.avatarUrl.startsWith("data:") ? (
            <Image
              src={{ src: person.avatarUrl, width: 140, height: 140 }}
              alt={person.name}
              style={{ width: 140, height: 140, borderRadius: 70 }}
            />
          ) : (
            <Text style={{ fontSize: 44, fontWeight: 900, color: roleColor }}>
              {person.name.charAt(0)}
            </Text>
          )}
        </Column>

        {/* Bio & Details */}
        <Column style={{ flex: 1, gap: 10 }}>
          <Column style={{ gap: 2 }}>
            <Heading
              level={1}
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: "#F8FAFC",
                lineHeight: 1.15,
              }}
            >
              {person.name}
            </Heading>
            <Text style={{ fontSize: 18, fontWeight: 700, color: roleColor }}>
              {person.title} • {person.company}
            </Text>
          </Column>

          {person.bio && (
            <Text style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.5 }}>
              {person.bio}
            </Text>
          )}

          {trackOrTopic && (
            <Row style={{ gap: 8 }}>
              <Column style={{ backgroundColor: "#1E293B", borderRadius: 6, padding: [4, 10] }}>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8" }}>
                  EVALUATING: {trackOrTopic}
                </Text>
              </Column>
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
          Evaluating 500+ Engineers • {config.dates.displayDate} • {config.location.city}
        </Text>
        <Text style={{ fontSize: 12, fontWeight: 700, color: "#2DD4BF" }}>
          {config.meta.websiteUrl}
        </Text>
      </Row>
    </Canvas>
  );
}
