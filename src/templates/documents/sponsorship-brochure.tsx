import {
  Document,
  PageHeader,
  PageFooter,
  PageNumber,
  Row,
  Column,
  Heading,
  Text,
  Span,
  Divider,
  Table,
  TableRow,
  TableCell,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";
import { DocumentWatermarkPage } from "./document-watermark";

export interface SponsorshipBrochureProps {
  config: EventConfig;
}

/**
 * SponsorshipBrochure: Official 5-page enterprise & partner prospectus.
 *
 * Rendered in an authentic, high-editorial newspaper aesthetic with a warm whitish
 * newsprint background (#FAF8F5), deep ink typography, magnified font sizes,
 * even vertical page distribution, and the HackFlow Press newspaper watermark collage layered beneath.
 *
 * Page 1: Cover & Executive Invitation.
 * Page 2: Hacker Demographics & Talent Pipeline.
 * Page 3: Sponsorship Tier Comparison Matrix.
 * Page 4: Branding, Activations & Developer Adoption ROI.
 * Page 5: Partnership Agreement, Invoicing & Next Steps.
 */
export function SponsorshipBrochure({ config }: SponsorshipBrochureProps) {
  const theme = createEventTheme(config.branding);
  const tiers = ["Title ($15K)", "Platinum ($8K)", "Gold ($4K)", "Silver ($2K)"];

  return (
    <Document
      theme={theme}
      title={`${config.meta.name} - Official Sponsorship Brochure`}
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
            <Text style={{ fontSize: 9.5, fontWeight: 800, color: "#111111", letterSpacing: 1 }}>
              {config.meta.name.toUpperCase()} {config.meta.edition} • PROSPECTUS
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9.5, color: "#555555" }}>
              {config.dates.displayDate} • {config.location.city}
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
              Confidential • © {new Date().getFullYear()} {config.meta.organizerName}. All rights reserved.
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
      {/* PAGE 1: COVER PAGE                                           */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 18 }}>
          <Column style={{ gap: 6 }}>
            <Text style={{ fontSize: 12.5, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              OFFICIAL PARTNERSHIP INVITATION
            </Text>
            <Heading level={1} style={{ fontSize: 36, fontWeight: 900, color: "#111111", lineHeight: 1.15 }}>
              {config.meta.name}
            </Heading>
            <Text style={{ fontSize: 14, color: "#555555", fontWeight: 500 }}>
              {config.meta.edition} • {config.meta.tagline}
            </Text>
          </Column>

          <Divider style={{ borderTop: "2px solid #111111" }} />

          <Column
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.88)",
              border: "1px solid #111111",
              borderRadius: 6,
              padding: 20,
              gap: 14,
            }}
          >
            <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111", letterSpacing: 1.5 }}>
              EVENT OVERVIEW & KEY FACTS
            </Text>

            <Row>
              <Column style={{ width: "33%", gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Dates</Text>
                <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>{config.dates.displayDate}</Text>
              </Column>
              <Column style={{ width: "33%", gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Duration</Text>
                <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>36 Hours Non-Stop</Text>
              </Column>
              <Column style={{ width: "33%", gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Venue</Text>
                <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>{config.location.venueName}</Text>
              </Column>
            </Row>

            <Row>
              <Column style={{ width: "33%", gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Audience</Text>
                <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#8B2500" }}>500+ Selected Builders</Text>
              </Column>
              <Column style={{ width: "33%", gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Organized By</Text>
                <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>{config.meta.organizerName}</Text>
              </Column>
              <Column style={{ width: "33%", gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Format</Text>
                <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>In-Person Competitive</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ gap: 6 }}>
            <Text style={{ fontSize: 15, fontWeight: 800, color: "#111111" }}>
              Why Partner With {config.meta.name}?
            </Text>
            <Text style={{ fontSize: 11, color: "#333333", lineHeight: 1.55 }}>
              {config.meta.tagline}. HackFlow unites top engineers, researchers, and innovators to solve critical real-world challenges across autonomous systems, distributed intelligence, and developer tooling. As a sponsor, your organization receives direct access to high-caliber engineering talent, developer adoption of your APIs, and authentic brand prestige.
            </Text>
          </Column>

          {/* Established Co-Hosts & Ecosystem Backers */}
          <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 12, gap: 3 }}>
            <Text style={{ fontSize: 11.5, fontWeight: 800, color: "#111111" }}>ESTABLISHED ECOSYSTEM CO-HOSTS & PARTNERS</Text>
            <Text style={{ fontSize: 10, color: "#555555", lineHeight: 1.4 }}>
              Frontier Capital, CloudScale Systems, ZeroVault Labs, Hyper Elements, and leading developer foundations.
            </Text>
          </Column>

          <Column style={{ padding: [12, 16], backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", borderRadius: 4 }}>
            <Text style={{ fontSize: 11, color: "#555555" }}>
              Inquiries: <Span style={{ color: "#8B2500", fontWeight: 700 }}>{config.meta.organizerEmail}</Span> • Official Portal: <Span style={{ color: "#111111", fontWeight: 700 }}>{config.meta.websiteUrl}</Span>
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 2: EXECUTIVE SUMMARY & DEMOGRAPHICS                      */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 14 }}>
          <Column style={{ gap: 5 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              IMPACT & DEMOGRAPHICS
            </Text>
            <Heading level={2} style={{ fontSize: 26, fontWeight: 900, color: "#111111", lineHeight: 1.2 }}>
              A Premier Talent Ecosystem
            </Heading>
            <Text style={{ fontSize: 11.5, color: "#555555" }}>
              Curated through an intensive merit-based selection process with an acceptance rate under 18%.
            </Text>
          </Column>

          {/* 3 Demographic Stat Highlights */}
          <Row style={{ gap: 10 }}>
            <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 14, gap: 4 }}>
              <Text style={{ fontSize: 24, fontWeight: 900, color: "#111111" }}>500+</Text>
              <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>Attending Hackers</Text>
              <Text style={{ fontSize: 10, color: "#666666", lineHeight: 1.4 }}>Hand-selected developers from 45+ universities.</Text>
            </Column>
            <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 14, gap: 4 }}>
              <Text style={{ fontSize: 24, fontWeight: 900, color: "#111111" }}>85%</Text>
              <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>CS / Engineering Majors</Text>
              <Text style={{ fontSize: 10, color: "#666666", lineHeight: 1.4 }}>Specializing in AI, cloud infrastructure, and systems.</Text>
            </Column>
            <Column style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 14, gap: 4 }}>
              <Text style={{ fontSize: 24, fontWeight: 900, color: "#111111" }}>120+</Text>
              <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>Working Prototypes</Text>
              <Text style={{ fontSize: 10, color: "#666666", lineHeight: 1.4 }}>Shipped live within 36 hours and evaluated by leaders.</Text>
            </Column>
          </Row>

          <Column style={{ gap: 6 }}>
            <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>
              Participant Seniority Breakdown
            </Text>
            <Row style={{ gap: 8 }}>
              <Column style={{ width: "30%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>Senior Undergrad (45%)</Text>
                <Text style={{ fontSize: 9, color: "#555555" }}>Actively seeking full-time SWE & AI roles.</Text>
              </Column>
              <Column style={{ width: "30%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>Junior & Sophomore (35%)</Text>
                <Text style={{ fontSize: 9, color: "#555555" }}>High-potential summer internship candidates.</Text>
              </Column>
              <Column style={{ width: "40%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 10, gap: 2 }}>
                <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>Graduate & Researchers (20%)</Text>
                <Text style={{ fontSize: 9, color: "#555555" }}>Specialized in machine learning and distributed systems.</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ gap: 6 }}>
            <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>
              The 6 Hackathon Innovation Tracks
            </Text>
            <Row style={{ gap: 8 }}>
              {config.tracks.slice(0, 3).map((track) => (
                <Column key={track.id} style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", padding: 10, borderRadius: 4, gap: 2 }}>
                  <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>{track.title}</Text>
                  <Text style={{ fontSize: 9, color: "#555555", lineHeight: 1.35 }}>{track.description}</Text>
                </Column>
              ))}
            </Row>
            <Row style={{ gap: 8 }}>
              {config.tracks.slice(3, 6).map((track) => (
                <Column key={track.id} style={{ width: "33%", backgroundColor: "rgba(255, 255, 255, 0.80)", border: "1px solid #D5D0C5", padding: 10, borderRadius: 4, gap: 2 }}>
                  <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>{track.title}</Text>
                  <Text style={{ fontSize: 9, color: "#555555", lineHeight: 1.35 }}>{track.description}</Text>
                </Column>
              ))}
            </Row>
          </Column>

          {/* Testimonial Quote */}
          <Column style={{ backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", padding: 12, borderRadius: 4 }}>
            <Text style={{ fontSize: 10.5, fontStyle: "italic", color: "#222222" }}>
              "HackVelocity provided the single highest return on our recruiting and API developer relations budget this year." — VP Engineering, Frontier Systems
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 3: SPONSORSHIP TIER MATRIX                               */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 14 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              PARTNERSHIP TIERS
            </Text>
            <Heading level={2} style={{ fontSize: 24, fontWeight: 900, color: "#111111", lineHeight: 1.2 }}>
              Deliverables & Investment Matrix
            </Heading>
            <Text style={{ fontSize: 11, color: "#555555" }}>
              Structured tiers calibrated for direct recruitment, developer mindshare, and brand leadership.
            </Text>
          </Column>

          {/* Tabular Matrix */}
          <Table style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #111111", rowBorder: "1px solid #D5D0C5", cellPadding: [7, 8] }}>
            <TableRow header={true} style={{ backgroundColor: "#111111" }}>
              <TableCell style={{ width: "40%", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>
                DELIVERABLE / BENEFIT
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>
                TITLE ($15K)
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>
                PLATINUM ($8K)
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>
                GOLD ($4K)
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#FFFFFF", fontSize: 9.5, fontWeight: 800 }}>
                SILVER ($2K)
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Keynote Address at Opening Ceremony</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>20 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>10 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#666666", fontSize: 9 }}>—</TableCell>
              <TableCell style={{ textAlign: "center", color: "#666666", fontSize: 9 }}>—</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "rgba(244, 241, 232, 0.70)" }}>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Exclusive Branded Track & Prize Pool</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Yes (Exclusive)</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Yes (Co-Branded)</TableCell>
              <TableCell style={{ textAlign: "center", color: "#8B2500", fontSize: 9, fontWeight: 700 }}>Category Prize</TableCell>
              <TableCell style={{ textAlign: "center", color: "#666666", fontSize: 9 }}>—</TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Recruiting & Expo Booth Space</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Prime 20x20 ft</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Standard 10x10 ft</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 700 }}>Dedicated Table</TableCell>
              <TableCell style={{ textAlign: "center", color: "#666666", fontSize: 9 }}>Shared Space</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "rgba(244, 241, 232, 0.70)" }}>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Full Opt-In Resume Book Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Pre-Event Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Event Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#8B2500", fontSize: 9, fontWeight: 700 }}>Post-Event Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#666666", fontSize: 9 }}>Summary Only</TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Dedicated Workshop / Hands-on Demo Slot</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>60 Mins (Prime)</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>45 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 700 }}>30 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#666666", fontSize: 9 }}>—</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "rgba(244, 241, 232, 0.70)" }}>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Mentor & Judge Seats on Panel</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>3 Judges + 5 Mentors</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>2 Judges + 3 Mentors</TableCell>
              <TableCell style={{ textAlign: "center", color: "#8B2500", fontSize: 9, fontWeight: 700 }}>1 Judge + 2 Mentors</TableCell>
              <TableCell style={{ textAlign: "center", color: "#555555", fontSize: 9 }}>1 Mentor</TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Logo on Official T-Shirts & Lanyards</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Prominent Sleeve</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Upper Back</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 700 }}>Mid Back</TableCell>
              <TableCell style={{ textAlign: "center", color: "#555555", fontSize: 9 }}>Lower Back</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "rgba(244, 241, 232, 0.70)" }}>
              <TableCell style={{ color: "#222222", fontSize: 9, fontWeight: 700 }}>Swag Bag Inserts & Digital Promo</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>Up to 3 Items</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 800 }}>2 Items</TableCell>
              <TableCell style={{ textAlign: "center", color: "#111111", fontSize: 9, fontWeight: 700 }}>1 Item</TableCell>
              <TableCell style={{ textAlign: "center", color: "#555555", fontSize: 9 }}>Digital Flyer</TableCell>
            </TableRow>
          </Table>

          <Column style={{ backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 2 }}>
            <Text style={{ fontSize: 11, fontWeight: 800, color: "#111111" }}>CUSTOM TIERS & BESPOKE ACTIVATIONS</Text>
            <Text style={{ fontSize: 9.5, color: "#444444", lineHeight: 1.4 }}>
              Looking for a specialized engagement (e.g. Title Hardware Lab Partner or Broadcast Sponsor)? We tailor bespoke packages to fit your hiring and developer adoption goals.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 4: BRANDING & DEVELOPER ADOPTION ROI                     */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 5 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              DEVELOPER ADOPTION & ROI
            </Text>
            <Heading level={2} style={{ fontSize: 26, fontWeight: 900, color: "#111111", lineHeight: 1.2 }}>
              Real Engagement, Not Passive Banners
            </Heading>
            <Text style={{ fontSize: 11.5, color: "#555555" }}>
              How our sponsorship formats guarantee tangible API adoption and authentic relationships with builders.
            </Text>
          </Column>

          <Row style={{ gap: 12 }}>
            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 16, gap: 5 }}>
              <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>1. Active API Integration</Text>
              <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.5 }}>
                Builders don't just see your logo—they install your SDKs, build on your cloud infrastructure, and benchmark your models. Sponsor prize categories directly mandate utilizing your technology stack.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 16, gap: 5 }}>
              <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>2. Unmatched Recruiting ROI</Text>
              <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.5 }}>
                Skip sterile 45-minute whiteboard interviews. Observe engineers under real-world pressure: how they architect solutions under ambiguity, collaborate in cross-functional squads, and debug errors.
              </Text>
            </Column>
          </Row>

          <Row style={{ gap: 12 }}>
            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 16, gap: 5 }}>
              <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>3. Live Workshops & Demos</Text>
              <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.5 }}>
                Host a packed hands-on technical workshop directly preceding hacking commencement. Educate 150+ engineers on your SDK primitives and distribute sandbox credits.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.88)", border: "1px solid #D5D0C5", borderRadius: 4, padding: 16, gap: 5 }}>
              <Text style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>4. Year-Round Media Longevity</Text>
              <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.5 }}>
                All submitted projects remain publicly listed on the {config.meta.name} showcase portal, linked to their public GitHub repositories and YouTube demo walkthroughs.
              </Text>
            </Column>
          </Row>

          <Column style={{ backgroundColor: "#EFECE4", border: "1px solid #D5D0C5", borderRadius: 4, padding: 14, gap: 4 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111", textTransform: "uppercase" }}>
              Current Confirmed Partners ({tiers.length} Tiers)
            </Text>
            <Text style={{ fontSize: 10.5, color: "#333333", lineHeight: 1.45 }}>
              Join leading developer ecosystem builders including {config.sponsors.map(s => s.name).join(", ")} and top industry accelerators.
            </Text>
          </Column>

          {/* Post-Event Analytics & Dossier */}
          <Column style={{ backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #111111", borderRadius: 4, padding: 12, gap: 3 }}>
            <Text style={{ fontSize: 11.5, fontWeight: 800, color: "#111111" }}>VERIFIED POST-EVENT ANALYTICS & RESUME DOSSIER</Text>
            <Text style={{ fontSize: 9.5, color: "#444444", lineHeight: 1.4 }}>
              Every partner receives an executive wrap-up report within 7 days containing verified API call metrics, participant survey sentiment, GitHub commit volume, and complete opt-in candidate profiles.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 5: CALL TO ACTION & ONBOARDING                          */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#FAF8F5",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 5 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#8B2500", letterSpacing: 2 }}>
              NEXT STEPS
            </Text>
            <Heading level={2} style={{ fontSize: 26, fontWeight: 900, color: "#111111", lineHeight: 1.2 }}>
              Secure Your Partnership
            </Heading>
            <Text style={{ fontSize: 11.5, color: "#555555" }}>
              Tier allocations are strictly capped to ensure premier visibility for each partner organization.
            </Text>
          </Column>

          <Column
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.88)",
              border: "1px solid #111111",
              borderRadius: 6,
              padding: 18,
              gap: 14,
            }}
          >
            <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111", letterSpacing: 1.5 }}>
              PARTNERSHIP CONFIRMATION PROCESS
            </Text>

            <Row>
              <Column style={{ width: "8%", alignItems: "center" }}>
                <Text style={{ fontSize: 15, fontWeight: 900, color: "#8B2500" }}>01</Text>
              </Column>
              <Column style={{ width: "92%", gap: 2 }}>
                <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>Select Your Tier & Custom Activations</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>Confirm your desired sponsorship category and any custom prize tracks with our organizer desk.</Text>
              </Column>
            </Row>

            <Row>
              <Column style={{ width: "8%", alignItems: "center" }}>
                <Text style={{ fontSize: 15, fontWeight: 900, color: "#8B2500" }}>02</Text>
              </Column>
              <Column style={{ width: "92%", gap: 2 }}>
                <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>Sponsorship Agreement & Invoicing</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>We issue a standard mutual sponsorship agreement with ACH / Wire transfer payment terms.</Text>
              </Column>
            </Row>

            <Row>
              <Column style={{ width: "8%", alignItems: "center" }}>
                <Text style={{ fontSize: 15, fontWeight: 900, color: "#8B2500" }}>03</Text>
              </Column>
              <Column style={{ width: "92%", gap: 2 }}>
                <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111" }}>Brand Assets & Onboarding</Text>
                <Text style={{ fontSize: 10, color: "#555555" }}>Submit your vector SVGs, booth logistics, mentor names, and workshop titles 14 days before the event.</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 13.5, fontWeight: 800, color: "#111111" }}>
              Direct Contact & Inquiries
            </Text>

            <Row style={{ gap: 12 }}>
              <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Sponsorship Chair</Text>
                <Text style={{ fontSize: 12.5, fontWeight: 800, color: "#111111" }}>Sponsorship Desk</Text>
                <Text style={{ fontSize: 11.5, color: "#8B2500", fontWeight: 700 }}>{config.meta.organizerEmail}</Text>
              </Column>
              <Column style={{ width: "50%", backgroundColor: "rgba(255, 255, 255, 0.85)", border: "1px solid #D5D0C5", padding: 14, borderRadius: 4, gap: 3 }}>
                <Text style={{ fontSize: 10, color: "#666666", textTransform: "uppercase" }}>Official Website</Text>
                <Text style={{ fontSize: 12.5, fontWeight: 800, color: "#111111" }}>{config.meta.name} Portal</Text>
                <Text style={{ fontSize: 11.5, color: "#8B2500", fontWeight: 700 }}>{config.meta.websiteUrl}</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ padding: [14, 18], backgroundColor: "#EFECE4", border: "1px solid #111111", borderRadius: 4, alignItems: "center", gap: 3 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#111111", textAlign: "center" }}>
              {config.meta.name} {config.meta.edition} • {config.location.venueName}, {config.location.city}
            </Text>
            <Text style={{ fontSize: 10, color: "#666666", textAlign: "center" }}>
              Empowering the next generation of builders. Thank you for your leadership and support.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>
    </Document>
  );
}
