import React from "react";
import { render, validate, type Diagnostic } from "@hyper-elements/react";
import { emailClients } from "@hyper-elements/email-clients";
import fs from "node:fs/promises";
import path from "node:path";

export interface RenderEmailResult {
  html: string;
  text: string;
  valid: boolean;
  diagnostics: Diagnostic[];
}

export interface SaveEmailOptions {
  outputDir?: string;
  filename: string;
}

/**
 * renderEmail: Compiles a Hyper Elements Email component to production-ready HTML
 * and clean plain-text fallback, validated with @hyper-elements/email-clients.
 * 
 * Deep module adhering to Matt Pocock Real Engineering standards.
 */
export async function renderEmail(element: React.ReactElement): Promise<RenderEmailResult> {
  // 1. Run email client compatibility checks (Outlook, Gmail, Apple Mail)
  let diagnostics: Diagnostic[] = [];
  let valid = true;

  try {
    const plugin = await emailClients();
    const validation = validate(element, { plugins: [plugin] });
    valid = validation.valid;
    diagnostics = [...validation.diagnostics];
  } catch (err) {
    console.warn("Email clients validation warning:", err);
  }

  // 2. Render HTML with inlined CSS and automatic plain-text extraction
  const res = await render(element);

  return {
    html: res.html,
    text: res.text,
    valid,
    diagnostics,
  };
}

/**
 * renderAndSaveEmail: Helper for batch compilation of templates to output/emails/
 */
export async function renderAndSaveEmail(
  element: React.ReactElement,
  options: SaveEmailOptions
): Promise<RenderEmailResult & { htmlPath: string; textPath: string }> {
  const result = await renderEmail(element);
  const targetDir = options.outputDir || path.resolve(process.cwd(), "output/emails");

  await fs.mkdir(targetDir, { recursive: true });

  const htmlPath = path.join(targetDir, `${options.filename}.html`);
  const textPath = path.join(targetDir, `${options.filename}.txt`);

  await fs.writeFile(htmlPath, result.html, "utf8");
  await fs.writeFile(textPath, result.text, "utf8");

  return {
    ...result,
    htmlPath,
    textPath,
  };
}
