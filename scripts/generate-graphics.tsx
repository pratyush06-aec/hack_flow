import fs from "node:fs/promises";
import path from "node:path";
import { sampleEventConfig } from "../src/data/sample-event";
import { renderAndSaveGraphic } from "../src/renderers/render-image";
import {
  IndividualTeamGraphic,
  BatchTeamsGraphic,
  SpeakerCardGraphic,
  SponsorGraphic,
  CountdownGraphic,
  TeamSelectionGraphic,
  selectionBackgroundSrc,
  NewspaperComingSoon,
  newspaperBackgroundSrc,
  NewspaperCollage,
  newspaperCollageBackgroundSrc,
} from "../src/templates/graphics";

async function generateAllGraphics() {
  console.log("🎨 Compiling HackFlow Phase 4 Visual Communication Assets (PNG/SVG)...");

  const judge = sampleEventConfig.stakeholders.judges[0];
  const mentor = sampleEventConfig.stakeholders.mentors[0];
  const titleSponsor = sampleEventConfig.sponsors[0];

  const selectionBgPath = path.resolve(process.cwd(), "public/assets/selection.jpg");
  let selectionBgBuffer: Buffer | undefined;
  try {
    selectionBgBuffer = await fs.readFile(selectionBgPath);
  } catch {
    // fallback if file not found
  }

  const downloadBgPath = path.resolve(process.cwd(), "public/assets/download.jpg");
  let downloadBgBuffer: Buffer | undefined;
  try {
    downloadBgBuffer = await fs.readFile(downloadBgPath);
  } catch {
    // fallback if file not found
  }

  const backgroundBgPath = path.resolve(process.cwd(), "public/assets/background.jpg");
  let backgroundBgBuffer: Buffer | undefined;
  try {
    backgroundBgBuffer = await fs.readFile(backgroundBgPath);
  } catch {
    // fallback if file not found
  }

  interface GraphicItem {
    name: string;
    title: string;
    element: React.ReactElement;
    format: "png" | "svg";
    images?: Record<string, Buffer>;
  }

  const graphics: GraphicItem[] = [
    {
      name: "selected-team-neuralflow",
      title: "Selected Team Card (PNG 1200x630)",
      element: <IndividualTeamGraphic config={sampleEventConfig} />,
      format: "png" as const,
      images: downloadBgBuffer ? { ["/assets/download.jpg"]: downloadBgBuffer } : undefined,
    },
    {
      name: "selected-team-neuralflow",
      title: "Selected Team Card (SVG Vector)",
      element: <IndividualTeamGraphic config={sampleEventConfig} />,
      format: "svg" as const,
      images: downloadBgBuffer ? { ["/assets/download.jpg"]: downloadBgBuffer } : undefined,
    },
    {
      name: "selected-teams-roster",
      title: "Wave 1 Teams Roster (PNG 1200x630)",
      element: <BatchTeamsGraphic config={sampleEventConfig} />,
      format: "png" as const,
      images: undefined,
    },
    {
      name: "team-selection",
      title: "Cinematic Monochrome Announcement Graphic (1080x1458)",
      element: (
        <TeamSelectionGraphic
          eventName={sampleEventConfig.meta.name}
          edition={sampleEventConfig.meta.edition}
          selectedTeams={100}
          headline="YOU MADE IT."
          websiteUrl={sampleEventConfig.meta.websiteUrl}
          width={1080}
          height={1458}
        />
      ),
      format: "png" as const,
      images: selectionBgBuffer ? { [selectionBackgroundSrc]: selectionBgBuffer } : undefined,
    },
    {
      name: "team-selection-instagram",
      title: "Cinematic Monochrome Instagram Portrait (1080x1350)",
      element: (
        <TeamSelectionGraphic
          eventName={sampleEventConfig.meta.name}
          edition={sampleEventConfig.meta.edition}
          selectedTeams={100}
          headline="YOU MADE IT."
          websiteUrl={sampleEventConfig.meta.websiteUrl}
          width={1080}
          height={1350}
        />
      ),
      format: "png" as const,
      images: selectionBgBuffer ? { [selectionBackgroundSrc]: selectionBgBuffer } : undefined,
    },
    {
      name: "newspaper-coming-soon",
      title: "Luxury Newspaper Editorial Campaign (1080x1350)",
      element: (
        <NewspaperComingSoon
          eventName={sampleEventConfig.meta.name}
          edition={sampleEventConfig.meta.edition}
          headline="COMING SOON"
          subtitle="A NEW GENERATION OF BUILDERS."
          announcementDate={sampleEventConfig.dates.displayDate}
          websiteUrl={sampleEventConfig.meta.websiteUrl}
          width={1080}
          height={1350}
        />
      ),
      format: "png" as const,
      images: downloadBgBuffer ? { [newspaperBackgroundSrc]: downloadBgBuffer } : undefined,
    },
    {
      name: "newspaper-coming-soon-tall",
      title: "Luxury Newspaper Campaign Tall (1080x1458)",
      element: (
        <NewspaperComingSoon
          eventName={sampleEventConfig.meta.name}
          edition={sampleEventConfig.meta.edition}
          headline="COMING SOON"
          subtitle="A NEW GENERATION OF BUILDERS."
          announcementDate={sampleEventConfig.dates.displayDate}
          websiteUrl={sampleEventConfig.meta.websiteUrl}
          width={1080}
          height={1458}
        />
      ),
      format: "png" as const,
      images: downloadBgBuffer ? { [newspaperBackgroundSrc]: downloadBgBuffer } : undefined,
    },
    {
      name: "hackflow-press",
      title: "The HackFlow Press Newspaper Collage (1080x1920)",
      element: (
        <NewspaperCollage
          eventName={sampleEventConfig.meta.name}
          edition={sampleEventConfig.meta.edition}
          headline="BREAKING THE ORDINARY."
          subtitle="A new generation of builders is arriving."
          publicationDate={sampleEventConfig.dates.displayDate}
          websiteUrl={sampleEventConfig.meta.websiteUrl}
        />
      ),
      format: "png" as const,
      images: backgroundBgBuffer ? { [newspaperCollageBackgroundSrc]: backgroundBgBuffer } : undefined,
    },
    {
      name: "judge-dr-aris-thorne",
      title: "Distinguished Judge Card (PNG 1200x630)",
      element: (
        <SpeakerCardGraphic
          config={sampleEventConfig}
          person={judge}
          roleType="judge"
          trackOrTopic="Autonomous AI Agents"
        />
      ),
      format: "png" as const,
      images: downloadBgBuffer ? { ["/assets/download.jpg"]: downloadBgBuffer } : undefined,
    },
    {
      name: "mentor-marcus-vance",
      title: "Technical Mentor Card (PNG 1200x630)",
      element: (
        <SpeakerCardGraphic
          config={sampleEventConfig}
          person={mentor}
          roleType="mentor"
          trackOrTopic="Distributed Consensus & Tooling"
        />
      ),
      format: "png" as const,
      images: downloadBgBuffer ? { ["/assets/download.jpg"]: downloadBgBuffer } : undefined,
    },
    {
      name: "sponsor-anthropic",
      title: "Title Sponsor Appreciation Card (PNG 1200x630)",
      element: <SponsorGraphic config={sampleEventConfig} sponsor={titleSponsor} />,
      format: "png" as const,
      images: downloadBgBuffer ? { ["/assets/download.jpg"]: downloadBgBuffer } : undefined,
    },
    {
      name: "countdown-24h",
      title: "24-Hour Final Countdown Card (PNG 1200x630)",
      element: (
        <CountdownGraphic
          config={sampleEventConfig}
          daysRemaining={1}
          headline="24 HOURS TO GO!"
          subheadline="READY YOUR REPOS • REPORTING: FRIDAY 05:00 PM UTC"
        />
      ),
      format: "png" as const,
      images: selectionBgBuffer ? { ["/assets/selection.jpg"]: selectionBgBuffer } : undefined,
    },
  ];

  for (const item of graphics) {
    try {
      const saved = await renderAndSaveGraphic(item.element, {
        outputDir: "output/graphics",
        filename: item.name,
        format: item.format,
        images: item.images,
      });

      const kb = (saved.byteSize / 1024).toFixed(1);
      console.log(`  ✓ [SAVED] ${item.name}.${item.format} (${item.title}) -> ${saved.filePath} [${kb} KB]`);
    } catch (err: any) {
      console.error(`  ✗ [FAILED] ${item.name}:`, err.message || err);
      process.exitCode = 1;
    }
  }

  if (process.exitCode === 1) {
    console.error("\n❌ Some graphics failed to compile.");
  } else {
    console.log("\n🎉 All visual communication assets successfully compiled and saved to output/graphics/!\n");
  }
}

generateAllGraphics().catch((err) => {
  console.error("Fatal error during graphic generation:", err);
  process.exit(1);
});
