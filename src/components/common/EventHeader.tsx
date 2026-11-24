import React from "react";
import { Section, Row, Column, Text, Divider } from "@hyper-elements/react";
import { BrandLogo } from "./BrandLogo";
import { Badge } from "./Badge";
import type { EventMeta, EventDates, EventLocation } from "@/config/types";

interface EventHeaderProps {
  meta: EventMeta;
  dates: EventDates;
  location: EventLocation;
  subtitle?: string;
  backgroundColor?: string;
  borderColor?: string;
}

/**
 * EventHeader: Standardized top masthead across templates.
 */
export function EventHeader({
  meta,
  dates,
  location,
  subtitle,
  backgroundColor = "#1E293B",
  borderColor = "#334155",
}: EventHeaderProps) {
  return (
    <Section
      style={{
        backgroundColor,
        padding: "24px 32px 16px 32px",
        gap: 16,
      }}
    >
      <Row style={{ alignItems: "center" }}>
        <Column style={{ width: "65%", gap: 6 }}>
          <BrandLogo
            logoUrl={meta.websiteUrl ? `${meta.websiteUrl}/logo.svg` : undefined}
            name={meta.name}
            edition={meta.edition}
            size={40}
          />
          {subtitle && (
            <Text
              style={{
                fontSize: 13,
                color: "#94A3B8",
                lineHeight: 1.4,
              }}
            >
              {subtitle}
            </Text>
          )}
        </Column>
        <Column style={{ width: "35%", alignItems: "end", gap: 6 }}>
          <Badge variant="primary" size="sm">
            {dates.displayDate}
          </Badge>
          <Text
            style={{
              fontSize: 12,
              color: "#94A3B8",
              fontWeight: 500,
              textAlign: "right",
            }}
          >
            {location.venueName}, {location.city}
          </Text>
        </Column>
      </Row>
      <Divider style={{ borderTop: `1px solid ${borderColor}` }} />
    </Section>
  );
}
