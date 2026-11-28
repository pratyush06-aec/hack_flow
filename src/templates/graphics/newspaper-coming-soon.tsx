import {
  NewspaperCampaign,
  newspaperBackgroundSrc,
  type NewspaperCampaignProps,
} from "./newspaper-campaign";

export {
  NewspaperCampaign,
  newspaperBackgroundSrc,
  type NewspaperCampaignProps,
};

/**
 * NewspaperComingSoon:
 * Luxury Newspaper Editorial Coming Soon Graphic.
 * Built with @hyper-elements/react Canvas, Layer, and Image.
 * Inspired by reference asset download.jpg.
 */
export function NewspaperComingSoon({
  eventName = "HackVelocity 2026",
  edition = "Spring Edition 2026",
  headline = "COMING SOON",
  subtitle = "A NEW GENERATION OF BUILDERS.",
  announcementDate = "April 17–19, 2026",
  websiteUrl = "hackvelocity2026.dev",
  backgroundImage = newspaperBackgroundSrc,
  width = 1080,
  height = 1350,
}: NewspaperCampaignProps) {
  return (
    <NewspaperCampaign
      eventName={eventName}
      edition={edition}
      headline={headline}
      subtitle={subtitle}
      announcementDate={announcementDate}
      websiteUrl={websiteUrl}
      backgroundImage={backgroundImage}
      width={width}
      height={height}
      variant="coming-soon"
    />
  );
}

export default NewspaperComingSoon;
