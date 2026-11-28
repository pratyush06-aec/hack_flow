import {
  Page,
  Section,
  Row,
  Column,
  Grid,
  Heading,
  Text,
  Image,
  Divider,
  Button,
  Html,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { sampleEventConfig } from "@/data/sample-event";
import { editorialTheme } from "@/themes/editorial-theme";
import { EditorialHeader } from "@/components/editorial/EditorialHeader";
import { EditorialFooter } from "@/components/editorial/EditorialFooter";
import { EditorialBox } from "@/components/editorial/EditorialBox";

export interface EventWebsiteProps {
  config?: EventConfig;
}

/**
 * EventWebsite: Swiss Minimalist Editorial Hackathon Website.
 * Directly translated from the Lenbachhaus editorial reference (landing_news.jpg).
 * Characterized by:
 * - Pure monochromatic palette (#FFFFFF, #111111, #666666, #DADADA) with rare vermilion (#C53B2C) accents.
 * - Heavy grotesque uppercase headlines and micro-spaced metadata labels.
 * - Architectural asymmetric grids, 1px rules, zero neon glows or rounded cards.
 * - Genuinely rendered via Hyper Elements Page root.
 */
export default function EventWebsite({ config = sampleEventConfig }: EventWebsiteProps) {
  const { meta, dates, location, tracks, prizes, schedule, sponsors, stakeholders, faqs } = config;

  return (
    <Page
      title={`${meta.name.toUpperCase()} — ${meta.tagline}`}
      description={`${meta.name}: ${meta.tagline}. Taking place ${dates.displayDate} at ${location.venueName}, ${location.city}. $50,000 in bounties.`}
      width={1280}
      theme={editorialTheme}
      style={{
        backgroundColor: "#FFFFFF",
        color: "#111111",
        gap: 0,
        fontFamily: "'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* 1. EDITORIAL HEADER & MASTHEAD */}
      <EditorialHeader meta={meta} dates={dates} registrationUrl="#register" />

      <Divider style={{ borderTop: "1px solid #DADADA" }} />

      {/* 2. HERO SECTION */}
      <Section
        style={{
          padding: [40, 32, 28, 32],
          backgroundColor: "#FFFFFF",
          gap: 20,
        }}
      >
        {/* Edition Micro-label (Fitted cleanly on one single line across all viewports) */}
        <Row style={{ justifyContent: "start", alignItems: "center" }}>
          <Text
            style={{
              fontSize: 10,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#666666",
              fontWeight: 600,
              mobile: { fontSize: 8.5, letterSpacing: 0.8 },
            }}
          >
            {meta.edition.toUpperCase()} • SAN FRANCISCO SPRINTS
          </Text>
        </Row>

        {/* Hero Display Headline: Split Name and Year cleanly into two separate distinct lines (Y fully fits on line 1) */}
        <Column style={{ gap: 4, alignItems: "start" }}>
          <Heading
            level={1}
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: -3,
              color: "#111111",
              mobile: { fontSize: 26, letterSpacing: -0.5, lineHeight: 1.0 },
            }}
          >
            HACKVELOCITY
          </Heading>
          <Heading
            level={1}
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: -3,
              color: "#111111",
              mobile: { fontSize: 26, letterSpacing: -0.5, lineHeight: 1.0 },
            }}
          >
            2026
          </Heading>
        </Column>

        {/* Hero Subtitle Statement */}
        <Heading
          level={2}
          style={{
            fontSize: 24,
            fontWeight: 400,
            lineHeight: 1.3,
            color: "#333333",
            letterSpacing: -0.5,
          }}
        >
          {meta.tagline}
        </Heading>

        {/* Featured Editorial Architecture Photograph */}
        <Image
          src={{
            src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1280&h=520&fit=crop&q=80",
            width: 1200,
            height: 480,
          }}
          alt="Hackathon innovation pavilion architecture"
          style={{
            width: "100%",
          }}
        />

        {/* Photo Caption & Logistics Row - SPREAD ACROSS FULL WIDTH */}
        <Row
          style={{
            justifyContent: "space-between",
            alignItems: "center",
            padding: [8, 0],
          }}
        >
          <Text
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              flex: 1,
              textAlign: "left",
            }}
          >
            DATE: {dates.displayDate.toUpperCase()}
          </Text>

          <Text
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "#444444",
              flex: 2,
              textAlign: "center",
            }}
          >
            VENUE: {location.venueName.toUpperCase()} — {location.city.toUpperCase()}
          </Text>

          <Text
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#C53B2C",
              flex: 1,
              textAlign: "right",
            }}
          >
            BOUNTY: {prizes[0]?.amount || "$50,000"} PURSE
          </Text>
        </Row>
      </Section>

      <Divider style={{ borderTop: "1px solid #111111" }} />

      {/* 3. EVENT IN NUMBERS & ARCHITECTURAL FEATURE BOX */}
      <Section
        style={{
          padding: [48, 32],
          backgroundColor: "#F4F4F0",
          gap: 32,
        }}
      >
        {/* SPREAD ACROSS FULL WIDTH */}
        <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
          <Heading
            level={2}
            style={{
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: -1,
              color: "#111111",
              flex: "none",
            }}
          >
            THE SPRINT IN METRICS
          </Heading>
          <Text
            style={{
              fontSize: 10,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#666666",
              fontWeight: 700,
              flex: 1,
              textAlign: "right",
            }}
          >
            EMPIRICAL DATA • AUDITED 2026
          </Text>
        </Row>

        <Row style={{ gap: 32, alignItems: "start" }} stackOnMobile={true}>
          {/* Left: 6-metric Broadsheet Grid (60%) - SPREAD EVENLY ACROSS FULL WIDTH */}
          <Column style={{ flex: 1.5, gap: 24 }}>
            <Grid columns={3} stackOnMobile={false} style={{ gap: 24, mobile: { gap: 14 } }}>
              <Column style={{ gap: 4, alignItems: "center" }}>
                <Heading level={1} style={{ fontSize: 52, fontWeight: 800, color: "#111111", lineHeight: 1.0, textAlign: "center", mobile: { fontSize: 32 } }}>
                  36
                </Heading>
                <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1.5, color: "#666666", textTransform: "uppercase", textAlign: "center" }}>
                  Hours of Building
                </Text>
              </Column>

              <Column style={{ gap: 4, alignItems: "center" }}>
                <Heading level={1} style={{ fontSize: 52, fontWeight: 800, color: "#111111", lineHeight: 1.0, textAlign: "center", mobile: { fontSize: 32 } }}>
                  500+
                </Heading>
                <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1.5, color: "#666666", textTransform: "uppercase", textAlign: "center" }}>
                  Selected Hackers
                </Text>
              </Column>

              <Column style={{ gap: 4, alignItems: "center" }}>
                <Heading level={1} style={{ fontSize: 52, fontWeight: 800, color: "#111111", lineHeight: 1.0, textAlign: "center", mobile: { fontSize: 32 } }}>
                  04
                </Heading>
                <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1.5, color: "#666666", textTransform: "uppercase", textAlign: "center" }}>
                  Max Team Capacity
                </Text>
              </Column>

              <Column style={{ gap: 4, alignItems: "center" }}>
                <Heading level={1} style={{ fontSize: 52, fontWeight: 800, color: "#C53B2C", lineHeight: 1.0, textAlign: "center", mobile: { fontSize: 32 } }}>
                  $50K
                </Heading>
                <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1.5, color: "#666666", textTransform: "uppercase", textAlign: "center" }}>
                  Total Prize Pool
                </Text>
              </Column>

              <Column style={{ gap: 4, alignItems: "center" }}>
                <Heading level={1} style={{ fontSize: 52, fontWeight: 800, color: "#111111", lineHeight: 1.0, textAlign: "center", mobile: { fontSize: 32 } }}>
                  40+
                </Heading>
                <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1.5, color: "#666666", textTransform: "uppercase", textAlign: "center" }}>
                  Research Labs
                </Text>
              </Column>

              <Column style={{ gap: 4, alignItems: "center" }}>
                <Heading level={1} style={{ fontSize: 52, fontWeight: 800, color: "#111111", lineHeight: 1.0, textAlign: "center", mobile: { fontSize: 32 } }}>
                  100%
                </Heading>
                <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1.5, color: "#666666", textTransform: "uppercase", textAlign: "center" }}>
                  Open Creator IP
                </Text>
              </Column>
            </Grid>
          </Column>

          {/* Right: Framed Architectural Box (Direct Lenbachhaus translation) (40%) */}
          <Column style={{ flex: 1 }}>
            <EditorialBox
              label="INSTITUTIONAL GUARANTEE"
              title="ZERO CLAWBACKS. COMPLETE IP FREEDOM."
              description="Every line of source code, neural architecture, hardware schematic, and deployment artifact generated during HackVelocity remains 100% the unencumbered intellectual property of the creators. Zero forced licensing, zero equity requirements."
              borderWidth={2}
            />
          </Column>
        </Row>
      </Section>

      <Divider style={{ borderTop: "1px solid #DADADA" }} />

      {/* 4. ABOUT SECTION (ASYMMETRIC EDITORIAL LAYOUT) */}
      <Section
        style={{
          padding: [56, 32],
          backgroundColor: "#FFFFFF",
          gap: 32,
        }}
      >
        <Row style={{ gap: 48, alignItems: "start" }} stackOnMobile={true}>
          {/* Left Column: Mission & Vision (35%) */}
          <Column style={{ flex: 1, gap: 16 }}>
            <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#C53B2C" }}>
              CONSTITUTION & VISION
            </Text>

            <Heading
              level={2}
              style={{
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: -1.5,
                lineHeight: 1.05,
                color: "#111111",
              }}
            >
              ABOUT THE HACKATHON
            </Heading>

            <Text style={{ fontSize: 14, lineHeight: 1.6, color: "#333333" }}>
              {meta.name} is organized by {meta.organizerName} as an uncompromising crucible for deep technical talent.
              We reject vanity prototypes in favor of production-grade systems: autonomous agent workflows, distributed state synchronizers, verifiable cryptography, and edge intelligence.
            </Text>

            <Text style={{ fontSize: 13, lineHeight: 1.6, color: "#666666" }}>
              Participants receive round-the-clock technical mentorship from principal architects, compute credits from leading frontier labs, and dedicated exhibition booths evaluated by institutional venture partners.
            </Text>

            <Button
              href="#tracks"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #111111",
                color: "#111111",
                padding: [12, 20],
                borderRadius: 0,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              VIEW RESEARCH TRACKS →
            </Button>
          </Column>

          {/* Right Column: High-Resolution Workspace Imagery (65%) */}
          <Column style={{ flex: 1.8, gap: 12 }}>
            <Image
              src={{
                src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&h=540&fit=crop&q=80",
                width: 900,
                height: 520,
              }}
              alt="Engineers collaborating in modern hackathon pavilion"
              style={{ width: "100%" }}
            />
            <Row style={{ justifyContent: "space-between" }}>
              <Text style={{ fontSize: 10, color: "#777777", letterSpacing: 1, textTransform: "uppercase" }}>
                FIG 1.0 — COLLABORATIVE SYSTEMS LAB AT THE METROPOLIS CENTER
              </Text>
              <Text style={{ fontSize: 10, color: "#777777", letterSpacing: 1, textTransform: "uppercase" }}>
                SAN FRANCISCO, CALIFORNIA
              </Text>
            </Row>
          </Column>
        </Row>
      </Section>

      <Divider style={{ borderTop: "1px solid #111111" }} />

      {/* 5. TRACKS & CHALLENGES (EDITORIAL GRID) - SPREAD ACROSS FULL WIDTH */}
      <Section
        style={{
          padding: [56, 32],
          backgroundColor: "#FFFFFF",
          gap: 32,
        }}
      >
        <Row style={{ justifyContent: "space-between", alignItems: "end" }}>
          <Column style={{ gap: 6, flex: "none" }}>
            <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#666666" }}>
              RESEARCH DOMAINS & SPECS
            </Text>
            <Heading
              level={2}
              style={{
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: -1.5,
                color: "#111111",
                lineHeight: 1.05,
              }}
            >
              TRACKS & CHALLENGES
            </Heading>
          </Column>
          <Text
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: "#C53B2C",
              textTransform: "uppercase",
              flex: 1,
              textAlign: "right",
            }}
          >
            04 FORMAL CATEGORIES
          </Text>
        </Row>

        <Grid columns={2} style={{ gap: 24 }}>
          {tracks.map((track, idx) => (
            <Column
              key={track.id}
              style={{
                padding: 24,
                gap: 12,
                border: "1px solid #DADADA",
                borderRadius: 0,
                backgroundColor: "#FFFFFF",
              }}
            >
              <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
                <Text style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 2, color: "#C53B2C" }}>
                  TRACK 0{idx + 1}
                </Text>
                {track.bounty && (
                  <Text style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#111111", textTransform: "uppercase" }}>
                    {track.bounty}
                  </Text>
                )}
              </Row>

              <Heading
                level={3}
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: -0.5,
                  color: "#111111",
                }}
              >
                {track.title.toUpperCase()}
              </Heading>

              <Text style={{ fontSize: 13, color: "#555555", lineHeight: 1.5 }}>
                {track.description}
              </Text>
            </Column>
          ))}
        </Grid>
      </Section>

      <Divider style={{ borderTop: "1px solid #DADADA" }} />

      {/* 6. CHRONOLOGICAL RUN-OF-THE-SHOW (SCHEDULE) */}
      <Section
        style={{
          padding: [56, 32],
          backgroundColor: "#F4F4F0",
          gap: 28,
        }}
      >
        <Row style={{ justifyContent: "space-between", alignItems: "end" }}>
          <Column style={{ gap: 6, flex: "none" }}>
            <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#666666" }}>
              SYNCHRONIZED TIMETABLE
            </Text>
            <Heading
              level={2}
              style={{
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: -1.5,
                color: "#111111",
                lineHeight: 1.05,
              }}
            >
              RUN-OF-THE-SHOW
            </Heading>
          </Column>
          <Text
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: "#111111",
              textTransform: "uppercase",
              flex: 1,
              textAlign: "right",
            }}
          >
            ALL TIMES PACIFIC (UTC-7)
          </Text>
        </Row>

        <Column style={{ gap: 0, border: "1px solid #DADADA", backgroundColor: "#FFFFFF" }}>
          {schedule.slice(0, 6).map((item) => (
            <Column key={item.id} style={{ gap: 0 }}>
              <Row
                style={{
                  padding: [18, 28],
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
                stackOnMobile={true}
              >
                {/* 1. Time Column (Fixed Width on left) */}
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1,
                    color: "#111111",
                    width: 95,
                    flex: "none",
                  }}
                >
                  {item.time}
                </Text>

                {/* 2. Title & Description Column (Spreads across middle, flex: 1) */}
                <Column style={{ gap: 3, flex: 1, padding: [0, 24] }}>
                  <Text style={{ fontSize: 14, fontWeight: 700, color: "#111111" }}>
                    {item.title}
                  </Text>
                  {item.description && (
                    <Text style={{ fontSize: 12, color: "#666666", lineHeight: 1.45 }}>
                      {item.description}
                    </Text>
                  )}
                </Column>

                {/* 3. Location Badge (Right aligned) */}
                {item.location && (
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#888888",
                      letterSpacing: 1,
                      textTransform: "uppercase",
                      flex: "none",
                      textAlign: "right",
                    }}
                  >
                    📍 {item.location}
                  </Text>
                )}
              </Row>
              <Divider style={{ borderTop: "1px solid #E5E5E0" }} />
            </Column>
          ))}
        </Column>
      </Section>

      <Divider style={{ borderTop: "1px solid #111111" }} />

      {/* 7. JUDGES & MENTORS (PORTRAIT PHOTOGRAPHY GRID) */}
      <Section
        style={{
          padding: [56, 32],
          backgroundColor: "#FFFFFF",
          gap: 32,
        }}
      >
        <Row style={{ justifyContent: "space-between", alignItems: "end" }}>
          <Column style={{ gap: 6, flex: "none" }}>
            <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#666666" }}>
              FACULTY & JURY
            </Text>
            <Heading
              level={2}
              style={{
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: -1.5,
                color: "#111111",
                lineHeight: 1.05,
              }}
            >
              THE PEOPLE BEHIND THE IDEAS
            </Heading>
          </Column>
          <Text
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: "#C53B2C",
              textTransform: "uppercase",
              flex: 1,
              textAlign: "right",
            }}
          >
            EVALUATION COMMITTEE
          </Text>
        </Row>

        {/* Row 1: Judges Committee (3 Columns on Desktop) */}
        <Grid columns={3} style={{ gap: 24 }}>
          {stakeholders.judges.map((person) => (
            <Column
              key={person.id}
              style={{
                gap: 12,
                backgroundColor: "#FFFFFF",
                border: "1px solid #DADADA",
                padding: 16,
              }}
            >
              <Image
                src={{
                  src: person.avatarUrl,
                  width: 360,
                  height: 400,
                }}
                alt={person.name}
                style={{
                  width: "100%",
                }}
              />

              <Heading
                level={3}
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: -0.5,
                  color: "#111111",
                  lineHeight: 1.1,
                  textAlign: "center",
                  mobile: { textAlign: "left" },
                }}
              >
                {person.name.toUpperCase()}
              </Heading>

              <Text
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#111111",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  textAlign: "center",
                  mobile: { textAlign: "left" },
                }}
              >
                {person.title}
              </Text>

              <Text
                style={{
                  fontSize: 11,
                  color: "#666666",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  textAlign: "center",
                  mobile: { textAlign: "left" },
                }}
              >
                {person.company}
              </Text>

              {person.bio && (
                <Text
                  style={{
                    fontSize: 12,
                    color: "#555555",
                    lineHeight: 1.4,
                    textAlign: "center",
                    mobile: { textAlign: "left" },
                  }}
                >
                  {person.bio}
                </Text>
              )}
            </Column>
          ))}
        </Grid>

        {/* Row 2: Solo Faculty / Mentor Card (David Kim) - Centered on Desktop Web View Only */}
        {stakeholders.mentors.slice(0, 1).map((person) => (
          <Row key={person.id} style={{ justifyContent: "center" }}>
            <Column
              style={{
                width: 380,
                gap: 12,
                backgroundColor: "#FFFFFF",
                border: "1px solid #DADADA",
                padding: 16,
              }}
            >
              <Image
                src={{
                  src: person.avatarUrl,
                  width: 360,
                  height: 400,
                }}
                alt={person.name}
                style={{
                  width: "100%",
                }}
              />

              <Heading
                level={3}
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: -0.5,
                  color: "#111111",
                  lineHeight: 1.1,
                  textAlign: "center",
                  mobile: { textAlign: "left" },
                }}
              >
                {person.name.toUpperCase()}
              </Heading>

              <Text
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#111111",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  textAlign: "center",
                  mobile: { textAlign: "left" },
                }}
              >
                {person.title}
              </Text>

              <Text
                style={{
                  fontSize: 11,
                  color: "#666666",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  textAlign: "center",
                  mobile: { textAlign: "left" },
                }}
              >
                {person.company}
              </Text>

              {person.bio && (
                <Text
                  style={{
                    fontSize: 12,
                    color: "#555555",
                    lineHeight: 1.4,
                    textAlign: "center",
                    mobile: { textAlign: "left" },
                  }}
                >
                  {person.bio}
                </Text>
              )}
            </Column>
          </Row>
        ))}
      </Section>

      <Divider style={{ borderTop: "1px solid #DADADA" }} />

      {/* 8. SPONSORS & PARTNERS (REFINED LOGO MATRIX) */}
      <Section
        style={{
          padding: [56, 32],
          backgroundColor: "#F4F4F0",
          gap: 32,
        }}
      >
        <Row style={{ justifyContent: "space-between", alignItems: "end" }}>
          <Column style={{ gap: 6, flex: "none" }}>
            <Text style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#666666" }}>
              PATRONS & INSTITUTIONAL PARTNERS
            </Text>
            <Heading
              level={2}
              style={{
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: -1.5,
                color: "#111111",
                lineHeight: 1.05,
              }}
            >
              OUR SUPPORTERS
            </Heading>
          </Column>
          <Text
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: "#111111",
              textTransform: "uppercase",
              flex: 1,
              textAlign: "right",
            }}
          >
            INDUSTRY LEADER ALLIANCE
          </Text>
        </Row>

        <Grid columns={4} style={{ gap: 16 }}>
          {sponsors.map((sponsor) => (
            <Column
              key={sponsor.id}
              style={{
                padding: [24, 16],
                gap: 10,
                alignItems: "center",
                backgroundColor: "#FFFFFF",
                border: "1px solid #DADADA",
              }}
            >
              <Text
                style={{
                  fontSize: 9.5,
                  fontWeight: 800,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: sponsor.tier === "title" ? "#C53B2C" : "#888888",
                }}
              >
                {sponsor.tier.toUpperCase()} PARTNER
              </Text>

              <Heading
                level={3}
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: -0.5,
                  color: "#111111",
                  textAlign: "center",
                }}
              >
                {sponsor.name.toUpperCase()}
              </Heading>

              {sponsor.deliverables && (
                <Text style={{ fontSize: 10.5, color: "#666666", textAlign: "center", lineHeight: 1.3 }}>
                  {sponsor.deliverables.slice(0, 2).join(" • ")}
                </Text>
              )}
            </Column>
          ))}
        </Grid>
      </Section>

      <Divider style={{ borderTop: "1px solid #DADADA" }} />

      {/* 9. FREQUENTLY ASKED QUESTIONS (HOVER-ACCORDION INTERACTION) */}
      <Section
        style={{
          padding: [56, 32],
          backgroundColor: "#FFFFFF",
          gap: 32,
        }}
      >
        <Row style={{ justifyContent: "start", alignItems: "center" }}>
          <Heading
            level={2}
            style={{
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: "#111111",
              lineHeight: 1.05,
            }}
          >
            FREQUENTLY ASKED QUESTIONS
          </Heading>
        </Row>

        {/* Hover-expandable FAQ Accordion */}
        <Html
          html={`
            <style>
              .faq-accordion-container {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 20px;
                width: 100%;
                font-family: 'Helvetica Neue', Arial, sans-serif;
              }
              .faq-accordion-card {
                background: #FFFFFF;
                border: 1px solid #DADADA;
                padding: 22px 24px;
                cursor: pointer;
                transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
                outline: none;
              }
              .faq-accordion-card:hover, .faq-accordion-card:focus-within {
                border-color: #111111;
                background-color: #FAFAF8;
                box-shadow: 0 6px 20px rgba(0,0,0,0.05);
              }
              .faq-card-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 16px;
              }
              .faq-card-question {
                font-size: 15px;
                font-weight: 700;
                color: #111111;
                line-height: 1.3;
                margin: 0;
              }
              .faq-card-icon {
                font-size: 18px;
                font-weight: 700;
                color: #888888;
                transition: transform 0.25s ease, color 0.25s ease;
                flex-shrink: 0;
                user-select: none;
              }
              .faq-accordion-card:hover .faq-card-icon, .faq-accordion-card:focus-within .faq-card-icon {
                transform: rotate(45deg);
                color: #C53B2C;
              }
              .faq-card-answer-box {
                max-height: 0;
                opacity: 0;
                overflow: hidden;
                transition: max-height 0.35s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.25s ease, margin-top 0.25s ease;
                margin-top: 0;
              }
              .faq-accordion-card:hover .faq-card-answer-box, .faq-accordion-card:focus-within .faq-card-answer-box {
                max-height: 250px;
                opacity: 1;
                margin-top: 14px;
              }
              .faq-card-answer-text {
                font-size: 12.5px;
                color: #555555;
                line-height: 1.6;
                margin: 0;
                border-top: 1px solid #EAEAE5;
                padding-top: 12px;
              }
              @media (max-width: 768px) {
                .faq-accordion-container {
                  grid-template-columns: 1fr;
                  gap: 16px;
                }
              }
            </style>
            <div class="faq-accordion-container">
              ${faqs
                .map(
                  (faq) => `
                <div class="faq-accordion-card" tabindex="0">
                  <div class="faq-card-header">
                    <h3 class="faq-card-question">${faq.question}</h3>
                    <span class="faq-card-icon">+</span>
                  </div>
                  <div class="faq-card-answer-box">
                    <p class="faq-card-answer-text">${faq.answer}</p>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          `}
        />
      </Section>

      {/* 10. REGISTRATION CALL TO ACTION SECTION */}
      <Section
        style={{
          padding: [64, 32],
          backgroundColor: "#111111",
          gap: 24,
          alignItems: "center",
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#DADADA" }}>
            ADMISSIONS OPEN • 500 CAPACITY
          </Text>
          <Heading
            level={2}
            style={{
              fontSize: 36,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: "#FFFFFF",
              textAlign: "center",
            }}
          >
            SECURE YOUR PLACE AT {meta.name.toUpperCase()}
          </Heading>
          <Text style={{ fontSize: 14, color: "#AAAAAA", textAlign: "center", lineHeight: 1.5 }}>
            Participation is 100% free of charge. Selected teams receive full access to venue hardware, meals, and mentorship.
          </Text>
        </Column>

        <Row style={{ gap: 16, alignItems: "center" }}>
          <Button
            href={`mailto:${meta.organizerEmail}?subject=Application%20for%20${encodeURIComponent(meta.name)}`}
            style={{
              backgroundColor: "#FFFFFF",
              color: "#111111",
              padding: [14, 32],
              borderRadius: 0,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            SUBMIT APPLICATION →
          </Button>

          <Button
            href={`mailto:${meta.organizerEmail}?subject=Sponsorship%20Inquiry%20for%20${encodeURIComponent(meta.name)}`}
            style={{
              backgroundColor: "transparent",
              border: "1px solid #FFFFFF",
              color: "#FFFFFF",
              padding: [14, 28],
              borderRadius: 0,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            INQUIRE ABOUT SPONSORSHIP
          </Button>
        </Row>
      </Section>

      {/* 11. EDITORIAL FOOTER */}
      <EditorialFooter meta={meta} />
    </Page>
  );
}
