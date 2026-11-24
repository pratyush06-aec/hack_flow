import React from "react";
import { Row, Column, Text } from "@hyper-elements/react";
import { Badge } from "./Badge";
import type { ScheduleItem } from "@/config/types";

interface ScheduleCardProps {
  item: ScheduleItem;
  backgroundColor?: string;
  borderColor?: string;
}

const categoryVariants: Record<
  ScheduleItem["category"],
  "primary" | "secondary" | "success" | "warning" | "info" | "neutral"
> = {
  ceremony: "primary",
  hacking: "success",
  workshop: "secondary",
  mentorship: "info",
  judging: "warning",
  meal: "neutral",
};

/**
 * ScheduleCard: Compact schedule row with optical alignment and tabular numbers.
 */
export function ScheduleCard({
  item,
  backgroundColor = "#1E293B",
  borderColor = "#334155",
}: ScheduleCardProps) {
  return (
    <Column
      style={{
        backgroundColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 8,
        padding: "12px 16px",
        gap: 6,
      }}
    >
      <Row style={{ alignItems: "center", gap: 16 }}>
        <Column style={{ width: 90, gap: 2 }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#38BDF8",
            }}
          >
            {item.time}
          </Text>
          <Text
            style={{
              fontSize: 11,
              color: "#94A3B8",
            }}
          >
            {item.location || "Main Venue"}
          </Text>
        </Column>

        <Column style={{ gap: 4 }}>
          <Row style={{ alignItems: "center" }}>
            <Column style={{ gap: 2 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#F8FAFC",
                }}
              >
                {item.title}
              </Text>
              {item.description && (
                <Text
                  style={{
                    fontSize: 12,
                    color: "#94A3B8",
                    lineHeight: 1.4,
                  }}
                >
                  {item.description}
                </Text>
              )}
              {item.speaker && (
                <Text
                  style={{
                    fontSize: 11,
                    color: "#60A5FA",
                    fontWeight: 500,
                  }}
                >
                  Speaker: {item.speaker}
                </Text>
              )}
            </Column>
            <Column style={{ width: 90, alignItems: "end" }}>
              <Badge variant={categoryVariants[item.category]} size="sm">
                {item.category.toUpperCase()}
              </Badge>
            </Column>
          </Row>
        </Column>
      </Row>
    </Column>
  );
}
