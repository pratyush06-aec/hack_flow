import { Section, Row, Column, Heading, Text, Divider, Button } from "@hyper-elements/react";
import type { EventMeta } from "@/config/types";

export interface EditorialFooterProps {
  meta: EventMeta;
}

/**
 * EditorialFooter: Minimalist, architectural publication footer.
 * High contrast, framed rectangular social badges, micro-spaced legal typography.
 */
export function EditorialFooter({ meta }: EditorialFooterProps) {
  return (
    <Section
      style={{
        padding: [40, 32, 28, 32],
        backgroundColor: "#FFFFFF",
        gap: 24,
      }}
    >
      <Divider style={{ borderTop: "2px solid #111111" }} />

      {/* Main Footer Row */}
      <Row
        style={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Column style={{ gap: 4 }}>
          <Heading
            level={2}
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: "#111111",
              lineHeight: 1.0,
            }}
          >
            HACKFLOW.
          </Heading>
          <Text style={{ fontSize: 11, color: "#666666", letterSpacing: 0.5 }}>
            {meta.name} • {meta.organizerName}
          </Text>
          <Text style={{ fontSize: 11, color: "#666666" }}>
            Contact: {meta.organizerEmail}
          </Text>
        </Column>

        {/* Framed Rectangular Social Badges */}
        <Row style={{ gap: 8, alignItems: "center" }}>
          {meta.socialLinks.twitter && (
            <Button
              href={meta.socialLinks.twitter}
              style={{
                border: "1px solid #111111",
                backgroundColor: "#FFFFFF",
                color: "#111111",
                padding: [8, 14],
                borderRadius: 0,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              TWITTER / X
            </Button>
          )}

          {meta.socialLinks.github && (
            <Button
              href={meta.socialLinks.github}
              style={{
                border: "1px solid #111111",
                backgroundColor: "#FFFFFF",
                color: "#111111",
                padding: [8, 14],
                borderRadius: 0,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              GITHUB
            </Button>
          )}

          {meta.socialLinks.discord && (
            <Button
              href={meta.socialLinks.discord}
              style={{
                border: "1px solid #111111",
                backgroundColor: "#FFFFFF",
                color: "#111111",
                padding: [8, 14],
                borderRadius: 0,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              DISCORD
            </Button>
          )}
        </Row>
      </Row>

      <Divider style={{ borderTop: "1px solid #DADADA" }} />

      {/* Sub-footer Metadata */}
      <Row
        style={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 10, color: "#888888", letterSpacing: 0.5 }}>
          © {new Date().getFullYear()} {meta.name.toUpperCase()} FOUNDATION. ALL RIGHTS RESERVED. POWERED BY HYPER ELEMENTS.
        </Text>
        <Text style={{ fontSize: 10, color: "#888888", letterSpacing: 0.5 }}>
          EQUAL OPPORTUNITY & ANTI-HARASSMENT CODE OF CONDUCT ENFORCED.
        </Text>
      </Row>
    </Section>
  );
}
