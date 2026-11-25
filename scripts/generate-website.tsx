import path from "node:path";
import React from "react";
import { sampleEventConfig } from "@/data/sample-event";
import EventWebsite from "@/templates/website/event-website";
import { HackathonWebsite } from "@/templates/website/hackathon-website";
import { renderWebsiteToFile } from "@/renderers/render-website";

async function main() {
  console.log("\n🌐 ========================================================");
  console.log("   HACKFLOW: Editorial Hackathon Website Generator");
  console.log("   Swiss Minimalist Edition (Lenbachhaus Design Language)");
  console.log("   Powered by Hyper Elements (Page root)");
  console.log("========================================================\n");

  const editorialPath = path.resolve(process.cwd(), "output/website/index.html");
  const techPath = path.resolve(process.cwd(), "output/website/tech-index.html");

  console.log(`[Website] Compiling Flagship Editorial Website (${sampleEventConfig.meta.name})...`);
  const start1 = Date.now();
  const elEditorial = React.createElement(EventWebsite, { config: sampleEventConfig });
  const resEditorial = await renderWebsiteToFile(elEditorial, editorialPath);
  const dur1 = Date.now() - start1;
  const size1 = (Buffer.byteLength(resEditorial.html, "utf-8") / 1024).toFixed(1);
  console.log(`[Website] Generated: output/website/index.html (${size1} KB) in ${dur1}ms`);

  console.log(`[Website] Compiling Alternate Systems Theme (${sampleEventConfig.meta.name})...`);
  const start2 = Date.now();
  const elTech = React.createElement(HackathonWebsite, { config: sampleEventConfig });
  const resTech = await renderWebsiteToFile(elTech, techPath);
  const dur2 = Date.now() - start2;
  const size2 = (Buffer.byteLength(resTech.html, "utf-8") / 1024).toFixed(1);
  console.log(`[Website] Generated: output/website/tech-index.html (${size2} KB) in ${dur2}ms`);

  console.log("\n========================================================");
  console.log("   Website Generation Finished Successfully! 🚀");
  console.log("========================================================\n");
}

main().catch((err) => {
  console.error("\n❌ Fatal Error generating hackathon website:", err);
  process.exit(1);
});
