import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderImage } from "@hyper-elements/react/image";
import { formatDiagnostics } from "@hyper-elements/react";
import { loadDefaultFonts } from "../src/renderers/render-image";
import TeamSelectionGraphic, {
  selectionBackgroundSrc,
} from "../src/templates/graphics/team-selection";

async function main() {
  console.log("🎬 Rendering Cinematic Monochrome Announcement Graphic...");

  const bgPath = path.resolve(process.cwd(), "public/assets/selection.jpg");
  const background = await readFile(bgPath);
  const fonts = await loadDefaultFonts();

  // 1. Render Default 1080x1458 Team Selection Announcement Graphic
  const { image, diagnostics } = await renderImage(
    React.createElement(TeamSelectionGraphic, {
      eventName: "HackVelocity 2026",
      edition: "Spring Edition",
      selectedTeams: 100,
      headline: "YOU MADE IT.",
      websiteUrl: "hackvelocity2026.dev",
      width: 1080,
      height: 1458,
    }),
    {
      fonts,
      images: {
        [selectionBackgroundSrc]: background,
      },
    }
  );

  await mkdir("output/graphics", { recursive: true });
  await writeFile("output/graphics/team-selection.png", image);

  // 2. Also render Instagram portrait aspect ratio (1080x1350)
  const { image: igImage } = await renderImage(
    React.createElement(TeamSelectionGraphic, {
      eventName: "HackVelocity 2026",
      edition: "Spring Edition",
      selectedTeams: 100,
      headline: "YOU MADE IT.",
      websiteUrl: "hackvelocity2026.dev",
      width: 1080,
      height: 1350,
    }),
    {
      fonts,
      images: {
        [selectionBackgroundSrc]: background,
      },
    }
  );
  await writeFile("output/graphics/team-selection-instagram.png", igImage);

  if (diagnostics && diagnostics.length > 0) {
    console.log(formatDiagnostics(diagnostics));
  }

  console.log("✅ Selection graphic generated successfully:");
  console.log("   - output/graphics/team-selection.png [1080x1458]");
  console.log("   - output/graphics/team-selection-instagram.png [1080x1350]");
}

main().catch(console.error);
