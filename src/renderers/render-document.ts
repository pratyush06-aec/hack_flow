import { renderPdf, type PdfOptions, type PdfResult } from "@hyper-elements/react/pdf";
import type { Diagnostic } from "@hyper-elements/react";
import type { ReactElement } from "react";
import fs from "node:fs/promises";
import path from "node:path";

export interface DocumentRenderOptions extends PdfOptions {}

export interface DocumentRenderResult {
  pdf: Uint8Array;
  diagnostics: Diagnostic[];
}

export interface SaveDocumentOptions extends DocumentRenderOptions {
  outputDir?: string;
  filename: string;
}

export interface SavedDocumentResult extends DocumentRenderResult {
  pdfPath: string;
  byteSize: number;
}

/**
 * renderDocument: Core renderer for Hyper Elements Document templates.
 * Renders a ReactElement with Document root into high-resolution printable PDF bytes.
 */
export async function renderDocument(
  element: ReactElement,
  options?: DocumentRenderOptions
): Promise<DocumentRenderResult> {
  const defaultImages: Record<string, Uint8Array> = {};
  const watermarkPath = path.resolve(process.cwd(), "public/assets/background-watermark.png");
  try {
    const buf = await fs.readFile(watermarkPath);
    defaultImages["/assets/background-watermark.png"] = buf;
  } catch {
    // fallback if file not yet written
  }

  const mergedOptions: DocumentRenderOptions = {
    ...options,
    images: {
      ...defaultImages,
      ...options?.images,
    },
  };

  const result: PdfResult = await renderPdf(element, mergedOptions);
  return {
    pdf: result.pdf,
    diagnostics: result.diagnostics || [],
  };
}

/**
 * renderAndSaveDocument: High-level helper that compiles and saves a PDF document to disk.
 */
export async function renderAndSaveDocument(
  element: ReactElement,
  options: SaveDocumentOptions
): Promise<SavedDocumentResult> {
  const { outputDir = "output/documents", filename, ...renderOptions } = options;

  const resolvedDir = path.resolve(process.cwd(), outputDir);
  await fs.mkdir(resolvedDir, { recursive: true });

  const result = await renderDocument(element, renderOptions);

  const pdfFilename = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
  const pdfPath = path.join(resolvedDir, pdfFilename);

  await fs.writeFile(pdfPath, Buffer.from(result.pdf));

  return {
    ...result,
    pdfPath,
    byteSize: result.pdf.length,
  };
}
