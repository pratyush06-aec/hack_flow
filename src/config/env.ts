import path from "node:path";

export interface AppEnv {
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser?: string;
  smtpPass?: string;
  senderName: string;
  senderEmail?: string;
  testRecipient?: string;
}

/**
 * loadAppEnv: Centralized environment loader supporting both .env and .env.local.
 * Adheres to standard Node.js 20+ process.loadEnvFile() without 3rd-party bloat.
 */
export function loadAppEnv(): AppEnv {
  const envFiles = [".env", ".env.local"];

  for (const filename of envFiles) {
    try {
      process.loadEnvFile(path.resolve(process.cwd(), filename));
    } catch {
      // File not present, continue
    }
  }

  const rawUser = process.env.SMTP_USER?.trim();
  const rawPass = process.env.SMTP_PASS?.trim();

  // Guard against unconfigured placeholder strings
  const isPlaceholder = (val?: string) =>
    !val ||
    val === "smtp_user" ||
    val === "smtp_pass" ||
    val === "your-email@gmail.com" ||
    val.includes("xxxx");

  const smtpUser = isPlaceholder(rawUser) ? undefined : rawUser;
  const smtpPass = isPlaceholder(rawPass) ? undefined : rawPass?.replace(/\s+/g, "");

  const rawRecipient = process.env.TEST_RECIPIENT?.trim();
  const rawSender = process.env.SENDER_EMAIL?.trim();

  const testRecipient = isPlaceholder(rawRecipient) ? smtpUser : rawRecipient;
  const senderEmail = isPlaceholder(rawSender) ? smtpUser : rawSender;

  return {
    smtpHost: process.env.SMTP_HOST || "smtp.gmail.com",
    smtpPort: parseInt(process.env.SMTP_PORT || "465", 10),
    smtpSecure: process.env.SMTP_SECURE !== "false",
    smtpUser,
    smtpPass,
    senderName: process.env.SENDER_NAME || "HackVelocity 2026 Team",
    senderEmail,
    testRecipient,
  };
}
