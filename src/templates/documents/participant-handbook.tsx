import {
  Document,
  PageHeader,
  PageFooter,
  PageNumber,
  Row,
  Column,
  Heading,
  Text,
  LineBreak,
  Table,
  TableRow,
  TableCell,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";
import { DocumentWatermarkPage } from "./document-watermark";

export interface ParticipantHandbookProps {
  config: EventConfig;
  wifiSSID?: string;
  wifiPassword?: string;
  discordInviteUrl?: string;
  devpostUrl?: string;
}

/**
 * ParticipantHandbook: Official participant guidebook containing competition rules,
 * Wi-Fi setup, submission requirements, hardware lab guidelines, and safety policies.
 *
 * Rendered in an authentic, high-editorial newspaper aesthetic with a warm whitish
 * newsprint background (#FAF8F5), deep ink typography, and the HackFlow Press
 * newspaper watermark collage layered beneath.
 *
 * Page 1: Welcome & Quick-Start (Wi-Fi, Badge protocol, Venue floor map & check-in).
 * Page 2: Competition Rules & Integrity (Original code policy, allowed AI tools, Open Source).
 * Page 3: Evaluation Criteria & Devpost Submission Standards.
 * Page 4: Facilities, Rest Zones, Hardware Lab & Emergency Contacts.
 */
export function ParticipantHandbook({
  config,
  wifiSSID = "HackVelocity-HighDensity",
  wifiPassword = "BuildVelocity2026!",
  discordInviteUrl = "https://discord.gg/hackvelocity2026",
  devpostUrl = "https://hackvelocity2026.devpost.com",
}: ParticipantHandbookProps) {
  const theme = createEventTheme(config.branding);

  return (
    <Document
      theme={theme}
      title={`${config.meta.name} - Participant Handbook`}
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
            <Text style={{ fontSize: 9, fontWeight: 800, color: "#111111", letterSpacing: 1 }}>
              {config.meta.name.toUpperCase()} {config.meta.edition} • PARTICIPANT HANDBOOK
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9, color: "#555555" }}>
              {config.dates.displayDate} • {config.location.venueName}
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
            <Text style={{ fontSize: 9, color: "#666666" }}>
              {config.meta.name} Organizing Committee • Help Desk: {config.meta.organizerEmail}
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9, fontWeight: 700, color: "#111111" }}>
              Page <PageNumber /> of <PageNumber total={true} />
            </Text>
          </Column>
        </Row>
      </PageFooter>

      {/* ============================================================ */}
      {/* PAGE 1: WELCOME & QUICK-START ESSENTIALS                     */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#8B2500", letterSpacing: 1.5 }}>
              OFFICIAL HACKER MANUAL
            </Text>
            <Heading level={1} style={{ fontSize: 26, fontWeight: 900, color: "#111111" }}>
              Welcome to {config.meta.name}
            </Heading>
            <Text style={{ fontSize: 10, color: "#555555" }}>
              Everything you need for an unforgettable 36 hours of engineering, collaboration, and building.
            </Text>
          </Column>

          {/* Essential Quick-Connect Box */}
          <Column
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.85)",
              border: "1px solid #111111",
              borderRadius: 6,
              padding: 16,
              gap: 12,
            }}
          >
            <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111", letterSpacing: 1 }}>
              QUICK-CONNECT NETWORK & PLATFORMS
            </Text>

            <Row>
              <Column style={{ width: "50%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#666666", textTransform: "uppercase" }}>High-Speed Wi-Fi SSID</Text>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>{wifiSSID}</Text>
              </Column>
              <Column style={{ width: "50%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#666666", textTransform: "uppercase" }}>WPA2 Passphrase</Text>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#8B2500" }}>{wifiPassword}</Text>
              </Column>
            </Row>

            <Row>
              <Column style={{ width: "50%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#666666", textTransform: "uppercase" }}>Official Discord Server</Text>
                <Text style={{ fontSize: 10, fontWeight: 600, color: "#111111" }}>{discordInviteUrl}</Text>
              </Column>
              <Column style={{ width: "50%", gap: 2 }}>
                <Text style={{ fontSize: 8, color: "#666666", textTransform: "uppercase" }}>Devpost Submission Portal</Text>
                <Text style={{ fontSize: 10, fontWeight: 600, color: "#111111" }}>{devpostUrl}</Text>
              </Column>
            </Row>
          </Column>

          {/* 3 Core Rules of Engagement */}
          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>
              Key Hacker Essentials
            </Text>

            <Row style={{ gap: 8 }}>
              <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 9, fontWeight: 800, color: "#111111" }}>1. Physical Badges</Text>
                <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.35 }}>
                  Keep your RFID attendee badge visible at all times. Required for meal scans, hardware checkout, and re-entry.
                </Text>
              </Column>

              <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 9, fontWeight: 800, color: "#111111" }}>2. Team Size & Roles</Text>
                <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.35 }}>
                  Teams must consist of 2 to 4 members. Every member must be registered and verified on your team's Devpost submission.
                </Text>
              </Column>

              <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 9, fontWeight: 800, color: "#111111" }}>3. Mentor Requests</Text>
                <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.35 }}>
                  Need help debugging? Post your question on the #mentor-desk Discord channel or visit the Mentor Zone in Hall B.
                </Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ padding: [10, 14], backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", borderRadius: 4 }}>
            <Text style={{ fontSize: 8, color: "#444444", fontWeight: 600 }}>
              Hacking Commences: Friday 09:00 PM • Submissions Close: Sunday 11:00 AM SHARP
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 2: COMPETITION RULES & CODE OF CONDUCT                  */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 14 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#8B2500", letterSpacing: 1.5 }}>
              ETHICS & INTEGRITY
            </Text>
            <Heading level={2} style={{ fontSize: 20, fontWeight: 900, color: "#111111" }}>
              Competition Rules & Code of Conduct
            </Heading>
            <Text style={{ fontSize: 9, color: "#555555" }}>
              We uphold strict standards of technical integrity and inclusive community respect.
            </Text>
          </Column>

          <Column style={{ gap: 10 }}>
            <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#111111" }}>Fresh Code Policy</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.4 }}>
                All code and design assets evaluated for prizes must be authored during the 36-hour hackathon window. Utilizing pre-built private repositories or submitting prior hackathon entries constitutes immediate disqualification.
              </Text>
            </Column>

            <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#111111" }}>Open Source & AI Tooling Guidelines</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.4 }}>
                You are warmly encouraged to leverage publicly available open-source libraries, APIs, frameworks, and LLM coding assistants (Copilot, Gemini, Claude, Cursor). However, your project's unique architecture, business logic, and UI must be original work. All external dependencies must be disclosed in your README.
              </Text>
            </Column>

            <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#111111" }}>Inclusive Community & Code of Conduct</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.4 }}>
                {config.meta.name} is dedicated to providing a harassment-free experience for everyone, regardless of gender, sexual orientation, disability, physical appearance, race, or religion. Harassment, derogatory commentary, and intimidation of any kind will result in immediate expulsion without refund.
              </Text>
            </Column>

            <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #991B1B", borderRadius: 4, padding: 10, gap: 2 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#991B1B" }}>Disqualification Triggers</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.4 }}>
                Plagiarism, credential spoofing, attacking venue network infrastructure, attempting to bypass evaluation systems, or tampering with another team's hardware or workstation results in permanent blacklisting from future hackathon editions.
              </Text>
            </Column>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 3: EVALUATION CRITERIA & SUBMISSION REQUIREMENTS        */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 14 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#8B2500", letterSpacing: 1.5 }}>
              JUDGING RUBRIC
            </Text>
            <Heading level={2} style={{ fontSize: 20, fontWeight: 900, color: "#111111" }}>
              Evaluation Criteria & Standards
            </Heading>
            <Text style={{ fontSize: 9, color: "#555555" }}>
              Independent industry judges evaluate your prototype across four weighted dimensions.
            </Text>
          </Column>

          <Table style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #111111", rowBorder: "1px solid #D5D0C5", cellPadding: [6, 8] }}>
            <TableRow header={true} style={{ backgroundColor: "#111111" }}>
              <TableCell style={{ width: "25%", color: "#FFFFFF", fontSize: 8, fontWeight: 800 }}>CRITERION</TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#FFFFFF", fontSize: 8, fontWeight: 800 }}>WEIGHT</TableCell>
              <TableCell style={{ width: "60%", color: "#FFFFFF", fontSize: 8, fontWeight: 800 }}>WHAT JUDGES ARE LOOKING FOR</TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#111111", fontSize: 8, fontWeight: 800 }}>Technical Depth</TableCell>
              <TableCell style={{ textAlign: "center", color: "#8B2500", fontSize: 8, fontWeight: 800 }}>30%</TableCell>
              <TableCell style={{ color: "#333333", fontSize: 8 }}>
                Architectural sophistication, rigorous problem modeling, resilient error recovery, performance under load, and mastery of distributed systems or AI models.
              </TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "rgba(244, 241, 232, 0.70)" }}>
              <TableCell style={{ color: "#111111", fontSize: 8, fontWeight: 800 }}>Innovation & Originality</TableCell>
              <TableCell style={{ textAlign: "center", color: "#8B2500", fontSize: 8, fontWeight: 800 }}>25%</TableCell>
              <TableCell style={{ color: "#333333", fontSize: 8 }}>
                Novel formulation of the problem, unique system design, creative multi-modal agent workflows, or unconventional application of bleeding-edge research.
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#111111", fontSize: 8, fontWeight: 800 }}>Design & Interaction</TableCell>
              <TableCell style={{ textAlign: "center", color: "#8B2500", fontSize: 8, fontWeight: 800 }}>25%</TableCell>
              <TableCell style={{ color: "#333333", fontSize: 8 }}>
                Intuitive user experience, polished tactile feedback, coherent design system, clarity of workflow, accessibility, and exceptional visual craft.
              </TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "rgba(244, 241, 232, 0.70)" }}>
              <TableCell style={{ color: "#111111", fontSize: 8, fontWeight: 800 }}>Practical Impact</TableCell>
              <TableCell style={{ textAlign: "center", color: "#8B2500", fontSize: 8, fontWeight: 800 }}>20%</TableCell>
              <TableCell style={{ color: "#333333", fontSize: 8 }}>
                Real-world utility, commercial or open-source viability, addressable market need, and clarity of roadmap beyond the hackathon weekend.
              </TableCell>
            </TableRow>
          </Table>

          <Column style={{ backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", padding: 10, borderRadius: 4, gap: 2 }}>
            <Text style={{ fontSize: 9, fontWeight: 800, color: "#111111" }}>Mandatory Devpost Submission Checklist</Text>
            <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.3 }}>
              1. Public GitHub repository link with permissive open-source license.<LineBreak />
              2. Concise 2-minute video walkthrough (YouTube or Loom unlisted/public).<LineBreak />
              3. Thorough README explaining the architecture, setup instructions, and sponsor API integrations.<LineBreak />
              4. Live deployment link where judges can interact directly with your software.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 4: HARDWARE LAB, FACILITIES & EMERGENCY CONTACTS        */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#8B2500", letterSpacing: 1.5 }}>
              LOGISTICS & SUPPORT
            </Text>
            <Heading level={2} style={{ fontSize: 20, fontWeight: 900, color: "#111111" }}>
              Hardware Lab, Facilities & Care
            </Heading>
            <Text style={{ fontSize: 9, color: "#555555" }}>
              Your well-being and productivity are our top priorities throughout the event.
            </Text>
          </Column>

          <Row style={{ gap: 10 }}>
            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 12, gap: 4 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#111111" }}>Hardware Checkout Lab</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.35 }}>
                Located in Lab 202. Microcontrollers (Raspberry Pi 5, ESP32-S3), neural compute sticks, sensors, soldering irons, and breadboards available on loan against attendee badge deposit.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 12, gap: 4 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#111111" }}>Quiet Rest & Sleeping Zones</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.35 }}>
                Rooms 301 and 302 are designated silence zones with sleeping mats, eye masks, and white noise machines. Strictly no coding, phone calls, or discussions permitted inside.
              </Text>
            </Column>
          </Row>

          <Row style={{ gap: 10 }}>
            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 12, gap: 4 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#111111" }}>Nutrition & Hydration</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.35 }}>
                Four catered hot meals provided with clearly labeled vegan, vegetarian, halal, and gluten-free counters. Cold brew, electrolyte water, fresh fruit, and energy bars available 24/7.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 12, gap: 4 }}>
              <Text style={{ fontSize: 10, fontWeight: 800, color: "#111111" }}>Emergency & Security Hotlines</Text>
              <Text style={{ fontSize: 8, color: "#444444", lineHeight: 1.35 }}>
                First-Aid Paramedic: Room 104 • Operations Hotline: +1 (555) 019-2834 • Campus Security: Ext 911 • Organizer Inquiries: {config.meta.organizerEmail}
              </Text>
            </Column>
          </Row>

          <Column style={{ padding: [12, 16], backgroundColor: "#EFECE4", border: "1px solid #111111", borderRadius: 4, alignItems: "center" }}>
            <Text style={{ fontSize: 11, fontWeight: 900, color: "#111111", textAlign: "center" }}>
              Build fearlessly, collaborate generously, and have fun!
            </Text>
            <Text style={{ fontSize: 8, color: "#666666", textAlign: "center" }}>
              {config.meta.name} • {config.meta.tagline}
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>
    </Document>
  );
}
