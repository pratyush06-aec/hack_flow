import path from "node:path";
import React from "react";
import { sampleEventConfig } from "@/data/sample-event";
import EventWebsite from "@/templates/website/event-website";
import { renderWebsiteToFile } from "@/renderers/render-website";

async function main() {
  console.log("\n🌐 ========================================================");
  console.log("   HACKFLOW: Editorial Hackathon Website Generator");
  console.log("   Swiss Minimalist Edition (Lenbachhaus Design Language)");
  console.log("   Powered by Hyper Elements (Page root)");
  console.log("========================================================\n");

  const editorialPath = path.resolve(process.cwd(), "output/website/index.html");

  console.log(`[Website] Compiling Flagship Editorial Website (${sampleEventConfig.meta.name})...`);
  const start = Date.now();
  const elEditorial = React.createElement(EventWebsite, { config: sampleEventConfig });
  const resEditorial = await renderWebsiteToFile(elEditorial, editorialPath);
  const dur = Date.now() - start;
  const size = (Buffer.byteLength(resEditorial.html, "utf-8") / 1024).toFixed(1);
  console.log(`[Website] Generated: output/website/index.html (${size} KB) in ${dur}ms`);

  console.log("\n========================================================");
  console.log("   Website Generation Finished Successfully! 🚀");
  console.log("========================================================\n");
}

main().catch((err) => {
  console.error("\n❌ Fatal Error generating hackathon website:", err);
  process.exit(1);
});
