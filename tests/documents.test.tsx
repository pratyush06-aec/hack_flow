import { describe, it, expect } from "vitest";
import { sampleEventConfig } from "@/data/sample-event";
import { renderDocument, renderAndSaveDocument } from "@/renderers/render-document";
import {
  SponsorshipBrochure,
  RunOfShowDocument,
  ParticipantHandbook,
} from "@/templates/documents";
import fs from "node:fs/promises";
import path from "node:path";

describe("Document PDF Renderer & Templates (Phase 3)", () => {
  it("renders SponsorshipBrochure to valid PDF bytes without throwing", async () => {
    const result = await renderDocument(
      <SponsorshipBrochure config={sampleEventConfig} />
    );

    expect(result.pdf).toBeDefined();
    expect(result.pdf.length).toBeGreaterThan(1000);
    // PDF Magic bytes: %PDF- (0x25 0x50 0x44 0x46)
    const header = Buffer.from(result.pdf.slice(0, 5)).toString("ascii");
    expect(header).toBe("%PDF-");
  });

  it("renders RunOfShowDocument to valid PDF bytes with dynamic schedule items", async () => {
    const result = await renderDocument(
      <RunOfShowDocument config={sampleEventConfig} />
    );

    expect(result.pdf).toBeDefined();
    expect(result.pdf.length).toBeGreaterThan(1000);
    const header = Buffer.from(result.pdf.slice(0, 5)).toString("ascii");
    expect(header).toBe("%PDF-");
  });

  it("renders ParticipantHandbook to valid PDF bytes with quick-connect data", async () => {
    const result = await renderDocument(
      <ParticipantHandbook config={sampleEventConfig} />
    );

    expect(result.pdf).toBeDefined();
    expect(result.pdf.length).toBeGreaterThan(1000);
    const header = Buffer.from(result.pdf.slice(0, 5)).toString("ascii");
    expect(header).toBe("%PDF-");
  });

  it("renderAndSaveDocument saves a valid PDF file to output directory", async () => {
    const testDir = "output/test-docs";
    const filename = "test-sponsorship.pdf";

    const saved = await renderAndSaveDocument(
      <SponsorshipBrochure config={sampleEventConfig} />,
      {
        outputDir: testDir,
        filename,
      }
    );

    expect(saved.byteSize).toBeGreaterThan(1000);
    expect(saved.pdfPath).toContain(filename);

    const exists = await fs.stat(saved.pdfPath);
    expect(exists.isFile()).toBe(true);

    // Clean up test file
    await fs.rm(path.resolve(process.cwd(), testDir), { recursive: true, force: true });
  });
});
