import React from "react";
import { Image, Text, Row, Column } from "@hyper-elements/react";

interface BrandLogoProps {
  logoUrl?: string;
  name: string;
  edition?: string;
  size?: number;
  textColor?: string;
  subtextColor?: string;
}

/**
 * BrandLogo: Renders the hackathon logo with optical alignment and fallback text.
 * Strictly adheres to Hyper Elements primitives.
 */
export function BrandLogo({
  logoUrl,
  name,
  edition,
  size = 40,
  textColor = "#F8FAFC",
  subtextColor = "#94A3B8",
}: BrandLogoProps) {
  return (
    <Row style={{ alignItems: "center", gap: 12 }}>
      {logoUrl && (
        <Column style={{ width: size, alignItems: "center" }}>
          <Image
            src={logoUrl}
            alt={name}
            style={{
              width: size,
              height: size,
              borderRadius: 8,
            }}
          />
        </Column>
      )}
      <Column style={{ gap: 2 }}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: textColor,
          }}
        >
          {name}
        </Text>
        {edition && (
          <Text
            style={{
              fontSize: 12,
              color: subtextColor,
              fontWeight: 500,
              textTransform: "uppercase",
            }}
          >
            {edition}
          </Text>
        )}
      </Column>
    </Row>
  );
}
