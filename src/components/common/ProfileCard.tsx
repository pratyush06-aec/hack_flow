import React from "react";
import { Row, Column, Text, Image } from "@hyper-elements/react";
import { Badge } from "./Badge";
import type { PersonProfile } from "@/config/types";

interface ProfileCardProps {
  person: PersonProfile;
  roleType?: "judge" | "mentor" | "organizer";
  backgroundColor?: string;
  borderColor?: string;
}

/**
 * ProfileCard: High-density card for judges and mentors with optical alignment.
 */
export function ProfileCard({
  person,
  roleType = "judge",
  backgroundColor = "#1E293B",
  borderColor = "#334155",
}: ProfileCardProps) {
  const roleBadgeVariant =
    roleType === "judge" ? "primary" : roleType === "mentor" ? "secondary" : "neutral";

  return (
    <Column
      style={{
        backgroundColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 12,
        padding: "16px",
        gap: 8,
      }}
    >
      <Row style={{ alignItems: "center", gap: 12 }}>
        <Column style={{ width: 52 }}>
          <Image
            src={person.avatarUrl}
            alt={person.name}
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
            }}
          />
        </Column>
        <Column style={{ gap: 2 }}>
          <Row style={{ alignItems: "center" }}>
            <Column>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#F8FAFC",
                }}
              >
                {person.name}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "#94A3B8",
                }}
              >
                {person.title} • {person.company}
              </Text>
            </Column>
            <Column style={{ width: 80, alignItems: "end" }}>
              <Badge variant={roleBadgeVariant} size="sm">
                {roleType.toUpperCase()}
              </Badge>
            </Column>
          </Row>

          {person.bio && (
            <Text
              style={{
                fontSize: 12,
                color: "#CBD5E1",
                lineHeight: 1.4,
              }}
            >
              {person.bio}
            </Text>
          )}

          {person.expertise && person.expertise.length > 0 && (
            <Text style={{ fontSize: 11, color: "#94A3B8" }}>
              {person.expertise.join(" • ")}
            </Text>
          )}
        </Column>
      </Row>
    </Column>
  );
}
