import {
  Canvas,
  Layer,
  Image,
  Column,
  Row,
  Heading,
  Text,
  Divider,
} from "@hyper-elements/react";

export const selectionBackgroundSrc = "https://hackflow.local/assets/selection.jpg";

export interface SelectionAnnouncementProps {
  eventName?: string;
  edition?: string;
  selectedTeams?: number;
  headline?: string;
  subheadline?: string;
  categoryLabel?: string;
  websiteUrl?: string;
  width?: number;
  height?: number;
  teamName?: string;
  teamTrack?: string;
  logoUrl?: string;
  headlineFontSize?: number;
  backgroundSrc?: string;
}

/**
 * TeamSelectionGraphic:
 * Cinematic Monochrome Announcement Graphic.
 * Built with @hyper-elements/react Canvas & Layer.
 * Full-bleed black-and-white spotlight crowd photography from assets/selection.jpg.
 */
export default function TeamSelectionGraphic({
  eventName = "HackVelocity 2026",
  edition = "Spring Edition",
  selectedTeams = 100,
  headline = "YOU MADE IT.",
  subheadline,
  categoryLabel = "OFFICIAL TEAM SELECTION",
  websiteUrl = "https://hackvelocity2026.dev",
  width = 1080,
  height = 1458,
  teamName,
  teamTrack,
  logoUrl,
  headlineFontSize,
  backgroundSrc = selectionBackgroundSrc,
}: SelectionAnnouncementProps) {
  // Configurable responsive headline sizing to prevent overflow
  const computedHeadlineSize =
    headlineFontSize ||
    (headline.length > 16 ? 72 : headline.length > 12 ? 88 : 108);

  const resolvedSubheadline =
    subheadline ||
    (teamName
      ? `TEAM ${teamName.toUpperCase()} SELECTED`
      : "THE SELECTED TEAMS ARE HERE.");

  return (
    <Canvas
      width={width}
      height={height}
      title={`${eventName} - Team Selection Announcement`}
      style={{
        backgroundColor: "#000000",
        color: "#FFFFFF",
        fontFamily: "'Helvetica Neue', Inter, Arial, sans-serif",
        fontSize: 20,
        padding: 0,
        gap: 0,
      }}
    >
      <Layer
        style={{
          width,
          height,
        }}
      >
        {/* 1. Full-bleed reference photograph */}
        <Image
          src={{
            src: backgroundSrc,
            width: 735,
            height: 992,
          }}
          alt="Densely packed crowd in dramatic black and white spotlight illuminating selected hackers"
          style={{
            width,
            height,
          }}
        />

        {/* 2. Cinematic Typography Overlay */}
        <Column
          style={{
            width,
            height,
            padding: 64,
            justifyContent: "space-between",
            backgroundColor: "rgba(0,0,0,0.20)",
            gap: 24,
          }}
        >
          {/* TOP BRANDING & MASTHEAD */}
          <Row
            style={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Column style={{ gap: 4 }}>
              {logoUrl ? (
                <Row style={{ gap: 12, alignItems: "center" }}>
                  <Image
                    src={{ src: logoUrl, width: 44, height: 44 }}
                    alt={eventName}
                    style={{ width: 44, height: 44 }}
                  />
                  <Heading
                    level={2}
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      letterSpacing: -1,
                      color: "#FFFFFF",
                    }}
                  >
                    HACKFLOW.
                  </Heading>
                </Row>
              ) : (
                <Heading
                  level={2}
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    letterSpacing: -1,
                    color: "#FFFFFF",
                  }}
                >
                  HACKFLOW.
                </Heading>
              )}

              <Text
                style={{
                  fontSize: 12,
                  letterSpacing: 3,
                  color: "#DADADA",
                  textTransform: "uppercase",
                }}
              >
                EVENT COMMUNICATION SYSTEM
              </Text>
            </Column>

            <Text
              style={{
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: 2,
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              {edition}
            </Text>
          </Row>

          {/* BOTTOM ANNOUNCEMENT & HIGHLIGHTS */}
          <Column style={{ gap: 18 }}>
            <Divider
              style={{
                borderTop: "1px solid #FFFFFF",
              }}
            />

            <Text
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 4,
                color: "#DADADA",
                textTransform: "uppercase",
              }}
            >
              {categoryLabel}
            </Text>

            <Heading
              level={1}
              style={{
                fontSize: computedHeadlineSize,
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: -4,
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              {headline}
            </Heading>

            <Text
              style={{
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 1.5,
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              {resolvedSubheadline}
            </Text>

            <Row
              style={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  letterSpacing: 1,
                  color: "#DADADA",
                  textTransform: "uppercase",
                }}
              >
                {teamName
                  ? `TRACK: ${teamTrack || "AUTONOMOUS AGENTS"}`
                  : `${selectedTeams} TEAMS SELECTED`}
              </Text>

              <Text
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: "#FFFFFF",
                  textTransform: "uppercase",
                }}
              >
                {eventName.toUpperCase()}
              </Text>
            </Row>

            <Divider
              style={{
                borderTop: "1px solid #FFFFFF",
              }}
            />

            <Row
              style={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  letterSpacing: 1,
                  color: "#DADADA",
                }}
              >
                {websiteUrl}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  letterSpacing: 1,
                  color: "#777777",
                  textTransform: "uppercase",
                }}
              >
                OFFICIAL ADMISSIONS MANIFEST
              </Text>
            </Row>
          </Column>
        </Column>
      </Layer>
    </Canvas>
  );
}
