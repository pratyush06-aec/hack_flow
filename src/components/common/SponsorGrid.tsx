import React from "react";
import { Section, Row, Column, Text, Link, Image } from "@hyper-elements/react";
import type { Sponsor } from "@/config/types";

interface SponsorGridProps {
  sponsors: Sponsor[];
  title?: string;
  showDeliverables?: boolean;
}

const tierLabels: Record<Sponsor["tier"], string> = {
  title: "Title Partner",
  platinum: "Platinum Partners",
  gold: "Gold Partners",
  silver: "Silver Partners",
  community: "Community Supporters",
};

/**
 * SponsorGrid: Structured display of event sponsors tiered by sponsorship investment.
 */
export function SponsorGrid({
  sponsors,
  title = "Supported By Leading Innovators",
  showDeliverables = false,
}: SponsorGridProps) {
  const tiers: Sponsor["tier"][] = ["title", "platinum", "gold", "silver", "community"];

  return (
    <Section style={{ padding: "20px 0", gap: 16 }}>
      {title && (
        <Text
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#94A3B8",
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          {title}
        </Text>
      )}

      {tiers.map((tier) => {
        const tierSponsors = sponsors.filter((s) => s.tier === tier);
        if (tierSponsors.length === 0) return null;

        const imgWidth = tier === "title" ? 160 : tier === "platinum" ? 130 : 90;
        const imgHeight = tier === "title" ? 44 : tier === "platinum" ? 36 : 28;

        return (
          <Column key={tier} style={{ gap: 8, alignItems: "center" }}>
            <Text
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#64748B",
                textTransform: "uppercase",
                textAlign: "center",
              }}
            >
              {tierLabels[tier]}
            </Text>
            <Row style={{ justifyContent: "center", alignItems: "center", gap: 20 }}>
              {tierSponsors.map((sponsor) => (
                <Column key={sponsor.id} style={{ alignItems: "center", gap: 4 }}>
                  <Link href={sponsor.websiteUrl}>
                    <Image
                      src={sponsor.logoUrl}
                      alt={sponsor.name}
                      style={{
                        width: imgWidth,
                        height: imgHeight,
                      }}
                    />
                  </Link>
                  {showDeliverables && sponsor.deliverables && (
                    <Text
                      style={{
                        fontSize: 11,
                        color: "#94A3B8",
                        textAlign: "center",
                      }}
                    >
                      {sponsor.deliverables.join(" • ")}
                    </Text>
                  )}
                </Column>
              ))}
            </Row>
          </Column>
        );
      })}
    </Section>
  );
}
