import { sampleEventConfig } from "../src/data/sample-event";
import { renderAndSaveDocument } from "../src/renderers/render-document";
import {
  SponsorshipBrochure,
  RunOfShowDocument,
  ParticipantHandbook,
} from "../src/templates/documents";

async function generateAllDocuments() {
  console.log("📄 Compiling HackFlow Phase 3 Official Event Documents (Printable PDFs)...");

  const documents = [
    {
      name: "sponsorship-brochure",
      title: "Sponsorship Brochure (5 Pages, A4)",
      element: <SponsorshipBrochure config={sampleEventConfig} />,
    },
    {
      name: "run-of-show",
      title: "Master Run-of-the-Show (3 Pages, A4)",
      element: <RunOfShowDocument config={sampleEventConfig} />,
    },
    {
      name: "participant-handbook",
      title: "Participant Handbook (4 Pages, A4)",
      element: <ParticipantHandbook config={sampleEventConfig} />,
    },
  ];

  for (const doc of documents) {
    try {
      const saved = await renderAndSaveDocument(doc.element, {
        outputDir: "output/documents",
        filename: doc.name,
      });

      const kb = (saved.byteSize / 1024).toFixed(1);
      console.log(`  ✓ [SAVED] ${doc.name} (${doc.title}) -> ${saved.pdfPath} [${kb} KB]`);
    } catch (err: any) {
      console.error(`  ✗ [FAILED] ${doc.name}:`, err.message || err);
      process.exitCode = 1;
    }
  }

  if (process.exitCode === 1) {
    console.error("\n❌ Some documents failed to compile.");
  } else {
    console.log("\n🎉 All official event documents successfully compiled and saved to output/documents/!\n");
  }
}

generateAllDocuments().catch((err) => {
  console.error("Fatal error during document generation:", err);
  process.exit(1);
});
