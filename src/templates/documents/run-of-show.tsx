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
import type { EventConfig, ScheduleItem } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";
import { DocumentWatermarkPage } from "./document-watermark";

export interface RunOfShowProps {
  config: EventConfig;
  customSchedule?: ScheduleItem[];
  contingencyLead?: string;
  emergencyPhone?: string;
}

/**
 * RunOfShowDocument: Minute-by-minute operational runbook for the organizing team,
 * technical leads, stage managers, judges, and mentors.
 *
 * Page 1: Operational briefing, emergency protocols, team leads & stage logistics.
 * Page 2: Day 1 Schedule & Run-of-Show Matrix (Inauguration to Overnight Hacking).
 * Page 3: Day 2 Schedule & Run-of-Show Matrix (Judging, Finals, Closing Ceremony & Teardown).
 */
export function RunOfShowDocument({
  config,
  customSchedule,
  contingencyLead = "Marcus Vance (Head of Operations)",
  emergencyPhone = "+1 (555) 019-2834",
}: RunOfShowProps) {
  const theme = createEventTheme(config.branding);
  const schedule = customSchedule || config.schedule;

  // Split schedule into Day 1 (April 17-18) and Day 2 (April 19)
  const day1Items = schedule.filter(item => item.day.toLowerCase().includes("friday") || item.day.toLowerCase().includes("saturday"));
  const day2Items = schedule.filter(item => item.day.toLowerCase().includes("sunday"));

  return (
    <Document
      theme={theme}
      title={`${config.meta.name} - Master Run-of-the-Show Document`}
      size="A4"
      orientation="portrait"
      margin={32}
      style={{
        backgroundColor: config.branding.colors.background,
        color: config.branding.colors.text,
        fontFamily: config.branding.fonts.body,
      }}
    >
      {/* Running Header */}
      <PageHeader
        style={{
          border: `1px solid ${config.branding.colors.border}`,
          padding: 8,
          backgroundColor: "#0F172A",
        }}
      >
        <Row style={{ alignItems: "center" }}>
          <Column style={{ width: "50%" }}>
            <Text style={{ fontSize: 9, fontWeight: 700, color: "#EF4444", letterSpacing: 1 }}>
              INTERNAL USE ONLY • MASTER RUN-OF-THE-SHOW
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9, color: "#64748B" }}>
              {config.meta.name} {config.meta.edition} • {config.location.venueName}
            </Text>
          </Column>
        </Row>
      </PageHeader>

      {/* Running Footer */}
      <PageFooter
        style={{
          border: `1px solid ${config.branding.colors.border}`,
          padding: 8,
          backgroundColor: "#0F172A",
        }}
      >
        <Row style={{ alignItems: "center" }}>
          <Column style={{ width: "50%" }}>
            <Text style={{ fontSize: 9, color: "#64748B" }}>
              Operations Desk • Hotline: {emergencyPhone} ({contingencyLead})
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9, fontWeight: 600, color: "#94A3B8" }}>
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
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
              ORGANIZER DIRECTIVE
            </Text>
            <Heading level={1} style={{ fontSize: 26, fontWeight: 900, color: "#F8FAFC" }}>
              Master Operational Runbook
            </Heading>
            <Text style={{ fontSize: 10, color: "#94A3B8" }}>
              {config.meta.name} • {config.dates.displayDate} • {config.location.venueName}, {config.location.city}
            </Text>
          </Column>

          {/* Lead Command Structure */}
          <Column style={{ backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, padding: 14, gap: 10 }}>
            <Text style={{ fontSize: 11, fontWeight: 800, color: "#2DD4BF", textTransform: "uppercase" }}>
              Lead Incident & Department Responsibilities
            </Text>

            <Row>
              <Column style={{ width: "25%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#64748B", textTransform: "uppercase" }}>Incident Lead</Text>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>{contingencyLead.split(" ")[0]}</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Operations & Safety</Text>
              </Column>
              <Column style={{ width: "25%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#64748B", textTransform: "uppercase" }}>Stage & AV Lead</Text>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Elena Rostova</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Main Stage & Audio</Text>
              </Column>
              <Column style={{ width: "25%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#64748B", textTransform: "uppercase" }}>Judging Coordinator</Text>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Dr. Aris Thorne</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Score Tabulation</Text>
              </Column>
              <Column style={{ width: "25%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#64748B", textTransform: "uppercase" }}>Mentorship Squad</Text>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Sofia Lin</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Floor Mentors</Text>
              </Column>
            </Row>
          </Column>

          {/* 4 Contingency Protocols */}
          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#F8FAFC" }}>
              Contingency Notes & Emergency Procedures
            </Text>

            <Row style={{ gap: 8 }}>
              <Column style={{ width: "50%", backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 9, fontWeight: 700, color: "#EF4444" }}>1. Wi-Fi & Network Failover</Text>
                <Text style={{ fontSize: 8, color: "#CBD5E1", lineHeight: 1.3 }}>
                  Primary SSID: HackVelocity-HighDensity (5GHz). Secondary backup 5G bonded routers stationed on Floor 2 and Stage Backstage. For wired drops, contact NOC desk (Ext: 404).
                </Text>
              </Column>
              <Column style={{ width: "50%", backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 9, fontWeight: 700, color: "#F59E0B" }}>2. Power Outlets & Circuit Tripping</Text>
                <Text style={{ fontSize: 8, color: "#CBD5E1", lineHeight: 1.3 }}>
                  Each cluster of 4 hacker tables has a dedicated 20A breaker. If a breaker trips, dispatch Floor Marshal immediately. Strictly no personal electric kettles or heaters allowed.
                </Text>
              </Column>
            </Row>

            <Row style={{ gap: 8 }}>
              <Column style={{ width: "50%", backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 9, fontWeight: 700, color: "#38BDF8" }}>3. Medical & Physical Safety</Text>
                <Text style={{ fontSize: 8, color: "#CBD5E1", lineHeight: 1.3 }}>
                  First-aid paramedic stationed at Room 104 (East Wing) around the clock. Automated external defibrillator (AED) mounted at lobby security desk.
                </Text>
              </Column>
              <Column style={{ width: "50%", backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 9, fontWeight: 700, color: "#2DD4BF" }}>4. Submission Deadline Strictness</Text>
                <Text style={{ fontSize: 8, color: "#CBD5E1", lineHeight: 1.3 }}>
                  Devpost submissions hard-close at 11:00 AM sharp on Sunday. No exceptions permitted without written approval from the Head of Operations.
                </Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ padding: [10, 14], backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 6 }}>
            <Text style={{ fontSize: 8, color: "#94A3B8" }}>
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
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 14 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
              PHASE I: CHECK-IN & HACKING COMMENCEMENT
            </Text>
            <Heading level={2} style={{ fontSize: 20, fontWeight: 800, color: "#F8FAFC" }}>
              Day 1 Timetable (Friday & Saturday)
            </Heading>
            <Text style={{ fontSize: 9, color: "#94A3B8" }}>
              All organizing squad members must report 15 minutes prior to designated operational shifts.
            </Text>
          </Column>

          <Table style={{ width: "100%", backgroundColor: "#0F172A", border: "1px solid #1E293B", rowBorder: "1px solid #1E293B", cellPadding: [6, 8] }}>
            <TableRow header={true} style={{ backgroundColor: "#1E293B" }}>
              <TableCell style={{ width: "18%", color: "#2DD4BF", fontSize: 8, fontWeight: 800 }}>TIME</TableCell>
              <TableCell style={{ width: "27%", color: "#F8FAFC", fontSize: 8, fontWeight: 800 }}>ACTIVITY</TableCell>
              <TableCell style={{ width: "20%", color: "#94A3B8", fontSize: 8, fontWeight: 800 }}>LOCATION</TableCell>
              <TableCell style={{ width: "17%", color: "#38BDF8", fontSize: 8, fontWeight: 800 }}>LEAD TEAM</TableCell>
              <TableCell style={{ width: "18%", color: "#F59E0B", fontSize: 8, fontWeight: 800 }}>STATUS / NOTES</TableCell>
            </TableRow>

            {day1Items.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <TableRow key={item.id} style={{ backgroundColor: isEven ? "#0F172A" : "#0B1120" }}>
                  <TableCell style={{ color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>
                    {item.time}
                  </TableCell>
                  <TableCell style={{ color: "#F8FAFC", fontSize: 8, fontWeight: 600 }}>
                    {item.title}
                  </TableCell>
                  <TableCell style={{ color: "#94A3B8", fontSize: 8 }}>
                    {item.location}
                  </TableCell>
                  <TableCell style={{ color: "#38BDF8", fontSize: 8 }}>
                    {item.speaker || "Operations Squad"}
                  </TableCell>
                  <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>
                    {item.category.toUpperCase()}
                  </TableCell>
                </TableRow>
              );
            })}
          </Table>

          <Column style={{ backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
            <Text style={{ fontSize: 9, fontWeight: 700, color: "#2DD4BF" }}>Day 1 Focus Points</Text>
            <Text style={{ fontSize: 8, color: "#94A3B8", lineHeight: 1.3 }}>
              Verify all participant badges, ensure hardware components are signed out via the inventory portal, and confirm meal catering staff arrives 30 minutes before meal distribution windows.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 3: DAY 2 RUN-OF-SHOW MATRIX (FINALS & CLOSING)          */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 14 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
              PHASE II: EVALUATION, GRAND FINALS & PRIZE CEREMONY
            </Text>
            <Heading level={2} style={{ fontSize: 20, fontWeight: 800, color: "#F8FAFC" }}>
              Day 2 Timetable (Sunday)
            </Heading>
            <Text style={{ fontSize: 9, color: "#94A3B8" }}>
              Strict adherence to clock time required for live streaming and VIP judge panels.
            </Text>
          </Column>

          <Table style={{ width: "100%", backgroundColor: "#0F172A", border: "1px solid #1E293B", rowBorder: "1px solid #1E293B", cellPadding: [6, 8] }}>
            <TableRow header={true} style={{ backgroundColor: "#1E293B" }}>
              <TableCell style={{ width: "18%", color: "#2DD4BF", fontSize: 8, fontWeight: 800 }}>TIME</TableCell>
              <TableCell style={{ width: "27%", color: "#F8FAFC", fontSize: 8, fontWeight: 800 }}>ACTIVITY</TableCell>
              <TableCell style={{ width: "20%", color: "#94A3B8", fontSize: 8, fontWeight: 800 }}>LOCATION</TableCell>
              <TableCell style={{ width: "17%", color: "#38BDF8", fontSize: 8, fontWeight: 800 }}>LEAD TEAM</TableCell>
              <TableCell style={{ width: "18%", color: "#F59E0B", fontSize: 8, fontWeight: 800 }}>CRITICAL NOTES</TableCell>
            </TableRow>

            {day2Items.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <TableRow key={item.id} style={{ backgroundColor: isEven ? "#0F172A" : "#0B1120" }}>
                  <TableCell style={{ color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>
                    {item.time}
                  </TableCell>
                  <TableCell style={{ color: "#F8FAFC", fontSize: 8, fontWeight: 600 }}>
                    {item.title}
                  </TableCell>
                  <TableCell style={{ color: "#94A3B8", fontSize: 8 }}>
                    {item.location}
                  </TableCell>
                  <TableCell style={{ color: "#38BDF8", fontSize: 8 }}>
                    {item.speaker || "Judging Committee"}
                  </TableCell>
                  <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>
                    {item.category.toUpperCase()}
                  </TableCell>
                </TableRow>
              );
            })}
          </Table>

          {/* Judging Deliberation & Teardown Protocol */}
          <Row style={{ gap: 8 }}>
            <Column style={{ width: "50%", backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 6, padding: 10, gap: 2 }}>
              <Text style={{ fontSize: 9, fontWeight: 700, color: "#A855F7" }}>Judging Deliberation Protocol</Text>
              <Text style={{ fontSize: 8, color: "#CBD5E1", lineHeight: 1.3 }}>
                Round 1 expo judging tabulates the top 6 overall finalists. Finalists get 5 minutes on Main Stage (3 min pitch, 2 min Q&A). Judges score independently via the encrypted portal.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 6, padding: 10, gap: 2 }}>
              <Text style={{ fontSize: 9, fontWeight: 700, color: "#2DD4BF" }}>Post-Event Venue Teardown</Text>
              <Text style={{ fontSize: 8, color: "#CBD5E1", lineHeight: 1.3 }}>
                All sponsor banners, hardware kits, and rental displays must be cataloged and packed by 6:00 PM Sunday. Security walkthrough takes place at 7:00 PM.
              </Text>
            </Column>
          </Row>
        </DocumentWatermarkPage>
      </Document.Page>
    </Document>
  );
}
