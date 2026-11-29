import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { renderImage } from "@hyper-elements/react/image";
import { loadDefaultFonts } from "../src/renderers/render-image";
import {
  NewspaperCollage,
  newspaperCollageBackgroundSrc,
  newspaperCollageVariants,
} from "../src/templates/graphics/newspaper-collage";

async function main() {
  console.log("📰 Compiling The HackFlow Press Newspaper Collage Graphics...");

  const bgPath = path.resolve(process.cwd(), "public/assets/background.jpg");
  const background = await readFile(bgPath);
  const fonts = await loadDefaultFonts();

  await mkdir("output/graphics", { recursive: true });

  const renderOpts = {
    fonts,
    images: {
      [newspaperCollageBackgroundSrc]: background,
    },
  };

  // 1. Master Flagship Graphic: BREAKING THE ORDINARY (1080x1920)
  const { image: masterImage } = await renderImage(
    <NewspaperCollage
      eventName="HackVelocity 2026"
      edition="Spring Edition 2026"
      headline="BREAKING THE ORDINARY."
      subtitle="A new generation of builders is arriving."
      publicationDate="April 17–19, 2026"
      websiteUrl="hackvelocity2026.dev"
      backgroundImage={newspaperCollageBackgroundSrc}
    />,
    renderOpts
  );
  await writeFile("output/graphics/hackflow-press.png", masterImage);
  console.log("  ✓ [SAVED] output/graphics/hackflow-press.png");

  // 2. Render Campaign Variants
  const variants = [
    { key: "coming-soon", data: newspaperCollageVariants.comingSoon },
    { key: "registrations", data: newspaperCollageVariants.registrationsOpen },
    { key: "judges", data: newspaperCollageVariants.judgesRevealed },
    { key: "partners", data: newspaperCollageVariants.partners },
    { key: "selected-teams", data: newspaperCollageVariants.selectedTeams },
    { key: "winners", data: newspaperCollageVariants.winners },
    { key: "countdown", data: newspaperCollageVariants.countdown },
  ];

  for (const v of variants) {
    const { image } = await renderImage(
      <NewspaperCollage
        eventName="HackVelocity 2026"
        edition="Spring Edition 2026"
        headline={v.data.headline}
        subtitle={v.data.subtitle}
        campaignCategory={v.data.campaignCategory}
        publicationDate="April 17–19, 2026"
        websiteUrl="hackvelocity2026.dev"
        backgroundImage={newspaperCollageBackgroundSrc}
      />,
      renderOpts
    );
    await writeFile(`output/graphics/hackflow-press-${v.key}.png`, image);
    console.log(`  ✓ [SAVED] output/graphics/hackflow-press-${v.key}.png`);
  }

  console.log("🎉 All The HackFlow Press newspaper collage graphics generated successfully!\n");
}

main().catch((err) => {
  console.error("Failed to render newspaper collage graphics:", err);
  process.exit(1);
});

