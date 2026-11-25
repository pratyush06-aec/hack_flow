import { Section, Row, Column, Heading, Link, Divider, Button } from "@hyper-elements/react";
import type { EventMeta, EventDates } from "@/config/types";

export interface EditorialHeaderProps {
  meta: EventMeta;
  dates?: EventDates;
  registrationUrl?: string;
}

/**
 * EditorialHeader: Swiss modernist broadsheet masthead.
 * Inspired by Lenbachhaus: Massive bold wordmark, clean registration CTA, hairline rules, evenly distributed navigation.
 */
export function EditorialHeader({ registrationUrl = "#register" }: EditorialHeaderProps) {
  const navItems = [
    { text: "ABOUT", href: "#about" },
    { text: "NUMBERS", href: "#numbers" },
    { text: "TRACKS", href: "#tracks" },
    { text: "SCHEDULE", href: "#schedule" },
    { text: "SPEAKERS", href: "#speakers" },
    { text: "SPONSORS", href: "#sponsors" },
    { text: "FAQ", href: "#faq" },
  ];

  return (
    <Section
      style={{
        padding: [24, 32, 16, 32],
        backgroundColor: "#FFFFFF",
        gap: 16,
      }}
    >
      {/* Main Masthead Lockup */}
      <Row
        style={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Column style={{ gap: 0 }}>
          <Heading
            level={1}
            style={{
              fontSize: 48,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.0,
              color: "#111111",
            }}
          >
            HACKFLOW.
          </Heading>
        </Column>

        <Button
          href={registrationUrl}
          style={{
            backgroundColor: "#111111",
            color: "#FFFFFF",
            padding: [10, 22],
            borderRadius: 0,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          REGISTER NOW →
        </Button>
      </Row>

      {/* Primary Hairline Rule */}
      <Divider
        style={{
          borderTop: "1px solid #111111",
        }}
      />

      {/* Navigation Directory Bar: SPREAD EVENLY ACROSS FULL WIDTH */}
      <Row
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {navItems.map((item) => (
          <Link
            key={item.text}
            href={item.href}
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: "#111111",
              textDecoration: "none",
              flex: "none",
            }}
          >
            {item.text}
          </Link>
        ))}
      </Row>
    </Section>
  );
}
