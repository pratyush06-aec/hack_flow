import { describe, it, expect } from "vitest";
import { sampleEventConfig } from "@/data/sample-event";
import { renderGraphic, renderAndSaveGraphic } from "@/renderers/render-image";
import {
  IndividualTeamGraphic,
  BatchTeamsGraphic,
  SpeakerCardGraphic,
  SponsorGraphic,
  CountdownGraphic,
  TeamSelectionGraphic,
  selectionBackgroundSrc,
  NewspaperComingSoon,
  NewspaperCampaign,
  newspaperBackgroundSrc,
  NewspaperCollage,
  newspaperCollageBackgroundSrc,
} from "@/templates/graphics";
import fs from "node:fs/promises";
import path from "node:path";

describe("Visual Communication Assets / Canvas Renderer (Phase 4)", () => {
  it("renders IndividualTeamGraphic to valid PNG bytes", async () => {
    const result = await renderGraphic(
      <IndividualTeamGraphic config={sampleEventConfig} />
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.width).toBe(1200);
    expect(result.height).toBe(630);
    expect(result.format).toBe("png");

    // PNG signature: 0x89 0x50 0x4E 0x47 (‰PNG)
    expect(result.image[0]).toBe(0x89);
    expect(result.image[1]).toBe(0x50);
    expect(result.image[2]).toBe(0x4e);
    expect(result.image[3]).toBe(0x47);
  });

  it("renders IndividualTeamGraphic to valid SVG markup", async () => {
    const result = await renderGraphic(
      <IndividualTeamGraphic config={sampleEventConfig} />,
      { format: "svg" }
    );

    expect(result.image).toBeDefined();
    expect(result.format).toBe("svg");

    const svgText = Buffer.from(result.image).toString("utf-8");
    expect(svgText).toContain("<svg");
    expect(svgText).toContain("<path");
  });

  it("renders BatchTeamsGraphic with full team roster", async () => {
    const result = await renderGraphic(
      <BatchTeamsGraphic config={sampleEventConfig} />
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.image[0]).toBe(0x89);
  });

  it("renders SpeakerCardGraphic for a distinguished judge", async () => {
    const judge = sampleEventConfig.stakeholders.judges[0];
    const result = await renderGraphic(
      <SpeakerCardGraphic config={sampleEventConfig} person={judge} roleType="judge" />
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.image[0]).toBe(0x89);
  });

  it("renders SponsorGraphic with tier badge", async () => {
    const sponsor = sampleEventConfig.sponsors[0];
    const result = await renderGraphic(
      <SponsorGraphic config={sampleEventConfig} sponsor={sponsor} />
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.image[0]).toBe(0x89);
  });

  it("renders CountdownGraphic with remaining days", async () => {
    const result = await renderGraphic(
      <CountdownGraphic config={sampleEventConfig} daysRemaining={3} />
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.image[0]).toBe(0x89);
  });

  it("renders TeamSelectionGraphic to valid cinematic PNG bytes", async () => {
    const bgBuffer = await fs.readFile(path.resolve(process.cwd(), "public/assets/selection.jpg"));
    const result = await renderGraphic(
      <TeamSelectionGraphic
        eventName="HackVelocity 2026"
        edition="Spring Edition"
        selectedTeams={100}
        headline="YOU MADE IT."
        websiteUrl="hackvelocity2026.dev"
        width={1080}
        height={1458}
      />,
      {
        images: {
          [selectionBackgroundSrc]: bgBuffer,
        },
      }
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.width).toBe(1080);
    expect(result.height).toBe(1458);
    expect(result.image[0]).toBe(0x89);
    expect(result.image[1]).toBe(0x50);
  });

  it("renders NewspaperComingSoon to valid luxury editorial PNG bytes", async () => {
    const bgPath = path.resolve(process.cwd(), "public/assets/download.jpg");
    let bgBuffer: Buffer;
    try {
      bgBuffer = await fs.readFile(bgPath);
    } catch {
      bgBuffer = Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
        "base64"
      );
    }

    const result = await renderGraphic(
      <NewspaperComingSoon
        eventName="HackVelocity 2026"
        edition="Spring Edition 2026"
        headline="COMING SOON"
        subtitle="A NEW GENERATION OF BUILDERS."
        announcementDate="April 17–19, 2026"
        websiteUrl="hackvelocity2026.dev"
        backgroundImage={newspaperBackgroundSrc}
        width={1080}
        height={1350}
      />,
      {
        images: {
          [newspaperBackgroundSrc]: bgBuffer,
        },
      }
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.width).toBe(1080);
    expect(result.height).toBe(1350);
    expect(result.image[0]).toBe(0x89); // PNG signature
    expect(result.image[1]).toBe(0x50);
  });

  it("renders NewspaperCampaign registration variant to valid PNG bytes", async () => {
    const bgPath = path.resolve(process.cwd(), "public/assets/download.jpg");
    let bgBuffer: Buffer;
    try {
      bgBuffer = await fs.readFile(bgPath);
    } catch {
      bgBuffer = Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
        "base64"
      );
    }

    const result = await renderGraphic(
      <NewspaperCampaign
        eventName="HackVelocity 2026"
        edition="Spring Edition 2026"
        variant="registration"
        width={1080}
        height={1350}
      />,
      {
        images: {
          [newspaperBackgroundSrc]: bgBuffer,
        },
      }
    );

    expect(result.image).toBeDefined();
    expect(result.width).toBe(1080);
    expect(result.height).toBe(1350);
    expect(result.image[0]).toBe(0x89);
  });

  it("renders NewspaperCollage (The HackFlow Press) to valid editorial PNG bytes", async () => {
    const bgPath = path.resolve(process.cwd(), "public/assets/background.jpg");
    let bgBuffer: Buffer;
    try {
      bgBuffer = await fs.readFile(bgPath);
    } catch {
      bgBuffer = Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
        "base64"
      );
    }

    const result = await renderGraphic(
      <NewspaperCollage
        eventName="HackVelocity 2026"
        edition="Special Edition • Vol. 01"
        headline="BREAKING THE ORDINARY."
        subtitle="A NEW GENERATION OF BUILDERS IS ARRIVING."
        publicationDate="April 17–19, 2026"
        websiteUrl="hackvelocity2026.dev"
        canvasWidth={1080}
        canvasHeight={1920}
      />,
      {
        images: {
          [newspaperCollageBackgroundSrc]: bgBuffer,
        },
      }
    );

    expect(result.image).toBeDefined();
    expect(result.image.length).toBeGreaterThan(1000);
    expect(result.width).toBe(1080);
    expect(result.height).toBe(1920);
    expect(result.image[0]).toBe(0x89);
    expect(result.image[1]).toBe(0x50);
  });

  it("renderAndSaveGraphic saves a PNG file to the output directory", async () => {
    const testDir = "output/test-graphics";
    const filename = "test-team-graphic";

    const saved = await renderAndSaveGraphic(
      <IndividualTeamGraphic config={sampleEventConfig} />,
      {
        outputDir: testDir,
        filename,
        format: "png",
      }
    );

    expect(saved.byteSize).toBeGreaterThan(1000);
    expect(saved.filePath).toContain(".png");

    const stats = await fs.stat(saved.filePath);
    expect(stats.isFile()).toBe(true);

    // Clean up
    await fs.rm(path.resolve(process.cwd(), testDir), { recursive: true, force: true });
  });
});
