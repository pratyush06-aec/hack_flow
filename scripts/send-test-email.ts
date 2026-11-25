import nodemailer from "nodemailer";
import fs from "node:fs/promises";
import path from "node:path";

// Load .env using standard library Node.js 20+ feature (Ponytail standard)
try {
  process.loadEnvFile();
} catch {
  // If .env file doesn't exist yet, we will handle and report gracefully below
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  senderName: string;
  senderEmail: string;
  recipient: string;
}

function getSmtpConfig(): SmtpConfig {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    console.error("\n❌ Missing SMTP Credentials in .env!");
    console.error("--------------------------------------------------");
    console.error("To send a live test email via Gmail SMTP, please:");
    console.error("1. Copy .env.example to .env:  cp .env.example .env");
    console.error("2. Set SMTP_USER to your Gmail address");
    console.error("3. Set SMTP_PASS to your 16-character Google App Password");
    console.error("   (Generate at: https://myaccount.google.com/apppasswords)");
    console.error("4. Set TEST_RECIPIENT to the email address you want to receive the test\n");
    process.exit(1);
  }

  return {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "465", 10),
    secure: process.env.SMTP_SECURE !== "false",
    user,
    pass: pass.replace(/\s+/g, ""), // Strip spaces from Google 16-char code
    senderName: process.env.SENDER_NAME || "HackVelocity 2026 Team",
    senderEmail: process.env.SENDER_EMAIL || user,
    recipient: process.env.TEST_RECIPIENT || user,
  };
}

async function sendTestEmail() {
  const config = getSmtpConfig();

  // Parse template argument from command line (e.g. --template participant-selection)
  const args = process.argv.slice(2);
  let templateName = "participant-selection";
  const templateIdx = args.indexOf("--template");
  if (templateIdx !== -1 && args[templateIdx + 1]) {
    templateName = args[templateIdx + 1];
  }

  console.log(`\n📧 Preparing live test email for: ${templateName}`);
  console.log(`   Destination: ${config.recipient}`);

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
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  console.log(`🔄 Verifying connection to ${config.host}:${config.port}...`);
  try {
    await transporter.verify();
    console.log("✅ SMTP Authentication successful!");
  } catch (err: any) {
    console.error("\n❌ SMTP Connection / Authentication failed:");
    console.error(err.message || err);
    console.error("\n💡 Common Gmail SMTP fixes:");
    console.error("- Did you use your Google App Password instead of your normal password?");
    console.error("- Is 2-Step Verification enabled on your Google Account?");
    console.error("- Verify there are no typos in SMTP_USER in .env\n");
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
    from: `"${config.senderName}" <${config.senderEmail}>`,
    to: config.recipient,
    subject: `[TEST] ${subject}`,
    text: textContent,
    html: htmlContent,
  });

  console.log("\n========================================================");
  console.log("🎉 Test email delivered successfully!");
  console.log(`   Message ID : ${info.messageId}`);
  console.log(`   Sent to    : ${config.recipient}`);
  console.log(`   Template   : ${templateName}`);
  console.log("========================================================\n");
  console.log("👉 Check your inbox (or spam folder) to inspect the email in your email client!");
}

sendTestEmail().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
