import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { renderImage } from "@hyper-elements/react/image";
import { formatDiagnostics } from "@hyper-elements/react";
import { loadDefaultFonts } from "../src/renderers/render-image";
import {
  NewspaperComingSoon,
  NewspaperCampaign,
  newspaperBackgroundSrc,
} from "../src/templates/graphics/newspaper-coming-soon";

async function main() {
  console.log("📰 Rendering Luxury Newspaper Editorial Campaign Graphics...");

  const bgPath = path.resolve(process.cwd(), "public/assets/download.jpg");
  const background = await readFile(bgPath);
  const fonts = await loadDefaultFonts();

  await mkdir("output/graphics", { recursive: true });

  // 1. Render Coming Soon (1080x1350 Instagram Portrait)
  const { image: comingSoonImage, diagnostics: csDiag } = await renderImage(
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
      fonts,
      images: {
        [newspaperBackgroundSrc]: background,
      },
    }
  );
  await writeFile("output/graphics/newspaper-coming-soon.png", comingSoonImage);

  // 2. Render Coming Soon Alternative Tall (1080x1458)
  const { image: tallImage } = await renderImage(
    <NewspaperComingSoon
      eventName="HackVelocity 2026"
      edition="Spring Edition 2026"
      headline="COMING SOON"
      subtitle="A NEW GENERATION OF BUILDERS."
      announcementDate="April 17–19, 2026"
      websiteUrl="hackvelocity2026.dev"
      backgroundImage={newspaperBackgroundSrc}
      width={1080}
      height={1458}
    />,
    {
      fonts,
      images: {
        [newspaperBackgroundSrc]: background,
      },
    }
  );
  await writeFile("output/graphics/newspaper-coming-soon-tall.png", tallImage);

  // 3. Render Registrations Open (1080x1350)
  const { image: regImage } = await renderImage(
    <NewspaperCampaign
      eventName="HackVelocity 2026"
      edition="Spring Edition 2026"
      variant="registration"
      announcementDate="April 17–19, 2026"
      websiteUrl="hackvelocity2026.dev/apply"
      backgroundImage={newspaperBackgroundSrc}
      width={1080}
      height={1350}
    />,
    {
      fonts,
      images: {
        [newspaperBackgroundSrc]: background,
      },
    }
  );
  await writeFile("output/graphics/newspaper-registration.png", regImage);

  // 4. Render Judges Reveal (1080x1350)
  const { image: judgesImage } = await renderImage(
    <NewspaperCampaign
      eventName="HackVelocity 2026"
      edition="Spring Edition 2026"
      variant="judges"
      announcementDate="April 17–19, 2026"
      websiteUrl="hackvelocity2026.dev/judges"
      backgroundImage={newspaperBackgroundSrc}
      width={1080}
      height={1350}
    />,
    {
      fonts,
      images: {
        [newspaperBackgroundSrc]: background,
      },
    }
  );
  await writeFile("output/graphics/newspaper-judges.png", judgesImage);

  if (csDiag && csDiag.length > 0) {
    console.log(formatDiagnostics(csDiag));
  }

  console.log("✅ Newspaper campaign generated successfully:");
  console.log("   - output/graphics/newspaper-coming-soon.png [1080x1350]");
  console.log("   - output/graphics/newspaper-coming-soon-tall.png [1080x1458]");
  console.log("   - output/graphics/newspaper-registration.png [1080x1350]");
  console.log("   - output/graphics/newspaper-judges.png [1080x1350]");
}

main().catch(console.error);
