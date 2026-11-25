import { describe, it, expect } from "vitest";
import React from "react";
import fs from "node:fs/promises";
import path from "node:path";
import { sampleEventConfig } from "@/data/sample-event";
import { HackathonWebsite } from "@/templates/website/hackathon-website";
import { renderWebsite, renderWebsiteToFile } from "@/renderers/render-website";

describe("Phase 5: Hackathon Website Generator (Page Root)", () => {
  it("renders the complete hackathon website into valid HTML", async () => {
    const element = React.createElement(HackathonWebsite, { config: sampleEventConfig });
    const result = await renderWebsite(element);

    expect(result.html).toBeDefined();
    expect(result.html).toContain("<!DOCTYPE html>");
    expect(result.html).toContain("<html");
    expect(result.html).toContain("<head>");
    expect(result.html).toContain("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">");
    expect(result.html).toContain("<title>HackVelocity 2026");
  });

  it("contains all critical architectural sections in compiled markup", async () => {
    const element = React.createElement(HackathonWebsite, { config: sampleEventConfig });
    const { html } = await renderWebsite(element);

    // 1. Navigation & Brand
    expect(html).toContain("HackVelocity 2026");
    expect(html).toContain("SPRING EDITION");

    // 2. Hero & Key Metrics
    expect(html).toContain("500+");
    expect(html).toContain("$50,000+");
    expect(html).toContain("36 Hours");

    // 3. Tracks
    expect(html).toContain("Autonomous Agents &amp; Tool-Use");
    expect(html).toContain("$7,500 Prize Pool");

    // 4. Prizes
    expect(html).toContain("Overall Grand Champion");
    expect(html).toContain("$10,000");

    // 5. Schedule
    expect(html).toContain("DAY 1 • FRIDAY, APR 17");
    expect(html).toContain("Opening Keynote &amp; Track Reveal");

    // 6. Judges & Mentors
    expect(html).toContain("Dr. Elena Rostova");
    expect(html).toContain("Marcus Vance");

    // 7. Sponsors
    expect(html).toContain("Hyper Elements");
    expect(html).toContain("TITLE SPONSOR");

    // 8. FAQ
    expect(html).toContain("Who is eligible to participate in HackVelocity 2026?");
    expect(html).toContain("100% free");
  });

  it("writes compiled HTML website to disk via renderWebsiteToFile", async () => {
    const testOutputPath = path.resolve(process.cwd(), "output/website/test-index.html");
    const element = React.createElement(HackathonWebsite, { config: sampleEventConfig });

    const result = await renderWebsiteToFile(element, testOutputPath);
    expect(result.html.length).toBeGreaterThan(1000);

    const exists = await fs
      .access(testOutputPath)
      .then(() => true)
      .catch(() => false);
    expect(exists).toBe(true);

    const content = await fs.readFile(testOutputPath, "utf-8");
    expect(content).toContain("<!DOCTYPE html>");

    // Cleanup test output
    await fs.unlink(testOutputPath);
  });
});
