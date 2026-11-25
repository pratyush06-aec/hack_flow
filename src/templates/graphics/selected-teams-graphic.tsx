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

export interface IndividualTeamGraphicProps {
  config: EventConfig;
  teamName?: string;
  teamId?: string;
  trackName?: string;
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
 * IndividualTeamGraphic: High-resolution announcement card for an individual selected team.
 * Optimized for sharing across Twitter / X (1200x630), LinkedIn, or Instagram (1080x1080).
 */
export function IndividualTeamGraphic({
  config,
  teamName = "Team NeuralFlow",
  teamId = "HV-2026-8942",
  trackName = "Autonomous AI Agents",
  width = 1200,
  height = 630,
}: IndividualTeamGraphicProps) {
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
      {/* Top Header Bar */}
      <Row style={{ alignItems: "center", justifyContent: "space-between" }}>
        <Column style={{ gap: 4 }}>
          <Text style={{ fontSize: 13, fontWeight: 800, color: "#2DD4BF", letterSpacing: 2 }}>
            OFFICIAL SELECTION ANNOUNCEMENT
          </Text>
          <Text style={{ fontSize: 20, fontWeight: 900, color: "#F8FAFC" }}>
            {config.meta.name.toUpperCase()} {config.meta.edition}
          </Text>
        </Column>

        <Column
          style={{
            backgroundColor: "#0F172A",
            border: "1px solid #2DD4BF",
            borderRadius: 8,
            padding: [6, 14],
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: 800, color: "#2DD4BF" }}>
            VERIFIED PARTICIPANT
          </Text>
        </Column>
      </Row>

      {/* Center Hero Card */}
      <Column
        style={{
          backgroundColor: "#0F172A",
          border: `1px solid ${config.branding.colors.border}`,
          borderRadius: 16,
          padding: 36,
          gap: 16,
        }}
      >
        <Row style={{ alignItems: "center", gap: 12 }}>
          <Column style={{ backgroundColor: "#1E293B", borderRadius: 6, padding: [4, 10] }}>
            <Text style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8" }}>
              TEAM ID: {teamId}
            </Text>
          </Column>
          <Column style={{ backgroundColor: "rgba(45, 212, 191, 0.1)", borderRadius: 6, padding: [4, 10] }}>
            <Text style={{ fontSize: 12, fontWeight: 700, color: "#2DD4BF" }}>
              TRACK: {trackName}
            </Text>
          </Column>
        </Row>

        <Heading
          level={1}
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: "#F8FAFC",
            lineHeight: 1.15,
          }}
        >
          {teamName}
        </Heading>

        <Text style={{ fontSize: 16, color: "#CBD5E1", lineHeight: 1.5 }}>
          Congratulations! Your squad has been accepted to compete at {config.meta.name} among the top 18% of global applicants. Prepare to build for 36 non-stop hours.
        </Text>
      </Column>

      {/* Bottom Footer Logistics */}
      <Divider style={{ borderTop: `1px solid ${config.branding.colors.border}` }} />
      <Row
        style={{
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Column style={{ gap: 2 }}>
          <Text style={{ fontSize: 11, color: "#64748B", textTransform: "uppercase" }}>Event Date & Venue</Text>
          <Text style={{ fontSize: 13, fontWeight: 700, color: "#F8FAFC" }}>
            {config.dates.displayDate} • {config.location.venueName}, {config.location.city}
          </Text>
        </Column>

        <Column style={{ alignItems: "end", gap: 2 }}>
          <Text style={{ fontSize: 11, color: "#64748B", textTransform: "uppercase" }}>Official Portal</Text>
          <Text style={{ fontSize: 13, fontWeight: 700, color: "#2DD4BF" }}>
            {config.meta.websiteUrl}
          </Text>
        </Column>
      </Row>
    </Canvas>
  );
}

/**
 * BatchTeamsGraphic: Announcement roster graphic displaying a grid of selected teams.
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
      style={{
        backgroundColor: "#0B1120",
        padding: 48,
        justifyContent: "space-between",
        fontFamily: config.branding.fonts.body,
      }}
    >
      <Row style={{ alignItems: "center", justifyContent: "space-between" }}>
        <Column style={{ gap: 4 }}>
          <Text style={{ fontSize: 13, fontWeight: 800, color: "#2DD4BF", letterSpacing: 2 }}>
            OFFICIAL BATCH ANNOUNCEMENT
          </Text>
          <Heading level={1} style={{ fontSize: 32, fontWeight: 900, color: "#F8FAFC" }}>
            Selected Teams Roster • Wave 1
          </Heading>
        </Column>

        <Column style={{ backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, padding: [8, 14] }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8" }}>
            {config.meta.name} {config.meta.edition}
          </Text>
        </Column>
      </Row>

      {/* Grid of Teams */}
      <Column style={{ gap: 12 }}>
        <Row style={{ gap: 12 }}>
          {teams.slice(0, 3).map((team) => (
            <Column
              key={team.id}
              style={{
                width: "33%",
                backgroundColor: "#0F172A",
                border: "1px solid #1E293B",
                borderRadius: 10,
                padding: 16,
                gap: 4,
              }}
            >
              <Text style={{ fontSize: 10, color: "#2DD4BF", fontWeight: 700 }}>{team.id}</Text>
              <Text style={{ fontSize: 16, fontWeight: 800, color: "#F8FAFC" }}>{team.name}</Text>
              <Text style={{ fontSize: 11, color: "#94A3B8" }}>{team.track}</Text>
            </Column>
          ))}
        </Row>
        <Row style={{ gap: 12 }}>
          {teams.slice(3, 6).map((team) => (
            <Column
              key={team.id}
              style={{
                width: "33%",
                backgroundColor: "#0F172A",
                border: "1px solid #1E293B",
                borderRadius: 10,
                padding: 16,
                gap: 4,
              }}
            >
              <Text style={{ fontSize: 10, color: "#38BDF8", fontWeight: 700 }}>{team.id}</Text>
              <Text style={{ fontSize: 16, fontWeight: 800, color: "#F8FAFC" }}>{team.name}</Text>
              <Text style={{ fontSize: 11, color: "#94A3B8" }}>{team.track}</Text>
            </Column>
          ))}
        </Row>
      </Column>

      {/* Footer */}
      <Divider style={{ borderTop: "1px solid #1E293B" }} />
      <Row style={{ alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 12, color: "#64748B" }}>
          500+ Hackers Selected • {config.dates.displayDate} • {config.location.city}
        </Text>
        <Text style={{ fontSize: 12, fontWeight: 700, color: "#2DD4BF" }}>
          {config.meta.websiteUrl}
        </Text>
      </Row>
    </Canvas>
  );
}
