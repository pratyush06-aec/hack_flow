import {
  Page,
  Section,
  Row,
  Column,
  Grid,
  Heading,
  Text,
  Button,
  Divider,
  Link,
} from "@hyper-elements/react";
import type { EventConfig } from "@/config/types";
import { createEventTheme } from "@/themes/event-theme";

export interface HackathonWebsiteProps {
  config: EventConfig;
}

/**
 * HackathonWebsite: Production-grade, responsive hackathon landing page.
 * Compiles to standalone HTML + CSS via Hyper Elements Page root.
 * Adheres to Ponytail minimalism, Emil Kowalski motion typography, and ibelick UI tokens.
 */
export function HackathonWebsite({ config }: HackathonWebsiteProps) {
  const { meta, dates, location, tracks, prizes, schedule, sponsors, stakeholders, faqs, branding } = config;
  const theme = createEventTheme(branding);

  const colors = {
    bgDark: "#0B0F19",
    bgCard: "#131C2E",
    bgElevated: "#1E293B",
    primary: branding.colors.primary || "#2563EB",
    secondary: branding.colors.secondary || "#0D9488",
    textLight: "#F8FAFC",
    textMuted: "#94A3B8",
    borderSubtle: "#334155",
    accentGlow: "rgba(37, 99, 235, 0.15)",
  };

  return (
    <Page
      title={`${meta.name} | ${meta.tagline}`}
      description={`Join 500+ builders, researchers, and engineers for ${meta.name} on ${dates.displayDate} in ${location.city}. ${prizes[0]?.amount || "$50,000"} in prizes.`}
      width={1200}
      theme={theme}
      style={{
        backgroundColor: colors.bgDark,
        color: colors.textLight,
        gap: 0,
      }}
    >
      {/* 1. TOP NAVIGATION BAR */}
      <Section
        style={{
          backgroundColor: "#080C15",
          padding: [16, 32],
          border: `1px solid ${colors.borderSubtle}`,
          gap: 0,
        }}
      >
        <Row style={{ alignItems: "center", justifyContent: "space-between" }}>
          {/* Brand Monogram & Title */}
          <Row style={{ alignItems: "center", gap: 12 }}>
            <Column
              style={{
                width: 36,
                padding: [6, 10],
                backgroundColor: colors.primary,
                borderRadius: 8,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>H</Text>
            </Column>
            <Column style={{ gap: 2 }}>
              <Row style={{ alignItems: "center", gap: 8 }}>
                <Text style={{ fontSize: 16, fontWeight: 700, color: colors.textLight }}>
                  {meta.name}
                </Text>
                <Column
                  style={{
                    backgroundColor: "rgba(37, 99, 235, 0.2)",
                    borderRadius: 4,
                    padding: [2, 6],
                    border: "1px solid rgba(59, 130, 246, 0.4)",
                  }}
                >
                  <Text style={{ fontSize: 10, fontWeight: 700, color: "#60A5FA" }}>
                    {meta.edition.toUpperCase()}
                  </Text>
                </Column>
              </Row>
            </Column>
          </Row>

          {/* Navigation Links */}
          <Row style={{ alignItems: "center", gap: 24 }}>
            <Link href="#about" style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
              About
            </Link>
            <Link href="#tracks" style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
              Tracks
            </Link>
            <Link href="#prizes" style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
              Prizes
            </Link>
            <Link href="#schedule" style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
              Schedule
            </Link>
            <Link href="#judges" style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
              Speakers
            </Link>
            <Link href="#sponsors" style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
              Sponsors
            </Link>
            <Link href="#faq" style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
              FAQ
            </Link>
            <Button
              href="#register"
              style={{
                backgroundColor: colors.primary,
                color: "#FFFFFF",
                padding: [8, 18],
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              Apply Now →
            </Button>
          </Row>
        </Row>
      </Section>

      {/* 2. HERO SECTION */}
      <Section
        style={{
          backgroundColor: colors.bgDark,
          padding: [72, 32],
          gap: 28,
          alignItems: "center",
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        {/* Status Pill */}
        <Column
          style={{
            backgroundColor: "rgba(13, 148, 136, 0.15)",
            border: "1px solid rgba(13, 148, 136, 0.4)",
            borderRadius: 9999,
            padding: [6, 16],
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: 700, color: "#2DD4BF" }}>
            ● APPLICATIONS OPEN • 36-HOUR SPRINT • 500+ PARTICIPANTS
          </Text>
        </Column>

        {/* Hero Title & Value Prop */}
        <Heading
          level={1}
          style={{
            fontSize: 48,
            fontWeight: 800,
            textAlign: "center",
            color: colors.textLight,
            letterSpacing: -1,
            lineHeight: 1.15,
          }}
        >
          {meta.name}
        </Heading>

        <Text
          style={{
            fontSize: 19,
            color: colors.textMuted,
            textAlign: "center",
            lineHeight: 1.6,
          }}
        >
          {meta.tagline}
        </Text>

        {/* Event Quick Facts Pill Bar */}
        <Row
          style={{
            gap: 16,
            alignItems: "center",
            justifyContent: "center",
            padding: [12, 24],
            backgroundColor: colors.bgCard,
            borderRadius: 12,
            border: `1px solid ${colors.borderSubtle}`,
          }}
        >
          <Row style={{ alignItems: "center", gap: 6 }}>
            <Text style={{ fontSize: 14, fontWeight: 700, color: colors.textLight }}>
              📅 {dates.displayDate}
            </Text>
          </Row>
          <Text style={{ color: colors.borderSubtle }}>|</Text>
          <Row style={{ alignItems: "center", gap: 6 }}>
            <Text style={{ fontSize: 14, fontWeight: 700, color: colors.textLight }}>
              📍 {location.venueName}, {location.city}
            </Text>
          </Row>
          <Text style={{ color: colors.borderSubtle }}>|</Text>
          <Row style={{ alignItems: "center", gap: 6 }}>
            <Text style={{ fontSize: 14, fontWeight: 700, color: "#38BDF8" }}>
              🏆 {prizes[0]?.amount || "$50,000"} Total Bounty
            </Text>
          </Row>
        </Row>

        {/* Hero Action Buttons */}
        <Row style={{ gap: 16, alignItems: "center", justifyContent: "center" }}>
          <Button
            href="#register"
            style={{
              backgroundColor: colors.primary,
              color: "#FFFFFF",
              padding: [14, 32],
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            Apply to Participate
          </Button>
          <Button
            href="#tracks"
            style={{
              backgroundColor: colors.bgElevated,
              color: colors.textLight,
              padding: [14, 28],
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            Explore Tracks & Bounties
          </Button>
        </Row>
      </Section>

      {/* 3. KEY METRICS BAND */}
      <Section
        style={{
          backgroundColor: "#0D1322",
          padding: [40, 32],
          gap: 16,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Grid columns={4} style={{ gap: 20 }}>
          <Column
            style={{
              padding: 20,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 32, fontWeight: 800, color: "#38BDF8" }}>500+</Text>
            <Text style={{ fontSize: 13, color: colors.textMuted }}>Engineers & Researchers</Text>
          </Column>

          <Column
            style={{
              padding: 20,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 32, fontWeight: 800, color: "#34D399" }}>$50,000+</Text>
            <Text style={{ fontSize: 13, color: colors.textMuted }}>Cash & Sponsor Bounties</Text>
          </Column>

          <Column
            style={{
              padding: 20,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 32, fontWeight: 800, color: "#FBBF24" }}>36 Hours</Text>
            <Text style={{ fontSize: 13, color: colors.textMuted }}>Continuous Hacking</Text>
          </Column>

          <Column
            style={{
              padding: 20,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 32, fontWeight: 800, color: "#A78BFA" }}>40+ Labs</Text>
            <Text style={{ fontSize: 13, color: colors.textMuted }}>Top Universities & Startups</Text>
          </Column>
        </Grid>
      </Section>

      {/* 4. ABOUT & VISION SECTION */}
      <Section
        style={{
          backgroundColor: colors.bgDark,
          padding: [56, 32],
          gap: 20,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: colors.primary }}>
            ARCHITECTURAL EXCELLENCE & FRONTIER AI
          </Text>
          <Heading level={2} style={{ fontSize: 30, fontWeight: 800, color: colors.textLight }}>
            What is {meta.name}?
          </Heading>
          <Text style={{ fontSize: 15, color: colors.textMuted, textAlign: "center", lineHeight: 1.6 }}>
            {meta.name} is a premier technical hackathon uniting elite developers, systems architects, and machine learning researchers.
            Held in-person at {location.venueName} in {location.city} with full hybrid support, teams sprint for 36 hours to deploy production-ready systems, verifiable agent workflows, and open-source infrastructure.
          </Text>
        </Column>

        <Row style={{ gap: 20 }}>
          <Column
            style={{
              flex: 1,
              padding: 24,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              gap: 8,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: 700, color: colors.textLight }}>
              🛠️ 100% Creator IP Ownership
            </Text>
            <Text style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.5 }}>
              You retain all intellectual property, code repositories, and patent rights to everything you build during the sprint. Zero clawbacks or forced licensing.
            </Text>
          </Column>

          <Column
            style={{
              flex: 1,
              padding: 24,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              gap: 8,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: 700, color: colors.textLight }}>
              ⚡ On-Site Hardware & Cloud Compute
            </Text>
            <Text style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.5 }}>
              Access dedicated GPU clusters, Edge TPU development kits, ESP32 microcontrollers, and cloud API credits provided by our title sponsors.
            </Text>
          </Column>

          <Column
            style={{
              flex: 1,
              padding: 24,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              gap: 8,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: 700, color: colors.textLight }}>
              🤝 Venture & Accelerator Direct Tracks
            </Text>
            <Text style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.5 }}>
              Top teams pitch directly to partner venture funds, YC alumni, and seed accelerators immediately following the final demo exhibition.
            </Text>
          </Column>
        </Row>
      </Section>

      {/* 5. TRACKS & BOUNTIES */}
      <Section
        style={{
          backgroundColor: "#0D1322",
          padding: [56, 32],
          gap: 24,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: colors.secondary }}>
            EXPLORE THE CHALLENGES
          </Text>
          <Heading level={2} style={{ fontSize: 30, fontWeight: 800, color: colors.textLight }}>
            Hackathon Tracks & Sponsor Bounties
          </Heading>
          <Text style={{ fontSize: 14, color: colors.textMuted }}>
            Choose a primary track or cross-pollinate across categories to compete for multi-tier prizes.
          </Text>
        </Column>

        <Grid columns={2} style={{ gap: 20 }}>
          {tracks.map((track) => (
            <Column
              key={track.id}
              style={{
                padding: 24,
                backgroundColor: colors.bgCard,
                borderRadius: 12,
                border: `1px solid ${colors.borderSubtle}`,
                gap: 12,
              }}
            >
              <Row style={{ alignItems: "center", justifyContent: "space-between" }}>
                <Text style={{ fontSize: 17, fontWeight: 700, color: colors.textLight }}>
                  {track.title}
                </Text>
                <Column
                  style={{
                    backgroundColor: "rgba(37, 99, 235, 0.2)",
                    border: "1px solid rgba(59, 130, 246, 0.4)",
                    borderRadius: 6,
                    padding: [4, 10],
                  }}
                >
                  <Text style={{ fontSize: 12, fontWeight: 700, color: "#60A5FA" }}>
                    {track.bounty}
                  </Text>
                </Column>
              </Row>
              <Text style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6 }}>
                {track.description}
              </Text>
            </Column>
          ))}
        </Grid>
      </Section>

      {/* 6. PRIZES & AWARDS */}
      <Section
        style={{
          backgroundColor: colors.bgDark,
          padding: [56, 32],
          gap: 24,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: "#F59E0B" }}>
            REWARDING DEEP TECHNICAL RIGOR
          </Text>
          <Heading level={2} style={{ fontSize: 30, fontWeight: 800, color: colors.textLight }}>
            Prize Distribution
          </Heading>
        </Column>

        <Grid columns={prizes.length >= 4 ? 4 : 3} style={{ gap: 16 }}>
          {prizes.map((prize, idx) => (
            <Column
              key={prize.id}
              style={{
                padding: 20,
                backgroundColor: idx === 0 ? "rgba(37, 99, 235, 0.12)" : colors.bgCard,
                borderRadius: 12,
                border: idx === 0 ? "2px solid #3B82F6" : `1px solid ${colors.borderSubtle}`,
                gap: 8,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: 700, color: idx === 0 ? "#60A5FA" : colors.textMuted }}>
                {prize.category.toUpperCase()}
              </Text>
              <Text style={{ fontSize: 26, fontWeight: 800, color: idx === 0 ? "#38BDF8" : colors.textLight }}>
                {prize.amount}
              </Text>
              <Text style={{ fontSize: 14, fontWeight: 700, color: colors.textLight, textAlign: "center" }}>
                {prize.title}
              </Text>
              <Text style={{ fontSize: 12, color: colors.textMuted, textAlign: "center", lineHeight: 1.4 }}>
                {prize.description}
              </Text>
            </Column>
          ))}
        </Grid>
      </Section>

      {/* 7. SCHEDULE TIMELINE */}
      <Section
        style={{
          backgroundColor: "#0D1322",
          padding: [56, 32],
          gap: 24,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: colors.primary }}>
            AGENDA & MILESTONES
          </Text>
          <Heading level={2} style={{ fontSize: 30, fontWeight: 800, color: colors.textLight }}>
            36-Hour Hackathon Schedule
          </Heading>
        </Column>

        <Grid columns={3} style={{ gap: 20 }}>
          {/* Day 1 */}
          <Column
            style={{
              padding: 20,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              gap: 12,
            }}
          >
            <Column
              style={{
                backgroundColor: "rgba(37, 99, 235, 0.15)",
                padding: [6, 12],
                borderRadius: 6,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: 700, color: "#60A5FA" }}>
                DAY 1 • FRIDAY, APR 17
              </Text>
            </Column>
            {schedule
              .filter((s) => s.day.includes("Friday"))
              .map((item) => (
                <Column key={item.id} style={{ gap: 2, padding: [6, 0] }}>
                  <Row style={{ alignItems: "center", gap: 8 }}>
                    <Text style={{ fontSize: 12, fontWeight: 700, color: "#38BDF8" }}>
                      {item.time}
                    </Text>
                    <Text style={{ fontSize: 12, color: colors.textMuted }}>
                      • {item.location}
                    </Text>
                  </Row>
                  <Text style={{ fontSize: 13, fontWeight: 600, color: colors.textLight }}>
                    {item.title}
                  </Text>
                  <Text style={{ fontSize: 11.5, color: colors.textMuted }}>
                    {item.description}
                  </Text>
                </Column>
              ))}
          </Column>

          {/* Day 2 */}
          <Column
            style={{
              padding: 20,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              gap: 12,
            }}
          >
            <Column
              style={{
                backgroundColor: "rgba(13, 148, 136, 0.15)",
                padding: [6, 12],
                borderRadius: 6,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: 700, color: "#2DD4BF" }}>
                DAY 2 • SATURDAY, APR 18
              </Text>
            </Column>
            {schedule
              .filter((s) => s.day.includes("Saturday"))
              .map((item) => (
                <Column key={item.id} style={{ gap: 2, padding: [6, 0] }}>
                  <Row style={{ alignItems: "center", gap: 8 }}>
                    <Text style={{ fontSize: 12, fontWeight: 700, color: "#38BDF8" }}>
                      {item.time}
                    </Text>
                    <Text style={{ fontSize: 12, color: colors.textMuted }}>
                      • {item.location}
                    </Text>
                  </Row>
                  <Text style={{ fontSize: 13, fontWeight: 600, color: colors.textLight }}>
                    {item.title}
                  </Text>
                  <Text style={{ fontSize: 11.5, color: colors.textMuted }}>
                    {item.description}
                  </Text>
                </Column>
              ))}
          </Column>

          {/* Day 3 */}
          <Column
            style={{
              padding: 20,
              backgroundColor: colors.bgCard,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              gap: 12,
            }}
          >
            <Column
              style={{
                backgroundColor: "rgba(245, 158, 11, 0.15)",
                padding: [6, 12],
                borderRadius: 6,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: 700, color: "#FBBF24" }}>
                DAY 3 • SUNDAY, APR 19
              </Text>
            </Column>
            {schedule
              .filter((s) => s.day.includes("Sunday"))
              .map((item) => (
                <Column key={item.id} style={{ gap: 2, padding: [6, 0] }}>
                  <Row style={{ alignItems: "center", gap: 8 }}>
                    <Text style={{ fontSize: 12, fontWeight: 700, color: "#38BDF8" }}>
                      {item.time}
                    </Text>
                    <Text style={{ fontSize: 12, color: colors.textMuted }}>
                      • {item.location}
                    </Text>
                  </Row>
                  <Text style={{ fontSize: 13, fontWeight: 600, color: colors.textLight }}>
                    {item.title}
                  </Text>
                  <Text style={{ fontSize: 11.5, color: colors.textMuted }}>
                    {item.description}
                  </Text>
                </Column>
              ))}
          </Column>
        </Grid>
      </Section>

      {/* 8. JUDGES & MENTORS */}
      <Section
        style={{
          backgroundColor: colors.bgDark,
          padding: [56, 32],
          gap: 24,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: colors.secondary }}>
            LEARN FROM LEADERS
          </Text>
          <Heading level={2} style={{ fontSize: 30, fontWeight: 800, color: colors.textLight }}>
            Distinguished Judges & Mentors
          </Heading>
        </Column>

        <Grid columns={3} style={{ gap: 20 }}>
          {[...stakeholders.judges, ...stakeholders.mentors].map((person) => (
            <Column
              key={person.id}
              style={{
                padding: 20,
                backgroundColor: colors.bgCard,
                borderRadius: 12,
                border: `1px solid ${colors.borderSubtle}`,
                gap: 10,
              }}
            >
              <Row style={{ alignItems: "center", gap: 12 }}>
                <Column
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: colors.primary,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
                    {person.name.charAt(0)}
                  </Text>
                </Column>
                <Column style={{ gap: 2 }}>
                  <Text style={{ fontSize: 15, fontWeight: 700, color: colors.textLight }}>
                    {person.name}
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.textMuted }}>
                    {person.title} • {person.company}
                  </Text>
                </Column>
              </Row>
              <Text style={{ fontSize: 12, color: "#CBD5E1", lineHeight: 1.5 }}>
                {person.bio}
              </Text>
              {person.expertise && person.expertise.length > 0 && (
                <Row style={{ gap: 6 }}>
                  {person.expertise.map((tag) => (
                    <Column
                      key={tag}
                      style={{
                        backgroundColor: colors.bgElevated,
                        borderRadius: 4,
                        padding: [2, 6],
                      }}
                    >
                      <Text style={{ fontSize: 10, color: colors.textMuted }}>{tag}</Text>
                    </Column>
                  ))}
                </Row>
              )}
            </Column>
          ))}
        </Grid>
      </Section>

      {/* 9. SPONSORS & PARTNERS */}
      <Section
        style={{
          backgroundColor: "#0D1322",
          padding: [56, 32],
          gap: 24,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: colors.primary }}>
            OUR SUPPORTERS
          </Text>
          <Heading level={2} style={{ fontSize: 30, fontWeight: 800, color: colors.textLight }}>
            Backed by Industry Leaders
          </Heading>
        </Column>

        <Grid columns={4} style={{ gap: 16 }}>
          {sponsors.map((sponsor) => (
            <Column
              key={sponsor.id}
              style={{
                padding: 20,
                backgroundColor: colors.bgCard,
                borderRadius: 12,
                border: `1px solid ${colors.borderSubtle}`,
                alignItems: "center",
                gap: 8,
              }}
            >
              <Column
                style={{
                  backgroundColor: "rgba(37, 99, 235, 0.15)",
                  borderRadius: 4,
                  padding: [2, 8],
                }}
              >
                <Text style={{ fontSize: 10, fontWeight: 700, color: "#60A5FA" }}>
                  {sponsor.tier.toUpperCase()} SPONSOR
                </Text>
              </Column>
              <Text style={{ fontSize: 16, fontWeight: 700, color: colors.textLight }}>
                {sponsor.name}
              </Text>
              <Text style={{ fontSize: 11, color: colors.textMuted, textAlign: "center" }}>
                {(sponsor.deliverables || []).slice(0, 2).join(" • ")}
              </Text>
            </Column>
          ))}
        </Grid>
      </Section>

      {/* 10. FAQ SECTION */}
      <Section
        style={{
          backgroundColor: colors.bgDark,
          padding: [56, 32],
          gap: 24,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 12, fontWeight: 700, color: colors.secondary }}>
            EVERYTHING YOU NEED TO KNOW
          </Text>
          <Heading level={2} style={{ fontSize: 30, fontWeight: 800, color: colors.textLight }}>
            Frequently Asked Questions
          </Heading>
        </Column>

        <Grid columns={2} style={{ gap: 20 }}>
          {faqs.map((faq) => (
            <Column
              key={faq.question}
              style={{
                padding: 20,
                backgroundColor: colors.bgCard,
                borderRadius: 12,
                border: `1px solid ${colors.borderSubtle}`,
                gap: 8,
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: 700, color: colors.textLight }}>
                {faq.question}
              </Text>
              <Text style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6 }}>
                {faq.answer}
              </Text>
            </Column>
          ))}
        </Grid>
      </Section>

      {/* 11. REGISTRATION CALL TO ACTION */}
      <Section
        style={{
          backgroundColor: "#0D182E",
          padding: [64, 32],
          gap: 24,
          alignItems: "center",
          border: "1px solid rgba(59, 130, 246, 0.4)",
        }}
      >
        <Column style={{ gap: 8, alignItems: "center" }}>
          <Heading level={2} style={{ fontSize: 32, fontWeight: 800, color: colors.textLight, textAlign: "center" }}>
            Ready to Build the Autonomous Future?
          </Heading>
          <Text style={{ fontSize: 16, color: colors.textMuted, textAlign: "center" }}>
            Applications are reviewed on a rolling basis. Spots are strictly capped at 500 participants.
          </Text>
        </Column>

        <Row style={{ gap: 16, alignItems: "center" }}>
          <Button
            href={`mailto:${meta.organizerEmail}?subject=Application%20for%20${encodeURIComponent(meta.name)}`}
            style={{
              backgroundColor: colors.primary,
              color: "#FFFFFF",
              padding: [14, 36],
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            Apply as Hacker (Free)
          </Button>
          <Button
            href={`mailto:${meta.organizerEmail}?subject=Sponsorship%20Inquiry%20for%20${encodeURIComponent(meta.name)}`}
            style={{
              backgroundColor: colors.bgElevated,
              color: colors.textLight,
              padding: [14, 28],
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            Inquire About Sponsorship
          </Button>
        </Row>
      </Section>

      {/* 12. FOOTER */}
      <Section
        style={{
          backgroundColor: "#060911",
          padding: [32, 32],
          gap: 16,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ fontSize: 14, fontWeight: 700, color: colors.textLight }}>
              {meta.name} • Organized by {meta.organizerName}
            </Text>
            <Text style={{ fontSize: 12, color: colors.textMuted }}>
              One Event. Every Communication. One Consistent Identity.
            </Text>
          </Column>

          <Row style={{ gap: 16, alignItems: "center" }}>
            {meta.socialLinks.twitter && (
              <Link href={meta.socialLinks.twitter} style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
                Twitter/X
              </Link>
            )}
            {meta.socialLinks.github && (
              <Link href={meta.socialLinks.github} style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
                GitHub
              </Link>
            )}
            {meta.socialLinks.discord && (
              <Link href={meta.socialLinks.discord} style={{ color: colors.textMuted, fontSize: 13, textDecoration: "none" }}>
                Discord
              </Link>
            )}
          </Row>
        </Row>

        <Divider style={{ borderTop: `1px solid ${colors.borderSubtle}` }} />

        <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
          <Text style={{ fontSize: 11, color: "#64748B" }}>
            © {new Date().getFullYear()} {meta.organizerName}. All rights reserved. Built with Hyper Elements.
          </Text>
          <Text style={{ fontSize: 11, color: "#64748B" }}>
            Strict Anti-Harassment & Equal Opportunity Code of Conduct Enforced.
          </Text>
        </Row>
      </Section>
    </Page>
  );
}
