import { Section, Row, Column, Heading, Text, Menu, Divider, Button } from "@hyper-elements/react";
import type { EventMeta, EventDates } from "@/config/types";

export interface EditorialHeaderProps {
  meta: EventMeta;
  dates: EventDates;
  registrationUrl?: string;
}

/**
 * EditorialHeader: Swiss modernist broadsheet masthead.
 * Inspired by Lenbachhaus: Clean utility bar, massive bold wordmark, hairline rules, compact menu.
 */
export function EditorialHeader({ meta, dates, registrationUrl = "#register" }: EditorialHeaderProps) {
  return (
    <Section
      style={{
        padding: [20, 32],
        backgroundColor: "#FFFFFF",
        gap: 16,
      }}
    >
      {/* Top Utility Micro-bar */}
      <Row
        style={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 10,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#666666",
            fontWeight: 600,
          }}
        >
          {dates.displayDate.toUpperCase()} • {meta.edition.toUpperCase()}
        </Text>

        <Row style={{ alignItems: "center", gap: 16 }}>
          <Text
            style={{
              fontSize: 10,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#C53B2C",
              fontWeight: 700,
            }}
          >
            ● LIVE SPRINT
          </Text>
          <Text
            style={{
              fontSize: 10,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#666666",
              fontWeight: 600,
            }}
          >
            EN / US
          </Text>
        </Row>
      </Row>

      {/* Main Masthead Lockup */}
      <Row
        style={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Column style={{ gap: 4 }}>
          <Heading
            level={1}
            style={{
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.0,
              color: "#111111",
            }}
          >
            HACKFLOW.
          </Heading>
          <Text
            style={{
              fontSize: 9.5,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#666666",
              fontWeight: 600,
            }}
          >
            {meta.name.toUpperCase()} • HACKATHON ASSET ENGINE
          </Text>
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

      {/* Navigation Directory Bar */}
      <Menu
        items={[
          { text: "ABOUT", href: "#about" },
          { text: "NUMBERS", href: "#numbers" },
          { text: "TRACKS", href: "#tracks" },
          { text: "SCHEDULE", href: "#schedule" },
          { text: "SPEAKERS", href: "#speakers" },
          { text: "SPONSORS", href: "#sponsors" },
          { text: "FAQ", href: "#faq" },
        ]}
        separator=" / "
        layout="horizontal"
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: "#111111",
          justifyContent: "start",
          letterSpacing: 1.2,
        }}
      />
    </Section>
  );
}
