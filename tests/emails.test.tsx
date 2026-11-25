import { describe, it, expect } from "vitest";
import React from "react";
import { sampleEventConfig } from "@/data/sample-event";
import { renderEmail, renderAndSaveEmail } from "@/renderers/render-email";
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
} from "@/templates/emails";
import fs from "node:fs/promises";
import path from "node:path";

describe("Phase 2: Email Pipeline & Template Compilation", () => {
  it("renders ParticipantSelectionEmail with team credentials and valid HTML/text", async () => {
    const el = (
      <ParticipantSelectionEmail
        config={sampleEventConfig}
        participantName="Alex Rivers"
        teamName="NeuralFlow"
        teamId="HV-9482"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("NeuralFlow");
    expect(res.html).toContain("HV-9482");
    expect(res.html).toContain("SELECTION CONFIRMED");
    expect(res.text).toContain("NeuralFlow");
    expect(res.text).toContain("Confirm Team Attendance");
  });

  it("renders RegistrationConfirmationEmail with application reference", async () => {
    const el = (
      <RegistrationConfirmationEmail
        config={sampleEventConfig}
        participantName="Elena Vance"
        registrationId="APP-2026-1049"
        trackTitle="Autonomous Agents & Tool-Use"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("APP-2026-1049");
    expect(res.html).toContain("REGISTRATION RECEIVED");
    expect(res.html).toContain("Elena Vance");
    expect(res.text).toContain("APP-2026-1049");
  });

  it("renders ParticipantOnboardingEmail with Wi-Fi and Discord access credentials", async () => {
    const el = (
      <ParticipantOnboardingEmail
        config={sampleEventConfig}
        participantName="Marcus Chen"
        teamName="Synergy Labs"
        wifiSsid="Metropolis-Hacker-5G"
        wifiPassword="hack-velocity-2026"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("Metropolis-Hacker-5G");
    expect(res.html).toContain("hack-velocity-2026");
    expect(res.text).toContain("Join Official Discord Community");
  });

  it("renders WaitlistEmail with status and priority reference", async () => {
    const el = (
      <WaitlistEmail
        config={sampleEventConfig}
        participantName="Jordan Taylor"
        applicationId="WL-7721"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("WL-7721");
    expect(res.html).toContain("WAITLIST STATUS");
    expect(res.text).toContain("Jordan Taylor");
  });

  it("renders EventReminderEmail with countdown hours and packing checklist", async () => {
    const el = (
      <EventReminderEmail
        config={sampleEventConfig}
        participantName="Maya Lin"
        teamName="VectorPulse"
        hoursRemaining={24}
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("STARTS IN 24 HOURS");
    expect(res.text).toContain("What to Pack in Your Bag");
  });

  it("renders JudgeInvitationEmail with judging criteria and date", async () => {
    const el = (
      <JudgeInvitationEmail
        config={sampleEventConfig}
        judgeName="Dr. Sarah Connor"
        judgingDate="Sunday, April 19, 2026"
        timeCommitment="11:00 AM – 3:30 PM UTC"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("Dr. Sarah Connor");
    expect(res.html).toContain("Technical Depth");
    expect(res.text).toContain("Accept Judging Invitation");
  });

  it("renders MentorInvitationEmail with office hours schedule", async () => {
    const el = (
      <MentorInvitationEmail
        config={sampleEventConfig}
        mentorName="Devon Vance"
        expertiseTrack="Resilient Distributed Systems"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("Devon Vance");
    expect(res.html).toContain("MENTORSHIP OPPORTUNITY");
    expect(res.text).toContain("Confirm Mentorship Availability");
  });

  it("renders SponsorOutreachEmail with audience demographics and proposal link", async () => {
    const el = (
      <SponsorOutreachEmail
        config={sampleEventConfig}
        contactName="Jessica Wu"
        companyName="NextGen Cloud"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("NextGen Cloud");
    expect(res.html).toContain("STRATEGIC PARTNERSHIP");
    expect(res.text).toContain("Schedule 15-Min Partnership Call");
  });

  it("renders CommunityPartnerEmail with co-branding details", async () => {
    const el = (
      <CommunityPartnerEmail
        config={sampleEventConfig}
        partnerLeadName="Tyler Ross"
        communityName="Bay Area Open Source Guild"
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("Bay Area Open Source Guild");
    expect(res.html).toContain("COMMUNITY PARTNERSHIP");
    expect(res.text).toContain("Confirm Community Partnership");
  });

  it("renders ThankYouEmail for sponsors and participants", async () => {
    const el = (
      <ThankYouEmail
        config={sampleEventConfig}
        recipientName="All Participants"
        roleType="participant"
        projectsSubmitted={124}
      />
    );

    const res = await renderEmail(el);
    expect(res.valid).toBe(true);
    expect(res.html).toContain("WITH OUR GRATITUDE");
    expect(res.html).toContain("124");
    expect(res.text).toContain("Browse 2026 Winner Showcase");
  });

  it("renders and saves an email to disk via renderAndSaveEmail", async () => {
    const testDir = path.resolve(process.cwd(), "output/test-emails");
    const el = (
      <ParticipantSelectionEmail
        config={sampleEventConfig}
        participantName="Test Hacker"
        teamName="Unit Test Team"
        teamId="UT-001"
      />
    );

    const saved = await renderAndSaveEmail(el, {
      outputDir: testDir,
      filename: "test-selection",
    });

    expect(saved.htmlPath).toBe(path.join(testDir, "test-selection.html"));
    expect(saved.textPath).toBe(path.join(testDir, "test-selection.txt"));

    const htmlContent = await fs.readFile(saved.htmlPath, "utf8");
    const textContent = await fs.readFile(saved.textPath, "utf8");

    expect(htmlContent).toContain("Unit Test Team");
    expect(textContent).toContain("Unit Test Team");

    // Clean up test files
    await fs.rm(testDir, { recursive: true, force: true });
  });
});
