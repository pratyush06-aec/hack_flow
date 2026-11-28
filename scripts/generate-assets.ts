import { execSync } from "node:child_process";

console.log("\n🚀 ========================================================");
console.log("   HACKFLOW: Master Asset Generation Pipeline");
console.log("   Compiling Emails, Documents, Graphics & Website");
console.log("========================================================\n");

const commands = [
  { name: "Phase 2: Emails (10 Templates)", cmd: "npx tsx scripts/generate-emails.ts" },
  { name: "Phase 3: Documents (3 Printable PDFs)", cmd: "npx tsx scripts/generate-documents.tsx" },
  { name: "Phase 4: Announcement Graphics (7 PNG/SVG)", cmd: "npx tsx scripts/generate-graphics.tsx" },
  { name: "Phase 5: Flagship Editorial Website (Swiss/Lenbachhaus)", cmd: "npx tsx scripts/generate-website.tsx" },
];

for (const { name, cmd } of commands) {
  console.log(`\n▶️ Running: ${name}...`);
  try {
    execSync(cmd, { stdio: "inherit" });
  } catch (err) {
    console.error(`❌ Failed: ${name}`, err);
    process.exit(1);
  }
}

console.log("\n========================================================");
console.log("   ✅ All HackFlow Assets Compiled Successfully! 🚀");
console.log("========================================================\n");
