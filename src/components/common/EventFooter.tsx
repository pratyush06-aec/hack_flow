import React from "react";
import { Section, Row, Column, Text, Link, Span, Divider, LineBreak } from "@hyper-elements/react";
import type { EventMeta } from "@/config/types";

interface EventFooterProps {
  meta: EventMeta;
  backgroundColor?: string;
  borderColor?: string;
}

/**
 * EventFooter: Accessible, standardized footer adhering to CAN-SPAM and CANIEMAIL specs.
 */
export function EventFooter({
  meta,
  backgroundColor = "#0F172A",
  borderColor = "#1E293B",
}: EventFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <Section
      style={{
        backgroundColor,
        padding: "24px 32px",
        gap: 16,
      }}
    >
      <Divider style={{ borderTop: `1px solid ${borderColor}` }} />

      <Row style={{ gap: 16 }}>
        <Column style={{ width: "60%", gap: 6 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "#F8FAFC",
            }}
          >
            {meta.name}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: "#94A3B8",
              lineHeight: 1.5,
            }}
          >
            Organized by {meta.organizerName}.
            <LineBreak />
            Need assistance? Reach out to{" "}
            <Link
              href={`mailto:${meta.organizerEmail}`}
              style={{ color: "#60A5FA" }}
            >
              {meta.organizerEmail}
            </Link>
          </Text>
        </Column>

        <Column style={{ width: "40%", alignItems: "end", gap: 6 }}>
          <Text
            style={{
              fontSize: 12,
              color: "#94A3B8",
              textAlign: "right",
            }}
          >
            Official Links
          </Text>
          <Text style={{ fontSize: 12, textAlign: "right" }}>
            <Link href={meta.websiteUrl} style={{ color: "#60A5FA" }}>
              Website
            </Link>
            {meta.socialLinks.discord && (
              <Span style={{ color: "#60A5FA" }}>
                {" • "}
                <Link href={meta.socialLinks.discord} style={{ color: "#60A5FA" }}>
                  Discord
                </Link>
              </Span>
            )}
            {meta.socialLinks.twitter && (
              <Span style={{ color: "#60A5FA" }}>
                {" • "}
                <Link href={meta.socialLinks.twitter} style={{ color: "#60A5FA" }}>
                  Twitter
                </Link>
              </Span>
            )}
          </Text>
        </Column>
      </Row>

      <Row style={{ padding: "16px 0 0 0" }}>
        <Column style={{ alignItems: "center" }}>
          <Text
            style={{
              fontSize: 11,
              color: "#64748B",
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            © {currentYear} {meta.organizerName}. All rights reserved.
            <LineBreak />
            You received this notification regarding your role in {meta.name}.
          </Text>
        </Column>
      </Row>
    </Section>
  );
}
