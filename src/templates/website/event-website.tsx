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

      {/* 5. TRACKS & CHALLENGES (EDITORIAL GRID WITH HOVER-TO-REVEAL SPECS) */}
      <Section
        id="tracks"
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

        {/* Hover-reveal Track Cards: Primary names visible, details appear only when hovered */}
        <Html
          html={`
            <style>
              .tracks-interactive-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 24px;
                width: 100%;
                font-family: 'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif;
              }

              .track-interactive-card {
                background-color: #FFFFFF;
                border: 1px solid #DADADA;
                padding: 24px;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                gap: 12px;
                position: relative;
                cursor: pointer;
                transition: border-color 0.25s ease,
                            box-shadow 0.25s ease,
                            transform 0.25s cubic-bezier(0.23, 1, 0.32, 1);
                user-select: none;
              }

              .track-interactive-card:hover,
              .track-interactive-card.is-active {
                border-color: #111111;
                box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
                transform: translateY(-3px);
              }

              .track-interactive-card:active {
                transform: scale(0.985);
              }

              .track-card-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
              }

              .track-card-index {
                font-size: 10.5px;
                font-weight: 800;
                letter-spacing: 2px;
                color: #C53B2C;
                text-transform: uppercase;
              }

              .track-card-bounty {
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 1px;
                color: #111111;
                text-transform: uppercase;
                opacity: 0;
                transform: translateX(6px);
                transition: opacity 0.25s ease,
                            transform 0.25s cubic-bezier(0.23, 1, 0.32, 1);
                pointer-events: none;
              }

              .track-interactive-card:hover .track-card-bounty,
              .track-interactive-card.is-active .track-card-bounty {
                opacity: 1;
                transform: translateX(0);
                pointer-events: auto;
              }

              .track-card-title {
                font-size: 20px;
                font-weight: 700;
                letter-spacing: -0.5px;
                color: #111111;
                margin: 0;
                line-height: 1.25;
                text-transform: uppercase;
              }

              .track-expand-hint {
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 1.2px;
                text-transform: uppercase;
                color: #888888;
                transition: color 0.2s ease;
                margin-top: 2px;
              }

              .track-interactive-card:hover .track-expand-hint,
              .track-interactive-card.is-active .track-expand-hint {
                color: #C53B2C;
              }

              .hint-arrow {
                display: inline-block;
                transition: transform 0.25s ease;
              }

              .track-interactive-card:hover .hint-arrow,
              .track-interactive-card.is-active .hint-arrow {
                transform: rotate(90deg);
              }

              /* Details are hidden by default and expand strictly on card hover */
              .track-card-details {
                max-height: 0;
                opacity: 0;
                overflow: hidden;
                transform: translateY(8px);
                transition: max-height 0.35s cubic-bezier(0.23, 1, 0.32, 1),
                            opacity 0.25s ease,
                            transform 0.25s cubic-bezier(0.23, 1, 0.32, 1),
                            margin-top 0.25s ease,
                            padding-top 0.25s ease;
                margin-top: 0;
                padding-top: 0;
                border-top: 1px dashed transparent;
              }

              .track-interactive-card:hover .track-card-details,
              .track-interactive-card.is-active .track-card-details {
                max-height: 140px;
                opacity: 1;
                transform: translateY(0);
                margin-top: 6px;
                padding-top: 10px;
                border-top: 1px dashed #DADADA;
              }

              .track-card-description {
                font-size: 13px;
                color: #555555;
                line-height: 1.55;
                margin: 0;
              }

              @media (max-width: 768px) {
                .tracks-interactive-grid {
                  grid-template-columns: 1fr;
                  gap: 16px;
                }
              }
            </style>

            <div class="tracks-interactive-grid">
              ${tracks.map((track, idx) => `
                <div class="track-interactive-card" data-track-id="${track.id}" title="Hover to view challenge scope">
                  <div class="track-card-header">
                    <span class="track-card-index">TRACK 0${idx + 1}</span>
                    ${track.bounty ? `<span class="track-card-bounty">${track.bounty}</span>` : ""}
                  </div>
                  <h3 class="track-card-title">${track.title.toUpperCase()}</h3>
                  <div class="track-expand-hint">
                    <span class="hint-arrow">▶</span>
                    <span>HOVER TO REVEAL SPECIFICATIONS</span>
                  </div>
                  <div class="track-card-details">
                    <p class="track-card-description">${track.description}</p>
                  </div>
                </div>
              `).join("")}
            </div>

            <script>
              (function() {
                var cards = document.querySelectorAll('.track-interactive-card');
                cards.forEach(function(card) {
                  card.addEventListener('click', function(e) {
                    cards.forEach(function(c) { if (c !== card) c.classList.remove('is-active'); });
                    card.classList.toggle('is-active');
                  });
                });
              })();
            </script>
          `}
        />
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
        id="speakers"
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

        {/* Interactive Faculty & Jury Card Deck (Piled by default, spreads into positions on hover / scroll) */}
        <Html
          html={`
            <style>
              .faculty-deck-stage {
                width: 100%;
                position: relative;
                padding: 12px 0 28px 0;
                font-family: 'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif;
                cursor: pointer;
              }

              .faculty-deck-pill {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 6px 14px;
                background-color: #F4F4F0;
                border: 1px solid #DADADA;
                margin-bottom: 24px;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 1.5px;
                text-transform: uppercase;
                color: #111111;
                transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
                user-select: none;
              }

              #speakers:hover .faculty-deck-pill,
              .faculty-deck-stage:hover .faculty-deck-pill,
              .faculty-deck-stage.is-unpacked .faculty-deck-pill {
                background-color: #111111;
                color: #FFFFFF;
                border-color: #111111;
              }

              .deck-pill-dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background-color: #C53B2C;
                display: inline-block;
                transition: transform 0.3s ease, background-color 0.3s ease;
              }

              #speakers:hover .deck-pill-dot,
              .faculty-deck-stage:hover .deck-pill-dot,
              .faculty-deck-stage.is-unpacked .deck-pill-dot {
                background-color: #2DD4BF;
                transform: scale(1.3);
              }

              .deck-text-expanded {
                display: none;
              }

              #speakers:hover .deck-text-piled,
              .faculty-deck-stage:hover .deck-text-piled,
              .faculty-deck-stage.is-unpacked .deck-text-piled {
                display: none;
              }

              #speakers:hover .deck-text-expanded,
              .faculty-deck-stage:hover .deck-text-expanded,
              .faculty-deck-stage.is-unpacked .deck-text-expanded {
                display: inline;
              }

              /* Base Grid for 4 cards (3 in Row 1, 1 centered in Row 2) */
              .faculty-deck-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
                width: 100%;
                position: relative;
              }

              .faculty-card {
                background-color: #FFFFFF;
                border: 1px solid #DADADA;
                padding: 16px;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                gap: 12px;
                text-align: center;
                transform-origin: center center;
                transition: transform 0.65s cubic-bezier(0.23, 1, 0.32, 1),
                            box-shadow 0.45s ease-out,
                            border-color 0.25s ease-out;
                will-change: transform;
                user-select: none;
              }

              .faculty-card.card-1 {
                grid-column: 1;
                grid-row: 1;
              }

              .faculty-card.card-2 {
                grid-column: 2;
                grid-row: 1;
              }

              .faculty-card.card-3 {
                grid-column: 3;
                grid-row: 1;
              }

              .faculty-card.card-4 {
                grid-column: 2;
                grid-row: 2;
                width: 100%;
                max-width: 380px;
                margin: 0 auto;
              }

              .faculty-card-img {
                width: 100%;
                aspect-ratio: 1 / 1;
                object-fit: cover;
                display: block;
                border: 1px solid #111111;
              }

              .faculty-card-name {
                font-size: 18px;
                font-weight: 800;
                letter-spacing: -0.5px;
                color: #111111;
                line-height: 1.1;
                margin: 0;
                text-transform: uppercase;
              }

              .faculty-card-title {
                font-size: 11px;
                font-weight: 700;
                color: #111111;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin: 0;
              }

              .faculty-card-company {
                font-size: 11px;
                color: #666666;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin: 0;
              }

              .faculty-card-bio {
                font-size: 12px;
                color: #555555;
                line-height: 1.4;
                margin: 0;
              }

              /* ------------------------------------------------------------- */
              /* DEFAULT STATE: CARDS ARE ALWAYS PILED UP IN THE CENTER       */
              /* ------------------------------------------------------------- */
              @media (min-width: 769px) {
                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-1 {
                  /* Card 1 (Dr. Elena Rostova): Top of pile, subtle angle */
                  transform: translate3d(calc(100% + 24px - 4px), calc(50% + 12px - 6px), 0) rotate(-2deg);
                  box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 0 0 1px #111111;
                  z-index: 4;
                }

                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-2 {
                  /* Card 2 (Marcus Vance): Layer 3, right angle */
                  transform: translate3d(8px, calc(50% + 12px + 4px), 0) rotate(3.5deg);
                  box-shadow: 0 18px 36px -10px rgba(0, 0, 0, 0.16), 0 0 0 1px #DADADA;
                  z-index: 3;
                }

                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-3 {
                  /* Card 3 (Priya Patel): Layer 2, left angle */
                  transform: translate3d(calc(-100% - 24px - 6px), calc(50% + 12px + 8px), 0) rotate(-4deg);
                  box-shadow: 0 14px 28px -8px rgba(0, 0, 0, 0.13), 0 0 0 1px #DADADA;
                  z-index: 2;
                }

                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-4 {
                  /* Card 4 (David Kim): Layer 1 (bottom), right angle */
                  transform: translate3d(4px, calc(-50% - 12px - 4px), 0) rotate(5.5deg);
                  box-shadow: 0 10px 20px -6px rgba(0, 0, 0, 0.10), 0 0 0 1px #DADADA;
                  z-index: 1;
                }
              }

              /* ------------------------------------------------------------- */
              /* HOVER / UNPACKED: RENDERED AT CURRENT RESPECTIVE PLACES      */
              /* ------------------------------------------------------------- */
              #speakers:hover .faculty-card,
              .faculty-deck-stage:hover .faculty-card,
              .faculty-deck-stage.is-unpacked .faculty-card {
                transform: translate3d(0, 0, 0) rotate(0deg) scale(1) !important;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04), 0 0 0 1px #DADADA !important;
                z-index: 1;
              }

              /* Individual card hover focus while unpacked */
              #speakers:hover .faculty-card:hover,
              .faculty-deck-stage:hover .faculty-card:hover,
              .faculty-deck-stage.is-unpacked .faculty-card:hover {
                transform: translate3d(0, -6px, 0) rotate(0deg) scale(1.02) !important;
                border-color: #111111 !important;
                box-shadow: 0 16px 36px -8px rgba(0, 0, 0, 0.14), 0 0 0 1px #111111 !important;
                z-index: 10 !important;
              }

              /* Active press feedback on cards */
              .faculty-card:active {
                transform: scale(0.97) !important;
              }

              /* Mobile responsiveness */
              @media (max-width: 768px) {
                .faculty-deck-grid {
                  grid-template-columns: 1fr;
                  gap: 20px;
                }
                .faculty-card.card-1 { grid-column: 1; grid-row: 1; }
                .faculty-card.card-2 { grid-column: 1; grid-row: 2; }
                .faculty-card.card-3 { grid-column: 1; grid-row: 3; }
                .faculty-card.card-4 { grid-column: 1; grid-row: 4; max-width: 100%; }

                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-1 {
                  transform: translate3d(0, 0, 0) rotate(-1.5deg);
                  z-index: 4;
                  box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.20), 0 0 0 1px #111111;
                }
                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-2 {
                  transform: translate3d(6px, calc(-100% - 20px + 6px), 0) rotate(2.5deg);
                  z-index: 3;
                  box-shadow: 0 16px 30px -8px rgba(0, 0, 0, 0.14), 0 0 0 1px #DADADA;
                }
                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-3 {
                  transform: translate3d(-6px, calc(-200% - 40px + 12px), 0) rotate(-3deg);
                  z-index: 2;
                  box-shadow: 0 12px 24px -6px rgba(0, 0, 0, 0.12), 0 0 0 1px #DADADA;
                }
                #speakers:not(:hover) .faculty-deck-stage:not(:hover):not(.is-unpacked) .faculty-card.card-4 {
                  transform: translate3d(4px, calc(-300% - 60px + 18px), 0) rotate(4deg);
                  z-index: 1;
                  box-shadow: 0 8px 16px -4px rgba(0, 0, 0, 0.10), 0 0 0 1px #DADADA;
                }
              }
            </style>

            <div class="faculty-deck-stage" id="facultyDeckStage" title="Hover over cards to expand">
              <div class="faculty-deck-pill">
                <span class="deck-pill-dot"></span>
                <span class="deck-pill-text deck-text-piled">COMMITTEE DECK (4 CARDS) • HOVER OR MOVE CURSOR TO UNPACK</span>
                <span class="deck-pill-text deck-text-expanded">EVALUATION COMMITTEE • 4 PROFILES ACTIVE</span>
              </div>

              <div class="faculty-deck-grid">
                <div class="faculty-card card-1">
                  <img src="${stakeholders.judges[0]?.avatarUrl || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"}" alt="${stakeholders.judges[0]?.name || "Dr. Elena Rostova"}" class="faculty-card-img" />
                  <h3 class="faculty-card-name">${(stakeholders.judges[0]?.name || "Dr. Elena Rostova").toUpperCase()}</h3>
                  <p class="faculty-card-title">${stakeholders.judges[0]?.title || "VP OF AI SYSTEMS"}</p>
                  <p class="faculty-card-company">${stakeholders.judges[0]?.company || "SYNTHETIX AI"}</p>
                  <p class="faculty-card-bio">${stakeholders.judges[0]?.bio || "Pioneer in distributed neural inference architectures with 15+ years leading research teams."}</p>
                </div>

                <div class="faculty-card card-2">
                  <img src="${stakeholders.judges[1]?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop"}" alt="${stakeholders.judges[1]?.name || "Marcus Vance"}" class="faculty-card-img" />
                  <h3 class="faculty-card-name">${(stakeholders.judges[1]?.name || "Marcus Vance").toUpperCase()}</h3>
                  <p class="faculty-card-title">${stakeholders.judges[1]?.title || "CHIEF ARCHITECT"}</p>
                  <p class="faculty-card-company">${stakeholders.judges[1]?.company || "HYPERSCALE CLOUD"}</p>
                  <p class="faculty-card-bio">${stakeholders.judges[1]?.bio || "Author of high-concurrency event-loop protocols; open-source maintainer."}</p>
                </div>

                <div class="faculty-card card-3">
                  <img src="${stakeholders.judges[2]?.avatarUrl || "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"}" alt="${stakeholders.judges[2]?.name || "Priya Patel"}" class="faculty-card-img" />
                  <h3 class="faculty-card-name">${(stakeholders.judges[2]?.name || "Priya Patel").toUpperCase()}</h3>
                  <p class="faculty-card-title">${stakeholders.judges[2]?.title || "GENERAL PARTNER"}</p>
                  <p class="faculty-card-company">${stakeholders.judges[2]?.company || "FRONTIER VENTURES"}</p>
                  <p class="faculty-card-bio">${stakeholders.judges[2]?.bio || "Deep tech venture investor focusing on early-stage infrastructure and developer tooling."}</p>
                </div>

                <div class="faculty-card card-4">
                  <img src="${stakeholders.mentors[0]?.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"}" alt="${stakeholders.mentors[0]?.name || "David Kim"}" class="faculty-card-img" />
                  <h3 class="faculty-card-name">${(stakeholders.mentors[0]?.name || "David Kim").toUpperCase()}</h3>
                  <p class="faculty-card-title">${stakeholders.mentors[0]?.title || "STAFF ENGINEER"}</p>
                  <p class="faculty-card-company">${stakeholders.mentors[0]?.company || "DISTRIBUTED STATE LABS"}</p>
                  <p class="faculty-card-bio">${stakeholders.mentors[0]?.bio || "Specialist in consensus protocols and high-throughput databases."}</p>
                </div>
              </div>
            </div>

            <script>
              (function() {
                var stage = document.getElementById('facultyDeckStage');
                if (!stage) return;
                stage.addEventListener('click', function() {
                  stage.classList.toggle('is-unpacked');
                });
              })();
            </script>
          `}
        />
      </Section>

      <Divider style={{ borderTop: "1px solid #DADADA" }} />

      {/* 8. SPONSORS & PARTNERS (REFINED LOGO MATRIX - FULL BLEED INFINITE MARQUEE) */}
      <Section
        id="sponsors"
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

        {/* Full-bleed infinite loop marquee: left to right edge-to-edge */}
        <Html
          html={`
            <style>
              .sponsors-marquee-outer {
                width: 100vw;
                position: relative;
                left: 50%;
                right: 50%;
                margin-left: -50vw;
                margin-right: -50vw;
                overflow: hidden;
                padding: 16px 0;
                box-sizing: border-box;
                font-family: 'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif;
                mask-image: linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%);
                -webkit-mask-image: linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%);
              }

              .sponsors-marquee-track {
                display: flex;
                width: max-content;
                animation: sponsors-scroll-ltr 32s linear infinite;
                will-change: transform;
              }

              .sponsors-marquee-outer:hover .sponsors-marquee-track {
                animation-play-state: paused;
              }

              @keyframes sponsors-scroll-ltr {
                0% {
                  transform: translate3d(-50%, 0, 0);
                }
                100% {
                  transform: translate3d(0%, 0, 0);
                }
              }

              .sponsors-marquee-group {
                display: flex;
                gap: 20px;
                padding-right: 20px;
                flex-shrink: 0;
              }

              .sponsor-marquee-card {
                width: 290px;
                min-width: 290px;
                background-color: #FFFFFF;
                border: 1px solid #DADADA;
                padding: 24px 18px;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: center;
                text-align: center;
                transition: transform 0.25s cubic-bezier(0.23, 1, 0.32, 1),
                            border-color 0.2s ease,
                            box-shadow 0.25s ease;
                cursor: pointer;
                user-select: none;
                flex-shrink: 0;
              }

              .sponsor-marquee-card:hover {
                transform: translateY(-4px);
                border-color: #111111;
                box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
              }

              .sponsor-marquee-card:active {
                transform: scale(0.97);
              }

              .sponsor-tier-badge {
                font-size: 9.5px;
                font-weight: 800;
                letter-spacing: 2px;
                text-transform: uppercase;
              }

              .sponsor-tier-title {
                color: #C53B2C;
              }

              .sponsor-tier-platinum,
              .sponsor-tier-gold,
              .sponsor-tier-silver {
                color: #888888;
              }

              .sponsor-card-name {
                font-size: 16px;
                font-weight: 800;
                letter-spacing: -0.5px;
                color: #111111;
                margin: 0;
                line-height: 1.25;
              }

              .sponsor-card-deliverables {
                font-size: 10.5px;
                color: #666666;
                line-height: 1.35;
                margin: 0;
              }

              @media (prefers-reduced-motion: reduce) {
                .sponsors-marquee-track {
                  animation-duration: 90s;
                }
              }
            </style>

            <div class="sponsors-marquee-outer" title="Patrons & Institutional Partners">
              <div class="sponsors-marquee-track">
                <!-- Group 1 -->
                <div class="sponsors-marquee-group">
                  ${[...sponsors, ...sponsors]
                    .map(
                      (s) => `
                    <div class="sponsor-marquee-card">
                      <span class="sponsor-tier-badge sponsor-tier-${s.tier}">${s.tier.toUpperCase()} PARTNER</span>
                      <h3 class="sponsor-card-name">${s.name.toUpperCase()}</h3>
                      <p class="sponsor-card-deliverables">${s.deliverables ? s.deliverables.slice(0, 2).join(" • ") : ""}</p>
                    </div>`
                    )
                    .join("")}
                </div>
                <!-- Group 2 (Identical for seamless infinite loop) -->
                <div class="sponsors-marquee-group" aria-hidden="true">
                  ${[...sponsors, ...sponsors]
                    .map(
                      (s) => `
                    <div class="sponsor-marquee-card">
                      <span class="sponsor-tier-badge sponsor-tier-${s.tier}">${s.tier.toUpperCase()} PARTNER</span>
                      <h3 class="sponsor-card-name">${s.name.toUpperCase()}</h3>
                      <p class="sponsor-card-deliverables">${s.deliverables ? s.deliverables.slice(0, 2).join(" • ") : ""}</p>
                    </div>`
                    )
                    .join("")}
                </div>
              </div>
            </div>
          `}
        />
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
