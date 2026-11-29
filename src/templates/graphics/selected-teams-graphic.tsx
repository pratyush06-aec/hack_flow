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
import type { EventConfig } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";

export interface IndividualTeamGraphicProps {
  config: EventConfig;
  teamName?: string;
  teamId?: string;
  trackName?: string;
  confirmationDeadline?: string;
  confirmationUrl?: string;
  width?: number;
  height?: number;
}

export interface BatchTeamsGraphicProps {
  config: EventConfig;
  teams?: Array<{ name: string; id: string; track: string }>;
  width?: number;
  height?: number;
}

/**
 * IndividualTeamGraphic: Official Team Selection Announcement Graphic (PNG & SVG Vector).
 * Directly mirrors the Swiss Minimalist Broadsheet Newspaper Email Template from participant-selection.tsx:
 * - Pure off-white/monochromatic palette (#FFFFFF, #F4F4F0, #111111, #666666, #DADADA)
 * - Tri-box masthead (Event title, BREAKING NEWS, SPECIAL EDITION)
 * - Double hairline rule divider
 * - Massive bold display headline: "YOU GOT THIS!"
 * - Three-column broadsheet layout: Journey statement, editorial photography, process instructions
 * - Full-width cursive/editorial summary statement
 * - High-contrast black action CTA
 * - Bottom ticker banner: "JULIET GOT THIS! ✱ TEAM GOT THIS! ✱ 500 BUILDERS"
 */
export function IndividualTeamGraphic({
  config,
  teamName = "Team NeuralFlow",
  teamId = "HV-2026-8942",
  trackName = "Autonomous AI Agents",
  confirmationDeadline = "April 10, 2026 at 11:59 PM UTC",
  confirmationUrl: _confirmationUrl = "https://hackvelocity2026.dev/confirm",
  width = 1200,
  height = 630,
}: IndividualTeamGraphicProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Canvas
      theme={theme}
      width={width}
      height={height}
      title={`${config.meta.name} - Team Selection Announcement`}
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
                BREAKING NEWS
              </Text>
            </Column>
            <Column style={{ border: "1px solid #111111", padding: [2, 8] }}>
              <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#C53B2C" }}>
                SPECIAL EDITION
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
            YOU GOT THIS!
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
            KEEP BELIEVING IN YOURSELF — SELECTION CONFIRMED
          </Text>
        </Column>

        {/* Hairline Divider */}
        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* 4. THREE-COLUMN BROADSHEET SECTION */}
        <Row style={{ gap: 16, alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          {/* Left Column: Embrace the Journey */}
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
              EMBRACE THE JOURNEY, TRUST YOUR ABILITIES.
            </Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
              Out of over 1,400 competitive applications, the review committee was unanimous in selecting <Span style={{ fontWeight: 800, color: "#111111" }}>{teamName}</Span> (Ref: <Span style={{ fontWeight: 800, color: "#111111" }}>{teamId}</Span>) for {config.meta.name}. Track: <Span style={{ fontWeight: 700, color: "#8B2500" }}>{trackName}</Span>.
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
              alt="Editorial portrait of person holding HackVelocity newspaper in warm cinematic lighting"
              style={{
                width: 250,
                height: 125,
                border: "1px solid #111111",
              }}
            />
          </Column>

          {/* Right Column: Every Step Forward */}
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
              EVERY STEP FORWARD IS A VICTORY, TRUST THE PROCESS.
            </Text>
            <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
              Confirm your team attendance by <Span style={{ fontWeight: 800, color: "#C53B2C" }}>{confirmationDeadline}</Span>. Access your credential manifest, join the builder discord, and prepare for 36 hours of relentless execution.
            </Text>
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
            "Trust the process and celebrate small victories that pave the way to your dreams... <Span style={{ fontWeight: 700, fontStyle: "normal" }}>You got this!</Span> Believe in the incredible potential within your team."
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
              CONFIRM TEAM ATTENDANCE →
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
            {teamName.toUpperCase()} GOT THIS! ✱ {teamId} VERIFIED ✱ 500 BUILDERS ✱ {config.dates.displayDate.toUpperCase()} ✱ {config.meta.websiteUrl.toUpperCase()}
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
            Official Team Selection Notice • © 2026 {config.meta.name} Foundation. All rights reserved.
          </Text>
        </Row>
      </Column>
    </Canvas>
  );
}

/**
 * BatchTeamsGraphic: Announcement roster graphic displaying a grid of selected teams.
 * Re-styled in the authentic Swiss Broadsheet Newspaper format matching participant-selection.tsx.
 */
export function BatchTeamsGraphic({
  config,
  teams = [
    { name: "Team NeuralFlow", id: "HV-8942", track: "Autonomous Agents" },
    { name: "Team QuantumBit", id: "HV-8943", track: "Distributed Systems" },
    { name: "Team CyberMesh", id: "HV-8944", track: "Developer Tooling" },
    { name: "Team BioSynth", id: "HV-8945", track: "Healthcare AI" },
    { name: "Team AstraForge", id: "HV-8946", track: "Robotics & IoT" },
    { name: "Team ZeroKnowledge", id: "HV-8947", track: "Security & Crypto" },
  ],
  width = 1200,
  height = 630,
}: BatchTeamsGraphicProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Canvas
      theme={theme}
      width={width}
      height={height}
      title={`${config.meta.name} - Selected Teams Roster`}
      style={{
        backgroundColor: "#F4F4F0",
        color: "#111111",
        fontFamily: "'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
        padding: 20,
        gap: 0,
      }}
    >
      <Column
        style={{
          width: width - 40,
          height: height - 40,
          backgroundColor: "#FFFFFF",
          border: "1px solid #DADADA",
          padding: [24, 28, 20, 28],
          justifyContent: "space-between",
        }}
      >
        {/* Top Masthead */}
        <Row style={{ alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <Column style={{ gap: 2 }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: 800,
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                color: "#111111",
              }}
            >
              {config.meta.name}
            </Text>
            <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, color: "#8B2500", textTransform: "uppercase" }}>
              OFFICIAL WAVE 1 ANNOUNCEMENT
            </Text>
          </Column>

          <Row style={{ gap: 8 }}>
            <Column style={{ border: "1px solid #111111", padding: [2, 8] }}>
              <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#111111" }}>
                BREAKING NEWS
              </Text>
            </Column>
            <Column style={{ border: "1px solid #111111", padding: [2, 8] }}>
              <Text style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#C53B2C" }}>
                SPECIAL ROSTER
              </Text>
            </Column>
          </Row>
        </Row>

        {/* Double Rule */}
        <Column style={{ gap: 2, width: "100%" }}>
          <Divider style={{ borderTop: "2px solid #111111" }} />
          <Divider style={{ borderTop: "1px solid #111111" }} />
        </Column>

        {/* Headline */}
        <Column style={{ alignItems: "center", gap: 3, width: "100%" }}>
          <Heading level={1} style={{ fontSize: 34, fontWeight: 900, color: "#111111", textTransform: "uppercase" }}>
            THE SELECTED TEAMS ARE HERE.
          </Heading>
          <Text style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: "#555555" }}>
            100 SQUADS SELECTED OUT OF 1,400+ GLOBAL APPLICANTS
          </Text>
        </Column>

        <Divider style={{ borderTop: "1px solid #DADADA" }} />

        {/* Grid of Teams */}
        <Column style={{ gap: 10, width: "100%" }}>
          <Row style={{ gap: 10, width: "100%" }}>
            {teams.slice(0, 3).map((team) => (
              <Column
                key={team.id}
                style={{
                  width: "33%",
                  backgroundColor: "#F9F9F7",
                  border: "1px solid #111111",
                  borderRadius: 2,
                  padding: [10, 14],
                  gap: 3,
                }}
              >
                <Text style={{ fontSize: 9.5, color: "#8B2500", fontWeight: 800 }}>{team.id}</Text>
                <Text style={{ fontSize: 14, fontWeight: 900, color: "#111111" }}>{team.name}</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>{team.track}</Text>
              </Column>
            ))}
          </Row>
          <Row style={{ gap: 10, width: "100%" }}>
            {teams.slice(3, 6).map((team) => (
              <Column
                key={team.id}
                style={{
                  width: "33%",
                  backgroundColor: "#F9F9F7",
                  border: "1px solid #111111",
                  borderRadius: 2,
                  padding: [10, 14],
                  gap: 3,
                }}
              >
                <Text style={{ fontSize: 9.5, color: "#8B2500", fontWeight: 800 }}>{team.id}</Text>
                <Text style={{ fontSize: 14, fontWeight: 900, color: "#111111" }}>{team.name}</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>{team.track}</Text>
              </Column>
            ))}
          </Row>
        </Column>

        {/* Solid Dark Ticker Footer */}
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
              textTransform: "uppercase",
            }}
          >
            500+ BUILDERS SELECTED ✱ {config.dates.displayDate.toUpperCase()} ✱ {config.location.city.toUpperCase()} ✱ {config.meta.websiteUrl.toUpperCase()}
          </Text>
        </Row>

        {/* Subfooter */}
        <Row style={{ alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <Text style={{ fontSize: 8.5, color: "#666666" }}>
            {config.dates.displayDate} • {config.location.venueName}, {config.location.city}
          </Text>
          <Text style={{ fontSize: 8.5, fontWeight: 700, color: "#111111" }}>
            Official Announcement • {config.meta.websiteUrl}
          </Text>
        </Row>
      </Column>
    </Canvas>
  );
}
