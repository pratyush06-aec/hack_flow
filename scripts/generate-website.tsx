import path from "node:path";
import React from "react";
import { sampleEventConfig } from "@/data/sample-event";
import { HackathonWebsite } from "@/templates/website/hackathon-website";
import { renderWebsiteToFile } from "@/renderers/render-website";

async function main() {
  console.log("\n🌐 ========================================================");
  console.log("   HACKFLOW: Responsive Hackathon Website Generator");
  console.log("   Powered by Hyper Elements (Page root)");
  console.log("========================================================\n");

  const outputPath = path.resolve(process.cwd(), "output/website/index.html");

  console.log(`[Website] Compiling ${sampleEventConfig.meta.name} landing page...`);
  const startTime = Date.now();

  const element = React.createElement(HackathonWebsite, { config: sampleEventConfig });
  const result = await renderWebsiteToFile(element, outputPath);

  const duration = Date.now() - startTime;
  const sizeKb = (Buffer.byteLength(result.html, "utf-8") / 1024).toFixed(1);

  console.log(`[Website] Generated: output/website/index.html (${sizeKb} KB) in ${duration}ms`);
  console.log("\n========================================================");
  console.log("   Website Generation Finished Successfully! 🚀");
  console.log("========================================================\n");
}

main().catch((err) => {
  console.error("\n❌ Fatal Error generating hackathon website:", err);
  process.exit(1);
});
