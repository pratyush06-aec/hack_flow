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

export interface SponsorshipTierInfo {
  name: string;
  price: string;
  deliverables?: string[];
}

export interface SponsorshipBrochureProps {
  config: EventConfig;
  customTiers?: SponsorshipTierInfo[];
}

const defaultTiers: SponsorshipTierInfo[] = [
  { name: "Title Sponsor", price: "$15,000" },
  { name: "Platinum Partner", price: "$8,000" },
  { name: "Gold Supporter", price: "$4,000" },
  { name: "Silver Contributor", price: "$2,000" },
];

/**
 * SponsorshipBrochure: High-resolution printable multi-page PDF brochure for potential sponsors.
 * Includes:
 * Page 1: Hero Cover page with hackathon branding, dates, and organizer credentials
 * Page 2: Executive summary, mission vision, and verified participant demographics
 * Page 3: Comprehensive sponsorship tier matrix with tabular comparison
 * Page 4: Branding opportunities, hardware lab, and ROI deliverables
 * Page 5: Closing call to action, organizer contacts, and onboarding wire details
 */
export function SponsorshipBrochure({ config, customTiers }: SponsorshipBrochureProps) {
  const theme = createEventTheme(config.branding);
  const tiers = customTiers || defaultTiers;

  return (
    <Document
      theme={theme}
      title={`${config.meta.name} - Official Sponsorship Prospectus`}
      size="A4"
      orientation="portrait"
      margin={32}
      style={{
        backgroundColor: config.branding.colors.background,
        color: config.branding.colors.text,
        fontFamily: config.branding.fonts.body,
      }}
    >
      {/* Running Header across all pages */}
      <PageHeader
        style={{
          border: `1px solid ${config.branding.colors.border}`,
          padding: 8,
          backgroundColor: "#0F172A",
        }}
      >
        <Row style={{ alignItems: "center" }}>
          <Column style={{ width: "50%" }}>
            <Text style={{ fontSize: 9, fontWeight: 700, color: "#94A3B8" }}>
              {config.meta.name.toUpperCase()} {config.meta.edition} • SPONSORSHIP PROSPECTUS
            </Text>
          </Column>
          <Column style={{ width: "50%", alignItems: "end" }}>
            <Text style={{ fontSize: 9, color: "#64748B" }}>
              {config.dates.displayDate} • {config.location.city}
            </Text>
          </Column>
        </Row>
      </PageHeader>

      {/* Running Footer across all pages */}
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
              Confidential • © {new Date().getFullYear()} {config.meta.organizerName}. All rights reserved.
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
      {/* PAGE 1: COVER PAGE                                           */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 20 }}>
          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 11, fontWeight: 800, color: "#2DD4BF", letterSpacing: 2 }}>
              OFFICIAL PARTNERSHIP INVITATION
            </Text>
            <Heading level={1} style={{ fontSize: 32, fontWeight: 900, color: "#F8FAFC", lineHeight: 1.15 }}>
              {config.meta.name}
            </Heading>
            <Text style={{ fontSize: 14, color: "#94A3B8", fontWeight: 500 }}>
              {config.meta.edition} • {config.meta.tagline}
            </Text>
          </Column>

          <Divider style={{ borderTop: "2px solid #2DD4BF" }} />

          <Column
            style={{
              backgroundColor: "#0F172A",
              border: `1px solid ${config.branding.colors.border}`,
              borderRadius: 10,
              padding: 20,
              gap: 14,
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: 700, color: "#2DD4BF", textTransform: "uppercase" }}>
              Event Overview & Key Facts
            </Text>

            <Row>
              <Column style={{ width: "33%", gap: 4 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Dates</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#F8FAFC" }}>{config.dates.displayDate}</Text>
              </Column>
              <Column style={{ width: "33%", gap: 4 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Duration</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#F8FAFC" }}>36 Hours Non-Stop</Text>
              </Column>
              <Column style={{ width: "33%", gap: 4 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Venue</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#F8FAFC" }}>{config.location.venueName}</Text>
              </Column>
            </Row>

            <Row>
              <Column style={{ width: "33%", gap: 4 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Audience</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#2DD4BF" }}>500+ Selected Builders</Text>
              </Column>
              <Column style={{ width: "33%", gap: 4 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Organized By</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#F8FAFC" }}>{config.meta.organizerName}</Text>
              </Column>
              <Column style={{ width: "33%", gap: 4 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Format</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#F8FAFC" }}>In-Person Competitive</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 13, fontWeight: 700, color: "#F8FAFC" }}>
              Why Partner With {config.meta.name}?
            </Text>
            <Text style={{ fontSize: 11, color: "#CBD5E1", lineHeight: 1.5 }}>
              {config.meta.tagline}. HackFlow unites top engineers, researchers, and innovators to solve critical real-world challenges across autonomous systems, distributed intelligence, and developer tooling. As a sponsor, your organization receives direct access to high-caliber engineering talent, developer adoption of your APIs, and authentic brand prestige.
            </Text>
          </Column>

          <Column style={{ padding: [12, 16], backgroundColor: "#1E293B", borderRadius: 8 }}>
            <Text style={{ fontSize: 10, color: "#94A3B8" }}>
              Inquiries: <Span style={{ color: "#2DD4BF", fontWeight: 700 }}>{config.meta.organizerEmail}</Span> • Official Portal: <Span style={{ color: "#F8FAFC" }}>{config.meta.websiteUrl}</Span>
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 2: EXECUTIVE SUMMARY & DEMOGRAPHICS                      */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
              IMPACT & DEMOGRAPHICS
            </Text>
            <Heading level={2} style={{ fontSize: 22, fontWeight: 800, color: "#F8FAFC" }}>
              A Premier Talent Ecosystem
            </Heading>
            <Text style={{ fontSize: 10, color: "#94A3B8" }}>
              Curated through an intensive merit-based selection process with an acceptance rate under 18%.
            </Text>
          </Column>

          {/* 3 Demographic Stat Highlights */}
          <Row style={{ gap: 10 }}>
            <Column style={{ width: "33%", backgroundColor: "#0F172A", border: `1px solid ${config.branding.colors.border}`, borderRadius: 8, padding: 12, gap: 4 }}>
              <Text style={{ fontSize: 20, fontWeight: 900, color: "#2DD4BF" }}>500+</Text>
              <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Attending Hackers</Text>
              <Text style={{ fontSize: 9, color: "#64748B" }}>Hand-selected developers from 45+ universities.</Text>
            </Column>
            <Column style={{ width: "33%", backgroundColor: "#0F172A", border: `1px solid ${config.branding.colors.border}`, borderRadius: 8, padding: 12, gap: 4 }}>
              <Text style={{ fontSize: 20, fontWeight: 900, color: "#38BDF8" }}>85%</Text>
              <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>CS / Engineering Majors</Text>
              <Text style={{ fontSize: 9, color: "#64748B" }}>Specializing in AI, cloud infrastructure, and systems.</Text>
            </Column>
            <Column style={{ width: "33%", backgroundColor: "#0F172A", border: `1px solid ${config.branding.colors.border}`, borderRadius: 8, padding: 12, gap: 4 }}>
              <Text style={{ fontSize: 20, fontWeight: 900, color: "#A855F7" }}>120+</Text>
              <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Working Prototypes</Text>
              <Text style={{ fontSize: 9, color: "#64748B" }}>Shipped live within 36 hours and evaluated by leaders.</Text>
            </Column>
          </Row>

          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 12, fontWeight: 700, color: "#F8FAFC" }}>
              Participant Seniority Breakdown
            </Text>
            <Row style={{ gap: 8 }}>
              <Column style={{ width: "30%", backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#2DD4BF" }}>Senior Undergrad (45%)</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Actively seeking full-time SWE & AI roles.</Text>
              </Column>
              <Column style={{ width: "30%", backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#38BDF8" }}>Junior & Sophomore (35%)</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>High-potential summer internship candidates.</Text>
              </Column>
              <Column style={{ width: "40%", backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#A855F7" }}>Graduate & Researchers (20%)</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Specialized in machine learning and distributed systems.</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ gap: 8 }}>
            <Text style={{ fontSize: 12, fontWeight: 700, color: "#F8FAFC" }}>
              The 6 Hackathon Innovation Tracks
            </Text>
            <Row style={{ gap: 8 }}>
              {config.tracks.slice(0, 3).map((track) => (
                <Column key={track.id} style={{ width: "33%", backgroundColor: "#0F172A", border: "1px solid #1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                  <Text style={{ fontSize: 10, fontWeight: 700, color: "#2DD4BF" }}>{track.title}</Text>
                  <Text style={{ fontSize: 8, color: "#94A3B8", lineHeight: 1.3 }}>{track.description}</Text>
                </Column>
              ))}
            </Row>
            <Row style={{ gap: 8 }}>
              {config.tracks.slice(3, 6).map((track) => (
                <Column key={track.id} style={{ width: "33%", backgroundColor: "#0F172A", border: "1px solid #1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
                  <Text style={{ fontSize: 10, fontWeight: 700, color: "#38BDF8" }}>{track.title}</Text>
                  <Text style={{ fontSize: 8, color: "#94A3B8", lineHeight: 1.3 }}>{track.description}</Text>
                </Column>
              ))}
            </Row>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 3: SPONSORSHIP TIER MATRIX                               */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 14 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
              PARTNERSHIP TIERS
            </Text>
            <Heading level={2} style={{ fontSize: 22, fontWeight: 800, color: "#F8FAFC" }}>
              Deliverables & Investment Matrix
            </Heading>
            <Text style={{ fontSize: 10, color: "#94A3B8" }}>
              Structured tiers calibrated for direct recruitment, developer mindshare, and brand leadership.
            </Text>
          </Column>

          {/* Tabular Matrix */}
          <Table style={{ width: "100%", backgroundColor: "#0F172A", border: "1px solid #1E293B", rowBorder: "1px solid #1E293B", cellPadding: [6, 8] }}>
            <TableRow header={true} style={{ backgroundColor: "#1E293B" }}>
              <TableCell style={{ width: "40%", color: "#F8FAFC", fontSize: 9, fontWeight: 800 }}>
                DELIVERABLE / BENEFIT
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#2DD4BF", fontSize: 9, fontWeight: 800 }}>
                TITLE ($15K)
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#38BDF8", fontSize: 9, fontWeight: 800 }}>
                PLATINUM ($8K)
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#F59E0B", fontSize: 9, fontWeight: 800 }}>
                GOLD ($4K)
              </TableCell>
              <TableCell style={{ width: "15%", textAlign: "center", color: "#94A3B8", fontSize: 9, fontWeight: 800 }}>
                SILVER ($2K)
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Keynote Address at Opening Ceremony</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>20 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>10 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#64748B", fontSize: 8 }}>—</TableCell>
              <TableCell style={{ textAlign: "center", color: "#64748B", fontSize: 8 }}>—</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "#0B1120" }}>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Exclusive Branded Track & Prize Pool</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>Yes (Exclusive)</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>Yes (Co-Branded)</TableCell>
              <TableCell style={{ textAlign: "center", color: "#F59E0B", fontSize: 8 }}>Category Prize</TableCell>
              <TableCell style={{ textAlign: "center", color: "#64748B", fontSize: 8 }}>—</TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Recruiting & Expo Booth Space</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>Prime 20x20 ft</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>Standard 10x10 ft</TableCell>
              <TableCell style={{ textAlign: "center", color: "#F59E0B", fontSize: 8 }}>Dedicated Table</TableCell>
              <TableCell style={{ textAlign: "center", color: "#64748B", fontSize: 8 }}>Shared Space</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "#0B1120" }}>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Full Opt-In Resume Book Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>Pre-Event Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>Event Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#F59E0B", fontSize: 8 }}>Post-Event Access</TableCell>
              <TableCell style={{ textAlign: "center", color: "#64748B", fontSize: 8 }}>Summary Only</TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Dedicated Workshop / Hands-on Demo Slot</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>60 Mins (Prime)</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>45 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#F59E0B", fontSize: 8 }}>30 Mins</TableCell>
              <TableCell style={{ textAlign: "center", color: "#64748B", fontSize: 8 }}>—</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "#0B1120" }}>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Mentor & Judge Seats on Panel</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>3 Judges + 5 Mentors</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>2 Judges + 3 Mentors</TableCell>
              <TableCell style={{ textAlign: "center", color: "#F59E0B", fontSize: 8 }}>1 Judge + 2 Mentors</TableCell>
              <TableCell style={{ textAlign: "center", color: "#94A3B8", fontSize: 8 }}>1 Mentor</TableCell>
            </TableRow>

            <TableRow>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Logo on Official T-Shirts & Lanyards</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>Prominent Sleeve</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>Upper Back</TableCell>
              <TableCell style={{ textAlign: "center", color: "#F59E0B", fontSize: 8 }}>Mid Back</TableCell>
              <TableCell style={{ textAlign: "center", color: "#94A3B8", fontSize: 8 }}>Lower Back</TableCell>
            </TableRow>

            <TableRow style={{ backgroundColor: "#0B1120" }}>
              <TableCell style={{ color: "#CBD5E1", fontSize: 8 }}>Swag Bag Inserts & Digital Promo</TableCell>
              <TableCell style={{ textAlign: "center", color: "#2DD4BF", fontSize: 8, fontWeight: 700 }}>Up to 3 Items</TableCell>
              <TableCell style={{ textAlign: "center", color: "#38BDF8", fontSize: 8, fontWeight: 700 }}>2 Items</TableCell>
              <TableCell style={{ textAlign: "center", color: "#F59E0B", fontSize: 8 }}>1 Item</TableCell>
              <TableCell style={{ textAlign: "center", color: "#94A3B8", fontSize: 8 }}>Digital Flyer</TableCell>
            </TableRow>
          </Table>

          <Column style={{ backgroundColor: "#1E293B", padding: 10, borderRadius: 6, gap: 2 }}>
            <Text style={{ fontSize: 9, fontWeight: 700, color: "#2DD4BF" }}>CUSTOM TIERS & BESPOKE ACTIVATIONS</Text>
            <Text style={{ fontSize: 8, color: "#94A3B8", lineHeight: 1.3 }}>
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
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
              DEVELOPER ADOPTION & ROI
            </Text>
            <Heading level={2} style={{ fontSize: 22, fontWeight: 800, color: "#F8FAFC" }}>
              Real Engagement, Not Passive Banners
            </Heading>
            <Text style={{ fontSize: 10, color: "#94A3B8" }}>
              How our sponsorship formats guarantee tangible API adoption and authentic relationships with builders.
            </Text>
          </Column>

          <Row style={{ gap: 10 }}>
            <Column style={{ width: "50%", backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, padding: 12, gap: 6 }}>
              <Text style={{ fontSize: 11, fontWeight: 800, color: "#2DD4BF" }}>1. Active API Integration</Text>
              <Text style={{ fontSize: 9, color: "#CBD5E1", lineHeight: 1.4 }}>
                Builders don't just see your logo—they install your SDKs, build on your cloud infrastructure, and benchmark your models. Sponsor prize categories directly mandate utilizing your technology stack.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, padding: 12, gap: 6 }}>
              <Text style={{ fontSize: 11, fontWeight: 800, color: "#38BDF8" }}>2. Unmatched Recruiting ROI</Text>
              <Text style={{ fontSize: 9, color: "#CBD5E1", lineHeight: 1.4 }}>
                Skip sterile 45-minute whiteboard interviews. Observe engineers under real-world pressure: how they architect solutions under ambiguity, collaborate in cross-functional squads, and debug errors.
              </Text>
            </Column>
          </Row>

          <Row style={{ gap: 10 }}>
            <Column style={{ width: "50%", backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, padding: 12, gap: 6 }}>
              <Text style={{ fontSize: 11, fontWeight: 800, color: "#A855F7" }}>3. Live Workshops & Demos</Text>
              <Text style={{ fontSize: 9, color: "#CBD5E1", lineHeight: 1.4 }}>
                Host a packed hands-on technical workshop directly preceding hacking commencement. Educate 150+ engineers on your SDK primitives and distribute sandbox credits.
              </Text>
            </Column>

            <Column style={{ width: "50%", backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, padding: 12, gap: 6 }}>
              <Text style={{ fontSize: 11, fontWeight: 800, color: "#F59E0B" }}>4. Year-Round Media Longevity</Text>
              <Text style={{ fontSize: 9, color: "#CBD5E1", lineHeight: 1.4 }}>
                All submitted projects remain publicly listed on the {config.meta.name} showcase portal, linked to their public GitHub repositories and YouTube demo walkthroughs.
              </Text>
            </Column>
          </Row>

          <Column style={{ backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 8, padding: 12, gap: 6 }}>
            <Text style={{ fontSize: 10, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>
              Current Confirmed Partners ({tiers.length} Tiers)
            </Text>
            <Text style={{ fontSize: 9, color: "#CBD5E1" }}>
              Join leading developer ecosystem builders including {config.sponsors.map(s => s.name).join(", ")} and top industry accelerators.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>

      {/* ============================================================ */}
      {/* PAGE 5: CALL TO ACTION & ONBOARDING                          */}
      {/* ============================================================ */}
      <Document.Page
        style={{
          backgroundColor: "#0B1120",
        }}
      >
        <DocumentWatermarkPage style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 10, fontWeight: 800, color: "#2DD4BF", letterSpacing: 1.5 }}>
              NEXT STEPS
            </Text>
            <Heading level={2} style={{ fontSize: 24, fontWeight: 800, color: "#F8FAFC" }}>
              Secure Your Partnership
            </Heading>
            <Text style={{ fontSize: 10, color: "#94A3B8" }}>
              Tier allocations are strictly capped to ensure premier visibility for each partner organization.
            </Text>
          </Column>

          <Column
            style={{
              backgroundColor: "#0F172A",
              border: "1px solid #2DD4BF",
              borderRadius: 10,
              padding: 16,
              gap: 12,
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#2DD4BF" }}>
              Partnership Confirmation Process
            </Text>

            <Row>
              <Column style={{ width: "8%", alignItems: "center" }}>
                <Text style={{ fontSize: 12, fontWeight: 900, color: "#2DD4BF" }}>01</Text>
              </Column>
              <Column style={{ width: "92%", gap: 2 }}>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Select Your Tier & Custom Activations</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Confirm your desired sponsorship category and any custom prize tracks with our organizer desk.</Text>
              </Column>
            </Row>

            <Row>
              <Column style={{ width: "8%", alignItems: "center" }}>
                <Text style={{ fontSize: 12, fontWeight: 900, color: "#38BDF8" }}>02</Text>
              </Column>
              <Column style={{ width: "92%", gap: 2 }}>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Sponsorship Agreement & Invoicing</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>We issue a standard mutual sponsorship agreement with ACH / Wire transfer payment terms.</Text>
              </Column>
            </Row>

            <Row>
              <Column style={{ width: "8%", alignItems: "center" }}>
                <Text style={{ fontSize: 12, fontWeight: 900, color: "#A855F7" }}>03</Text>
              </Column>
              <Column style={{ width: "92%", gap: 2 }}>
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#F8FAFC" }}>Brand Assets & Onboarding</Text>
                <Text style={{ fontSize: 8, color: "#94A3B8" }}>Submit your vector SVGs, booth logistics, mentor names, and workshop titles 14 days before the event.</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ gap: 10 }}>
            <Text style={{ fontSize: 12, fontWeight: 800, color: "#F8FAFC" }}>
              Direct Contact & Inquiries
            </Text>

            <Row style={{ gap: 10 }}>
              <Column style={{ width: "50%", backgroundColor: "#1E293B", padding: 12, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Sponsorship Chair</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#F8FAFC" }}>Sponsorship Desk</Text>
                <Text style={{ fontSize: 10, color: "#2DD4BF" }}>{config.meta.organizerEmail}</Text>
              </Column>
              <Column style={{ width: "50%", backgroundColor: "#1E293B", padding: 12, borderRadius: 6, gap: 2 }}>
                <Text style={{ fontSize: 9, color: "#64748B", textTransform: "uppercase" }}>Official Website</Text>
                <Text style={{ fontSize: 11, fontWeight: 700, color: "#F8FAFC" }}>{config.meta.name} Portal</Text>
                <Text style={{ fontSize: 10, color: "#38BDF8" }}>{config.meta.websiteUrl}</Text>
              </Column>
            </Row>
          </Column>

          <Column style={{ padding: [12, 16], backgroundColor: "#0F172A", border: "1px solid #1E293B", borderRadius: 6, alignItems: "center" }}>
            <Text style={{ fontSize: 10, fontWeight: 700, color: "#2DD4BF", textAlign: "center" }}>
              {config.meta.name} {config.meta.edition} • {config.location.venueName}, {config.location.city}
            </Text>
            <Text style={{ fontSize: 8, color: "#64748B", textAlign: "center" }}>
              Empowering the next generation of builders. Thank you for your leadership and support.
            </Text>
          </Column>
        </DocumentWatermarkPage>
      </Document.Page>
    </Document>
  );
}
