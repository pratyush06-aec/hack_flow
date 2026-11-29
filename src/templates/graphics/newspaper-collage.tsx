import {
  Canvas,
  Layer,
  Image,
  Column,
  Row,
  Heading,
  Text,
  Divider,
} from "@hyper-elements/react";

export const newspaperCollageBackgroundSrc = "https://hackflow.local/assets/background.jpg";

export interface NewspaperCollageProps {
  eventName?: string;
  edition?: string;
  headline?: string;
  subtitle?: string;
  publicationDate?: string;
  campaignCategory?: string;
  websiteUrl?: string;
  backgroundImage?: string;
  backgroundOpacity?: number;
  textColor?: string;
  accentColor?: string;
  canvasWidth?: number;
  canvasHeight?: number;
}

/**
 * PublicationMetadata: Header metadata row displaying publication classification and edition.
 */
export function PublicationMetadata({
  edition,
  textColor = "#111111",
}: {
  edition: string;
  textColor?: string;
}) {
  return (
    <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
      <Text
        style={{
          fontSize: 13,
          fontFamily: "Inter, Arial, sans-serif",
          letterSpacing: 2,
          fontWeight: 700,
          color: textColor,
          textTransform: "uppercase",
        }}
      >
        INDEPENDENT EVENT PUBLICATION
      </Text>
      <Text
        style={{
          fontSize: 13,
          fontFamily: "Inter, Arial, sans-serif",
          color: textColor,
          fontWeight: 600,
        }}
      >
        {edition}
      </Text>
    </Row>
  );
}

/**
 * NewspaperMasthead: Premium Bodoni/Playfair masthead for The HackFlow Press.
 */
export function NewspaperMasthead({
  eventName,
  edition,
  publicationDate,
  textColor = "#111111",
}: {
  eventName: string;
  edition: string;
  publicationDate: string;
  textColor?: string;
}) {
  return (
    <Column
      style={{
        backgroundColor: "#F4F1E9",
        padding: 28,
        gap: 12,
        border: `2px solid ${textColor}`,
      }}
    >
      <PublicationMetadata edition={edition} textColor={textColor} />

      <Heading
        level={1}
        style={{
          fontFamily: "Playfair Display, Georgia, serif",
          fontSize: 58,
          fontWeight: 700,
          textAlign: "center",
          letterSpacing: -1.5,
          lineHeight: 1,
          color: textColor,
        }}
      >
        THE HACKFLOW PRESS.
      </Heading>

      <Divider
        style={{
          borderTop: `2px solid ${textColor}`,
        }}
      />

      <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
        <Text
          style={{
            fontSize: 12,
            fontFamily: "Inter, Arial, sans-serif",
            fontWeight: 700,
            letterSpacing: 1.5,
            color: textColor,
            textTransform: "uppercase",
          }}
        >
          {eventName}
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            color: textColor,
          }}
        >
          {publicationDate}
        </Text>
      </Row>
    </Column>
  );
}

/**
 * EditorialHeadline: Central ivory dispatch panel featuring large display headline and supporting copy.
 */
export function EditorialHeadline({
  eventName,
  campaignCategory = "OFFICIAL DISPATCH",
  headline,
  subtitle,
  textColor = "#111111",
}: {
  eventName: string;
  campaignCategory?: string;
  headline: string;
  subtitle: string;
  textColor?: string;
}) {
  return (
    <Column
      style={{
        backgroundColor: "#F4F1E9",
        padding: 36,
        gap: 18,
        border: `2px solid ${textColor}`,
      }}
    >
      <Text
        style={{
          fontFamily: "Inter, Arial, sans-serif",
          fontSize: 13,
          letterSpacing: 3,
          textAlign: "center",
          fontWeight: 700,
          color: "#777777",
          textTransform: "uppercase",
        }}
      >
        {eventName.toUpperCase()} / {campaignCategory.toUpperCase()}
      </Text>

      <Heading
        level={1}
        style={{
          fontFamily: "Playfair Display, Georgia, serif",
          fontSize: 76,
          lineHeight: 0.96,
          fontWeight: 700,
          textAlign: "center",
          letterSpacing: -2.5,
          color: textColor,
        }}
      >
        {headline}
      </Heading>

      <Divider
        style={{
          borderTop: `1px solid ${textColor}`,
        }}
      />

      <Text
        style={{
          fontSize: 24,
          textAlign: "center",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          lineHeight: 1.35,
          color: textColor,
        }}
      >
        {subtitle}
      </Text>
    </Column>
  );
}

/**
 * NewspaperFooter: Editorial publication footer with dispatch validation and website link.
 */
export function NewspaperFooter({
  websiteUrl,
  textColor = "#111111",
}: {
  websiteUrl: string;
  textColor?: string;
}) {
  return (
    <Column
      style={{
        backgroundColor: "#F4F1E9",
        padding: 24,
        gap: 12,
        border: `2px solid ${textColor}`,
      }}
    >
      <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 1.5,
            color: textColor,
            textTransform: "uppercase",
          }}
        >
          THE HACKFLOW PRESS
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamily: "Inter, Arial, sans-serif",
            fontWeight: 700,
            letterSpacing: 1.5,
            color: "#777777",
            textTransform: "uppercase",
          }}
        >
          OFFICIAL ANNOUNCEMENT
        </Text>
      </Row>

      <Divider
        style={{
          borderTop: `1px solid ${textColor}`,
        }}
      />

      <Text
        style={{
          fontSize: 13,
          textAlign: "center",
          fontFamily: "Inter, Arial, sans-serif",
          fontWeight: 600,
          letterSpacing: 1,
          color: textColor,
        }}
      >
        {websiteUrl}
      </Text>
    </Column>
  );
}

/**
 * CampaignOverlay: Translucent backdrop overlay that ensures strong editorial contrast.
 */
export function CampaignOverlay({
  children,
  backgroundOpacity = 0.20,
  width = 1080,
  height = 1920,
}: {
  children: React.ReactNode;
  backgroundOpacity?: number;
  width?: number;
  height?: number;
}) {
  return (
    <Column
      style={{
        width,
        height,
        padding: 64,
        justifyContent: "space-between",
        backgroundColor: `rgba(0,0,0,${backgroundOpacity})`,
        gap: 24,
      }}
    >
      {children}
    </Column>
  );
}

/**
 * NewspaperCollage: Reusable newspaper collage editorial announcement system for HackFlow.
 * Implements "THE HACKFLOW PRESS" using the photographic background.jpg newspaper collage.
 */
export function NewspaperCollage({
  eventName = "HackVelocity 2026",
  edition = "Spring Edition 2026",
  headline = "BREAKING THE ORDINARY.",
  subtitle = "A new generation of builders is arriving.",
  publicationDate = "April 17–19, 2026",
  campaignCategory = "OFFICIAL DISPATCH",
  websiteUrl = "hackvelocity2026.dev",
  backgroundImage = newspaperCollageBackgroundSrc,
  backgroundOpacity = 0.20,
  textColor = "#111111",
  canvasWidth = 1080,
  canvasHeight = 1920,
}: NewspaperCollageProps) {
  return (
    <Canvas
      width={canvasWidth}
      height={canvasHeight}
      title={`${eventName} - The HackFlow Press`}
      style={{
        backgroundColor: "#111111",
        color: textColor,
        fontFamily: "Georgia, serif",
        padding: 0,
        gap: 0,
      }}
    >
      <Layer
        style={{
          width: canvasWidth,
          height: canvasHeight,
          alignItems: "center",
          justifyItems: "center",
        }}
      >
        {/* Full-bleed overlapping newspaper collage */}
        <Image
          src={{
            src: backgroundImage,
            width: 675,
            height: 1200,
          }}
          alt="Overlapping black and white newspaper collage"
          style={{
            width: canvasWidth,
            height: canvasHeight,
          }}
        />

        {/* Editorial foreground hierarchy */}
        <CampaignOverlay
          backgroundOpacity={backgroundOpacity}
          width={canvasWidth}
          height={canvasHeight}
        >
          {/* Masthead */}
          <NewspaperMasthead
            eventName={eventName}
            edition={edition}
            publicationDate={publicationDate}
            textColor={textColor}
          />

          {/* Main Editorial Headline Panel */}
          <EditorialHeadline
            eventName={eventName}
            campaignCategory={campaignCategory}
            headline={headline}
            subtitle={subtitle}
            textColor={textColor}
          />

          {/* Footer */}
          <NewspaperFooter
            websiteUrl={websiteUrl}
            textColor={textColor}
          />
        </CampaignOverlay>
      </Layer>
    </Canvas>
  );
}

export default NewspaperCollage;

/**
 * Campaign Variant Configurations
 */
export const newspaperCollageVariants = {
  comingSoon: {
    headline: "COMING SOON.",
    subtitle: "A new generation of builders is arriving.",
    campaignCategory: "ADVANCE NOTICE",
  },
  registrationsOpen: {
    headline: "REGISTRATIONS OPEN.",
    subtitle: "Applications are now live for teams of 2 to 4 engineers.",
    campaignCategory: "REGISTRATION LAUNCH",
  },
  judgesRevealed: {
    headline: "BREAKING NEWS: JUDGES REVEALED.",
    subtitle: "Meet the pioneering industry leaders evaluating your builds.",
    campaignCategory: "STAKEHOLDER SPOTLIGHT",
  },
  partners: {
    headline: "THE PARTNERS BEHIND THE BUILD.",
    subtitle: "Strategic compute, API, and cloud sponsors powering HackVelocity.",
    campaignCategory: "PARTNER ANNOUNCEMENT",
  },
  selectedTeams: {
    headline: "SELECTED TEAMS ANNOUNCED.",
    subtitle: "Wave 1 finalist invitations have been dispatched to team leads.",
    campaignCategory: "OFFICIAL SELECTION",
  },
  winners: {
    headline: "THE WINNERS ARE HERE.",
    subtitle: "Celebrating $65,000 in non-dilutive prizes and groundbreaking prototypes.",
    campaignCategory: "DEMO DAY RESULTS",
  },
  countdown: {
    headline: "THE COUNTDOWN IS OVER.",
    subtitle: "Doors open Friday at 09:00 AM. 48 hours of pure engineering begins.",
    campaignCategory: "FINAL CALL",
  },
};

