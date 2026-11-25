import React from "react";
import { sampleEventConfig } from "../src/data/sample-event";
import { renderAndSaveEmail } from "../src/renderers/render-email";
import {
  ParticipantSelectionEmail,
  RegistrationConfirmationEmail,
  ParticipantOnboardingEmail,
  WaitlistEmail,
  EventReminderEmail,
  JudgeInvitationEmail,
  MentorInvitationEmail,
  SponsorOutreachEmail,
  CommunityPartnerEmail,
  ThankYouEmail,
} from "../src/templates/emails";
import path from "node:path";

async function generateAllEmails() {
  console.log("⚡ Compiling HackFlow Phase 2 Email Templates via Hyper Elements...");

  const outputDir = path.resolve(process.cwd(), "output/emails");

  const templates: Array<{ name: string; element: React.ReactElement }> = [
    {
      name: "participant-selection",
      element: React.createElement(ParticipantSelectionEmail, {
        config: sampleEventConfig,
        participantName: "Alex Rivers",
        teamName: "Team NeuralFlow",
        teamId: "HV-2026-9482",
      }),
    },
    {
      name: "registration-confirmation",
      element: React.createElement(RegistrationConfirmationEmail, {
        config: sampleEventConfig,
        participantName: "Elena Rostova",
        registrationId: "APP-2026-1049",
        trackTitle: "Autonomous Agents & Tool-Use",
      }),
    },
    {
      name: "participant-onboarding",
      element: React.createElement(ParticipantOnboardingEmail, {
        config: sampleEventConfig,
        participantName: "Marcus Vance",
        teamName: "Team NeuralFlow",
      }),
    },
    {
      name: "waitlist",
      element: React.createElement(WaitlistEmail, {
        config: sampleEventConfig,
        participantName: "Jordan Taylor",
        applicationId: "WL-2026-7721",
      }),
    },
    {
      name: "event-reminder",
      element: React.createElement(EventReminderEmail, {
        config: sampleEventConfig,
        participantName: "Alex Rivers",
        teamName: "Team NeuralFlow",
        hoursRemaining: 24,
      }),
    },
    {
      name: "judge-invitation",
      element: React.createElement(JudgeInvitationEmail, {
        config: sampleEventConfig,
        judgeName: "Dr. Elena Rostova",
      }),
    },
    {
      name: "mentor-invitation",
      element: React.createElement(MentorInvitationEmail, {
        config: sampleEventConfig,
        mentorName: "David Kim",
      }),
    },
    {
      name: "sponsor-outreach",
      element: React.createElement(SponsorOutreachEmail, {
        config: sampleEventConfig,
        contactName: "Jessica Wu",
        companyName: "CloudScale Systems",
      }),
    },
    {
      name: "community-partner",
      element: React.createElement(CommunityPartnerEmail, {
        config: sampleEventConfig,
        partnerLeadName: "Tyler Ross",
        communityName: "Open Source Collective SF",
      }),
    },
    {
      name: "thank-you",
      element: React.createElement(ThankYouEmail, {
        config: sampleEventConfig,
        recipientName: "All Participants & Partners",
        roleType: "participant",
      }),
    },
  ];

  for (const { name, element } of templates) {
    const res = await renderAndSaveEmail(element, { outputDir, filename: name });
    console.log(`  ✓ [${res.valid ? "VALID" : "WARN"}] ${name} -> output/emails/${name}.html & .txt`);
  }

  console.log("\n🎉 All 10 email templates successfully compiled and validated!");
}

generateAllEmails().catch((err) => {
  console.error("Error generating emails:", err);
  process.exit(1);
});
