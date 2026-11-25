import nodemailer from "nodemailer";
import fs from "node:fs/promises";
import path from "node:path";
import { loadAppEnv } from "../src/config/env";

async function sendTestEmail() {
  const env = loadAppEnv();

  if (!env.smtpUser || !env.smtpPass) {
    console.error("\n❌ Missing or Placeholder SMTP Credentials!");
    console.error("--------------------------------------------------");
    console.error("HackFlow checked .env.local and .env, but valid credentials were not found.");
    console.error("To send a live test email via Gmail SMTP:");
    console.error("1. Open .env.local (or .env)");
    console.error("2. Set SMTP_USER to your Gmail address");
    console.error("3. Set SMTP_PASS to your 16-character Google App Password");
    console.error("   (Generate at: https://myaccount.google.com/apppasswords)");
    console.error("4. Set TEST_RECIPIENT to your email address\n");
    process.exit(1);
  }

  // Parse template argument from command line (e.g. --template participant-selection)
  const args = process.argv.slice(2);
  let templateName = "participant-selection";
  const templateIdx = args.indexOf("--template");
  if (templateIdx !== -1 && args[templateIdx + 1]) {
    templateName = args[templateIdx + 1];
  }

  const destination = env.testRecipient || env.smtpUser;

  console.log(`\n📧 Preparing live test email for: ${templateName}`);
  console.log(`   Destination: ${destination}`);
  console.log(`   Sender Auth: ${env.smtpUser}`);

  // Load compiled HTML and plain-text output
  const htmlPath = path.resolve(process.cwd(), `output/emails/${templateName}.html`);
  const textPath = path.resolve(process.cwd(), `output/emails/${templateName}.txt`);

  let htmlContent: string;
  let textContent: string;

  try {
    htmlContent = await fs.readFile(htmlPath, "utf8");
    textContent = await fs.readFile(textPath, "utf8");
  } catch (err) {
    console.error(`❌ Could not find compiled email at ${htmlPath}`);
    console.log("👉 Please run 'pnpm run generate:emails' first to compile all templates.\n");
    process.exit(1);
  }

  // Create Nodemailer transport
  const transporter = nodemailer.createTransport({
    host: env.smtpHost,
    port: env.smtpPort,
    secure: env.smtpSecure,
    auth: {
      user: env.smtpUser,
      pass: env.smtpPass,
    },
  });

  console.log(`🔄 Verifying connection to ${env.smtpHost}:${env.smtpPort}...`);
  try {
    await transporter.verify();
    console.log("✅ SMTP Authentication successful!");
  } catch (err: any) {
    console.error("\n❌ SMTP Connection / Authentication failed:");
    console.error(err.message || err);
    console.error("\n💡 Common Gmail SMTP checks:");
    console.error("- Did you use your 16-character Google App Password (not account password)?");
    console.error("- Is 2-Step Verification enabled on your Google Account?");
    console.error("- Verify there are no typos in SMTP_USER in .env.local\n");
    process.exit(1);
  }

  const subjectMap: Record<string, string> = {
    "participant-selection": "🎉 Congratulations! Your team is selected for HackVelocity 2026",
    "registration-confirmation": "Application Received: HackVelocity 2026",
    "participant-onboarding": "Participant Onboarding & Wi-Fi Credentials: HackVelocity 2026",
    "waitlist": "Admissions Status Update: HackVelocity 2026",
    "event-reminder": "⏰ Reminder: HackVelocity 2026 begins in 24 hours!",
    "judge-invitation": "Official Invitation: Judge Panel for HackVelocity 2026",
    "mentor-invitation": "Mentorship Opportunity: HackVelocity 2026",
    "sponsor-outreach": "Strategic Sponsorship & Developer Engagement: HackVelocity 2026",
    "community-partner": "Community Co-Branding Partnership: HackVelocity 2026",
    "thank-you": "Heartfelt Thanks from the HackVelocity 2026 Team",
  };

  const subject = subjectMap[templateName] || `Test Email: ${templateName}`;

  console.log(`🚀 Dispatching email: "${subject}"...`);

  const info = await transporter.sendMail({
    from: `"${env.senderName}" <${env.senderEmail || env.smtpUser}>`,
    to: destination,
    subject: `[TEST] ${subject}`,
    text: textContent,
    html: htmlContent,
  });

  console.log("\n========================================================");
  console.log("🎉 Test email delivered successfully!");
  console.log(`   Message ID : ${info.messageId}`);
  console.log(`   Sent to    : ${destination}`);
  console.log(`   Template   : ${templateName}`);
  console.log("========================================================\n");
  console.log("👉 Check your inbox to inspect the rendered email!");
}

sendTestEmail().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
