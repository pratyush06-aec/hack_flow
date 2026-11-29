import {
  Document,
  PageHeader,
  PageFooter,
  PageNumber,
  Row,
  Column,
  Heading,
  Text,
  Table,
  TableRow,
  TableCell,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";
import { DocumentWatermarkPage } from "./document-watermark";

export interface RunOfShowDocumentProps {
  config: EventConfig;
  emergencyPhone?: string;
  contingencyLead?: string;
}

/**
 * RunOfShowDocument: Official multi-page Master Schedule & Operational Runbook
 * for event directors, stage managers, floor marshals, and technical staff.
 *
 * Rendered in an authentic, high-editorial newspaper aesthetic with a warm whitish
 * newsprint background (#FAF8F5), deep ink typography, magnified font sizes,
 * even vertical page distribution, and the HackFlow Press newspaper watermark collage layered beneath.
 *
 * Page 1: Operational Briefing, Incident Lead Matrix, and Emergency Contingencies.
 * Page 2: Day 1 Master Schedule (Friday Check-in & Saturday Milestones).
 * Page 3: Day 2 Master Schedule (Sunday Evaluation, Finals & Teardown).
 */
export function RunOfShowDocument({
  config,
  emergencyPhone = "+1 (555) 019-2834",
  contingencyLead = "Marcus Vance (Head of Ops)",
}: RunOfShowDocumentProps) {
  const theme = createEventTheme(config.branding);

  const day1Items = config.schedule.filter(
    (item) => item.day === "Friday" || item.day === "Saturday"
  );
  const day2Items = config.schedule.filter((item) => item.day === "Sunday");

  return (
    <Document
      theme={theme}
      title={`${config.meta.name} - Master Run-of-the-Show`}
      size="A4"
      orientation="portrait"
      margin={32}
      style={{
        backgroundColor: "#FAF8F5",
        color: "#111111",
        fontFamily: config.branding.fonts.body,
      }}
    >
      {/* Running Header */}
      <PageHeader
        style={{
          border: "1px solid #D5D0C5",
          padding: 8,
          backgroundColor: "#F4F1E8",
        }}
      >
        <Row style={{ alignItems: "center" }}>
          <Column style={{ width: "50%" }}>
            <Text style={{ fontSize: 9.5, fontWeight: 800, color: "#991B1B", letterSpacing: 1 }}>
              INTERNAL USE ONLY • MASTER RUN-OF-THE-SHOW
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9.5, color: "#555555" }}>
              {config.meta.name} {config.meta.edition} • {config.location.venueName}
            </Text>
          </Column>
        </Row>
      </PageHeader>

      {/* Running Footer */}
      <PageFooter
        style={{
          border: "1px solid #D5D0C5",
          padding: 8,
          backgroundColor: "#F4F1E8",
        }}
      >
        <Row style={{ alignItems: "center" }}>
          <Column style={{ width: "50%" }}>
            <Text style={{ fontSize: 9.5, color: "#666666" }}>
              Operations Desk • Hotline: {emergencyPhone} ({contingencyLead})
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9.5, fontWeight: 700, color: "#111111" }}>
              Page <PageNumber /> of <PageNumber total={true} />
            </Text>
          </Column>
        </Row>
      </PageFooter>

      {/* ============================================================ */}
      {/* PAGE 1: OPERATIONAL BRIEFING & CONTINGENCY PROTOCOLS         */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 18 }}>
          <Column style={{ gap: 6 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              ORGANIZER DIRECTIVE
            </Text>
            <Heading level={1} style={{ fontSize: 34, fontWeight: 900, color: "#111111", lineHeight: 1.15 }}>
              Master Operational Runbook
            </Heading>
            <Text style={{ fontSize: 12.5, color: "#555555" }}>
              {config.meta.name} • {config.dates.displayDate} • {config.location.venueName}, {config.location.city}
            </Text>
          </Column>

          {/* Lead Command Structure */}
          <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #111111", borderRadius: 6, padding: 18, gap: 12 }}>
            <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111", letterSpacing: 1.5 }}>
              LEAD INCIDENT & DEPARTMENT RESPONSIBILITIES
            </Text>

            <Row>
              <Column style={{ width: "25%", gap: 3 }}>
                <Text style={{ fontSize: 9.5, color: "#666666", textTransform: "uppercase" }}>Incident Lead</Text>
                <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>{contingencyLead.split(" ")[0]}</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>Operations & Safety</Text>
              </Column>
              <Column style={{ width: "25%", gap: 3 }}>
                <Text style={{ fontSize: 9.5, color: "#666666", textTransform: "uppercase" }}>Stage & AV Lead</Text>
                <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>Elena Rostova</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>Main Stage & Audio</Text>
              </Column>
              <Column style={{ width: "25%", gap: 3 }}>
                <Text style={{ fontSize: 9.5, color: "#666666", textTransform: "uppercase" }}>Judging Coordinator</Text>
                <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>Dr. Aris Thorne</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>Score Tabulation</Text>
              </Column>
              <Column style={{ width: "25%", gap: 3 }}>
                <Text style={{ fontSize: 9.5, color: "#666666", textTransform: "uppercase" }}>Mentorship Squad</Text>
                <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>Sofia Lin</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>Floor Mentors</Text>
              </Column>
            </Row>
          </Column>

          {/* 4 Contingency Protocols */}
          <Column style={{ gap: 10 }}>
            <Text style={{ fontSize: 15, fontWeight: 800, color: "#111111" }}>
              Contingency Notes & Emergency Procedures
            </Text>

            <Row style={{ gap: 10 }}>
              <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 4 }}>
                <Text style={{ fontSize: 12, fontWeight: 800, color: "#991B1B" }}>1. Wi-Fi & Network Failover</Text>
                <Text style={{ fontSize: 10, color: "#333333", lineHeight: 1.45 }}>
                  Primary SSID: HackVelocity-HighDensity (5GHz). Secondary backup 5G bonded routers stationed on Floor 2 and Stage Backstage. For wired drops, contact NOC desk (Ext: 404).
                </Text>
              </Column>
              <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 4 }}>
                <Text style={{ fontSize: 12, fontWeight: 800, color: "#B45309" }}>2. Power Outlets & Circuit Tripping</Text>
                <Text style={{ fontSize: 10, color: "#333333", lineHeight: 1.45 }}>
                  Each cluster of 4 hacker tables has a dedicated 20A breaker. If a breaker trips, dispatch Floor Marshal immediately. Strictly no personal electric kettles or heaters allowed.
                </Text>
              </Column>
            </Row>

            <Row style={{ gap: 10 }}>
              <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 4 }}>
                <Text style={{ fontSize: 12, fontWeight: 800, color: "#1E40AF" }}>3. Medical & Physical Safety</Text>
                <Text style={{ fontSize: 10, color: "#333333", lineHeight: 1.45 }}>
                  First-aid paramedic stationed at Room 104 (East Wing) around the clock. Automated external defibrillator (AED) mounted at lobby security desk.
                </Text>
              </Column>
              <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 4 }}>
                <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>4. Submission Deadline Strictness</Text>
                <Text style={{ fontSize: 10, color: "#333333", lineHeight: 1.45 }}>
                  Devpost submissions hard-close at 11:00 AM sharp on Sunday. No exceptions permitted without written approval from the Head of Operations.
                </Text>
              </Column>
            </Row>
          </Column>

          {/* Operational Escalation Hierarchy */}
          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>
              Operational Escalation Tiers
            </Text>

            <Row style={{ gap: 8 }}>
              <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>Tier 1: Floor Marshals</Text>
                <Text style={{ fontSize: 9.5, color: "#555555" }}>Immediate triage for table power, noise control, and water refills.</Text>
              </Column>
              <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>Tier 2: Ops Commander</Text>
                <Text style={{ fontSize: 9.5, color: "#555555" }}>Network failure, hardware shortages, or judging schedule shifts.</Text>
              </Column>
              <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>Tier 3: Executive Committee</Text>
                <Text style={{ fontSize: 9.5, color: "#555555" }}>Severe code-of-conduct violations, facility evacuations, or medical incidents.</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ padding: [14, 18], backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", borderRadius: 4, alignItems: "center" }}>
            <Text style={{ fontSize: 11, color: "#222222", fontWeight: 800, textAlign: "center" }}>
              Radio Channels: Channel 1: Operations • Channel 2: AV & Stage • Channel 3: Mentors & Judges • Channel 4: Security & Medical
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 2: DAY 1 RUN-OF-SHOW MATRIX                             */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 5 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              PHASE I: CHECK-IN & HACKING COMMENCEMENT
            </Text>
            <Heading level={2} style={{ fontSize: 24, fontWeight: 900, color: "#111111", lineHeight: 1.2 }}>
              Day 1 Timetable (Friday & Saturday)
            </Heading>
            <Text style={{ fontSize: 11.5, color: "#555555" }}>
              All organizing squad members must report 15 minutes prior to designated operational shifts.
            </Text>
          </Column>

          <Table style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #111111", rowBorder: "1px solid #D5D0C5", cellPadding: [8, 8] }}>
            <TableRow header={true} style={{ backgroundColor: "#111111" }}>
              <TableCell style={{ width: "18%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>TIME</TableCell>
              <TableCell style={{ width: "27%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>ACTIVITY</TableCell>
              <TableCell style={{ width: "20%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>LOCATION</TableCell>
              <TableCell style={{ width: "17%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>LEAD TEAM</TableCell>
              <TableCell style={{ width: "18%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>STATUS / NOTES</TableCell>
            </TableRow>

            {day1Items.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <TableRow key={item.id} style={{ backgroundColor: isEven ? "rgba(255, 255, 255, 0.88)" : "rgba(244, 241, 232, 0.70)" }}>
                  <TableCell style={{ color: "#111111", fontSize: 9, fontWeight: 700 }}>
                    {item.time}
                  </TableCell>
                  <TableCell style={{ color: "#111111", fontSize: 9, fontWeight: 600 }}>
                    {item.title}
                  </TableCell>
                  <TableCell style={{ color: "#555555", fontSize: 9 }}>
                    {item.location}
                  </TableCell>
                  <TableCell style={{ color: "#333333", fontSize: 9 }}>
                    {item.speaker || "Operations Squad"}
                  </TableCell>
                  <TableCell style={{ color: "#111111", fontSize: 9, fontWeight: 600 }}>
                    {item.category.toUpperCase()}
                  </TableCell>
                </TableRow>
              );
            })}
          </Table>

          <Column style={{ backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 3 }}>
            <Text style={{ fontSize: 11.5, fontWeight: 800, color: "#111111" }}>Day 1 Focus Points & Squad Shift Handover</Text>
            <Text style={{ fontSize: 9.5, color: "#444444", lineHeight: 1.45 }}>
              Verify all participant badges, ensure hardware components are signed out via the inventory portal, and confirm meal catering staff arrives 30 minutes before meal distribution windows. Shift handovers occur at 08:00 AM, 04:00 PM, and 12:00 AM Midnight.
            </Text>
          </Column>

          <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #111111", padding: 12, borderRadius: 4, gap: 2 }}>
            <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>Midnight Building Security Protocol</Text>
            <Text style={{ fontSize: 9.5, color: "#444444", lineHeight: 1.4 }}>
              Exterior perimeter doors lock at 11:00 PM. Re-entry requires active RFID badge scan at West Gate. Snacks and caffeine replenishment cycles occur every 4 hours throughout the night.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 3: DAY 2 RUN-OF-SHOW MATRIX (FINALS & CLOSING)          */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 5 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              PHASE II: EVALUATION, GRAND FINALS & PRIZE CEREMONY
            </Text>
            <Heading level={2} style={{ fontSize: 24, fontWeight: 900, color: "#111111", lineHeight: 1.2 }}>
              Day 2 Timetable (Sunday)
            </Heading>
            <Text style={{ fontSize: 11.5, color: "#555555" }}>
              Strict adherence to clock time required for live streaming and VIP judge panels.
            </Text>
          </Column>

          <Table style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #111111", rowBorder: "1px solid #D5D0C5", cellPadding: [8, 8] }}>
            <TableRow header={true} style={{ backgroundColor: "#111111" }}>
              <TableCell style={{ width: "18%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>TIME</TableCell>
              <TableCell style={{ width: "27%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>ACTIVITY</TableCell>
              <TableCell style={{ width: "20%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>LOCATION</TableCell>
              <TableCell style={{ width: "17%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>LEAD TEAM</TableCell>
              <TableCell style={{ width: "18%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>CRITICAL NOTES</TableCell>
            </TableRow>

            {day2Items.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <TableRow key={item.id} style={{ backgroundColor: isEven ? "rgba(255, 255, 255, 0.88)" : "rgba(244, 241, 232, 0.70)" }}>
                  <TableCell style={{ color: "#111111", fontSize: 9, fontWeight: 700 }}>
                    {item.time}
                  </TableCell>
                  <TableCell style={{ color: "#111111", fontSize: 9, fontWeight: 600 }}>
                    {item.title}
                  </TableCell>
                  <TableCell style={{ color: "#555555", fontSize: 9 }}>
                    {item.location}
                  </TableCell>
                  <TableCell style={{ color: "#333333", fontSize: 9 }}>
                    {item.speaker || "Judging Committee"}
                  </TableCell>
                  <TableCell style={{ color: "#111111", fontSize: 9, fontWeight: 600 }}>
                    {item.category.toUpperCase()}
                  </TableCell>
                </TableRow>
              );
            })}
          </Table>

          {/* Judging Deliberation & Teardown Protocol */}
          <Row style={{ gap: 10 }}>
            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 14, gap: 4 }}>
              <Text style={{ fontSize: 11.5, fontWeight: 800, color: "#111111" }}>Judging Deliberation Protocol</Text>
              <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
                Round 1 expo judging tabulates the top 6 overall finalists. Finalists get 5 minutes on Main Stage (3 min pitch, 2 min Q&A). Judges score independently via the encrypted portal.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 14, gap: 4 }}>
              <Text style={{ fontSize: 11.5, fontWeight: 800, color: "#111111" }}>Post-Event Venue Teardown</Text>
              <Text style={{ fontSize: 9.5, color: "#333333", lineHeight: 1.45 }}>
                All sponsor banners, hardware kits, and rental displays must be cataloged and packed by 6:00 PM Sunday. Security walkthrough takes place at 7:00 PM.
              </Text>
            </Column>
          </Row>

          <Column style={{ padding: [12, 16], backgroundColor: "#EFECE4", border: "1px solid #111111", borderRadius: 4, alignItems: "center" }}>
            <Text style={{ fontSize: 10.5, color: "#111111", fontWeight: 800, textAlign: "center" }}>
              Incident Escalation: Ops Hotline: {emergencyPhone} • Incident Lead: {contingencyLead} • Paramedic Room: 104
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>
    </Document>
  );
}
