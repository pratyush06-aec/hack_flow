import { sampleEventConfig } from "../src/data/sample-event";
import { renderAndSaveGraphic } from "../src/renderers/render-image";
import {
  IndividualTeamGraphic,
  BatchTeamsGraphic,
  SpeakerCardGraphic,
  SponsorGraphic,
  CountdownGraphic,
} from "../src/templates/graphics";

async function generateAllGraphics() {
  console.log("🎨 Compiling HackFlow Phase 4 Visual Communication Assets (PNG/SVG)...");

  const judge = sampleEventConfig.stakeholders.judges[0];
  const mentor = sampleEventConfig.stakeholders.mentors[0];
  const titleSponsor = sampleEventConfig.sponsors[0];

  const graphics = [
    {
      name: "selected-team-neuralflow",
      title: "Selected Team Card (PNG 1200x630)",
      element: <IndividualTeamGraphic config={sampleEventConfig} />,
      format: "png" as const,
    },
    {
      name: "selected-team-neuralflow",
      title: "Selected Team Card (SVG Vector)",
      element: <IndividualTeamGraphic config={sampleEventConfig} />,
      format: "svg" as const,
    },
    {
      name: "selected-teams-roster",
      title: "Wave 1 Teams Roster (PNG 1200x630)",
      element: <BatchTeamsGraphic config={sampleEventConfig} />,
      format: "png" as const,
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
    },
    {
      name: "sponsor-anthropic",
      title: "Title Sponsor Appreciation Card (PNG 1200x630)",
      element: <SponsorGraphic config={sampleEventConfig} sponsor={titleSponsor} />,
      format: "png" as const,
    },
    {
      name: "countdown-24h",
      title: "24-Hour Final Countdown Card (PNG 1200x630)",
      element: (
        <CountdownGraphic
          config={sampleEventConfig}
          daysRemaining={1}
          headline="FINAL CALL FOR BUILDERS"
          subheadline="24 Hours Until Hacking Begins"
        />
      ),
      format: "png" as const,
    },
  ];

  for (const item of graphics) {
    try {
      const saved = await renderAndSaveGraphic(item.element, {
        outputDir: "output/graphics",
        filename: item.name,
        format: item.format,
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
