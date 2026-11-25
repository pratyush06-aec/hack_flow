import type { ReactElement } from "react";
import { render, validate, formatDiagnostics, type RenderOptions } from "@hyper-elements/react";
import fs from "node:fs/promises";
import path from "node:path";

export type WebsiteRenderOptions = RenderOptions;

export interface WebsiteRenderResult {
  /** Full HTML document string with <!DOCTYPE html> */
  html: string;
  /** Extracted <head> HTML markup */
  head: string;
  /** Extracted <body> inner HTML markup */
  body: string;
  /** CSS styles attached to the body */
  bodyStyle?: string;
  /** Plaintext representation */
  text?: string;
  /** Validation diagnostics */
  diagnostics: unknown[];
}

/**
 * Renders a Hyper Elements ReactElement with a Page root into a standalone responsive HTML website.
 * Deep module: Validates semantic tree, enforces zero-error constraints, and compiles HTML.
 */
export async function renderWebsite(
  element: ReactElement,
  options: WebsiteRenderOptions = {}
): Promise<WebsiteRenderResult> {
  // Validate AST before compilation
  const validation = validate(element);
  if (!validation.valid) {
    const errorMessages = validation.diagnostics
      .filter((d: { severity: string }) => d.severity === "error")
      .map((d: { message: string; path?: string }) => `[${d.path || "root"}]: ${d.message}`)
      .join("\n");

    if (errorMessages.length > 0) {
      throw new Error(
        `Website validation failed:\n${errorMessages}\n${formatDiagnostics(validation.diagnostics)}`
      );
    }
  }

  const result = await render(element, options);

  return {
    html: result.html,
    head: result.head,
    body: result.body,
    bodyStyle: result.bodyStyle,
    text: result.text,
    diagnostics: result.diagnostics,
  };
}

/**
 * Compiles a Hyper Elements Page into an HTML file on disk.
 */
export async function renderWebsiteToFile(
  element: ReactElement,
  outputPath: string,
  options: WebsiteRenderOptions = {}
): Promise<WebsiteRenderResult> {
  const result = await renderWebsite(element, options);
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, result.html, "utf-8");
  return result;
}
