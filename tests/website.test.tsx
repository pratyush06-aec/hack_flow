import { describe, it, expect } from "vitest";
import React from "react";
import fs from "node:fs/promises";
import path from "node:path";
import { sampleEventConfig } from "@/data/sample-event";
import EventWebsite from "@/templates/website/event-website";
import { renderWebsite, renderWebsiteToFile } from "@/renderers/render-website";

describe("Phase 5: Hackathon Website Generator (Page Root)", () => {
  it("renders Swiss Minimalist Editorial Website (Lenbachhaus reference) into valid HTML", async () => {
    const element = React.createElement(EventWebsite, { config: sampleEventConfig });
    const result = await renderWebsite(element);

    expect(result.html).toBeDefined();
    expect(result.html).toContain("<!DOCTYPE html>");
    expect(result.html).toContain("<html");
    expect(result.html).toContain("<head>");
    expect(result.html).toContain("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">");
    expect(result.html).toContain("<title>HACKVELOCITY 2026");

    // Masthead & Header
    expect(result.html).toContain("HACKFLOW.");
    expect(result.html).toContain("REGISTER NOW →");
    expect(result.html).toContain("ABOUT");
    expect(result.html).toContain("NUMBERS");
    expect(result.html).toContain("TRACKS");
    expect(result.html).toContain("SCHEDULE");
    expect(result.html).toContain("SPEAKERS");
    expect(result.html).toContain("SPONSORS");
    expect(result.html).toContain("FAQ");

    // Hero Section
    expect(result.html).toContain("HACKVELOCITY");
    expect(result.html).toContain("2026");
    expect(result.html).toContain("SAN FRANCISCO SPRINTS");
    expect(result.html).toContain("VENUE: METROPOLIS INNOVATION CENTER");

    // Event in Numbers & Framed Editorial Box
    expect(result.html).toContain("THE SPRINT IN METRICS");
    expect(result.html).toContain("36");
    expect(result.html).toContain("500+");
    expect(result.html).toContain("04");
    expect(result.html).toContain("$50K");
    expect(result.html).toContain("40+");
    expect(result.html).toContain("100%");
    expect(result.html).toContain("ZERO CLAWBACKS. COMPLETE IP FREEDOM.");

    // Tracks & Run of the Show
    expect(result.html).toContain("TRACKS &amp; CHALLENGES");
    expect(result.html).toContain("RUN-OF-THE-SHOW");

    // Judges & Mentors
    expect(result.html).toContain("THE PEOPLE BEHIND THE IDEAS");
    expect(result.html).toContain("DR. ELENA ROSTOVA");

    // Supporters & FAQ
    expect(result.html).toContain("OUR SUPPORTERS");
    expect(result.html).toContain("FREQUENTLY ASKED QUESTIONS");

    // Footer
    expect(result.html).toContain("TWITTER / X");
    expect(result.html).toContain("EQUAL OPPORTUNITY &amp; ANTI-HARASSMENT CODE OF CONDUCT ENFORCED.");
  });

  it("writes compiled HTML website to disk via renderWebsiteToFile", async () => {
    const testOutputPath = path.resolve(process.cwd(), "output/website/test-index.html");
    const element = React.createElement(EventWebsite, { config: sampleEventConfig });

    const result = await renderWebsiteToFile(element, testOutputPath);
    expect(result.html.length).toBeGreaterThan(1000);

    const exists = await fs
      .access(testOutputPath)
      .then(() => true)
      .catch(() => false);
    expect(exists).toBe(true);

    const content = await fs.readFile(testOutputPath, "utf-8");
    expect(content).toContain("<!DOCTYPE html>");
    expect(content).toContain("HACKFLOW.");

    // Cleanup test output
    await fs.unlink(testOutputPath);
  });
});
