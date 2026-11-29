import { renderImage, type ImageOptions, type ImageResult, type ImageFont } from "@hyper-elements/react/image";
import type { Diagnostic } from "@hyper-elements/react";
import type { ReactElement } from "react";
import fs from "node:fs/promises";
import path from "node:path";

export interface GraphicRenderOptions extends Omit<ImageOptions, "fonts"> {
  fonts?: ImageFont[];
}

export interface GraphicRenderResult {
  image: Uint8Array;
  width: number;
  height: number;
  format: "png" | "svg";
  diagnostics: Diagnostic[];
}

export interface SaveGraphicOptions extends GraphicRenderOptions {
  outputDir?: string;
  filename: string;
}

export interface SavedGraphicResult extends GraphicRenderResult {
  filePath: string;
  byteSize: number;
}

// In-memory cache for loaded default font buffers
let cachedFonts: ImageFont[] | null = null;

/**
 * loadDefaultFonts: Loads standard local font buffers for Canvas rendering.
 * Checks assets/fonts first, falling back to OS system fonts.
 */
export async function loadDefaultFonts(): Promise<ImageFont[]> {
  if (cachedFonts && cachedFonts.length > 0) {
    return cachedFonts;
  }

  const loaded: ImageFont[] = [];

  const candidates = [
    {
      family: "Inter",
      weight: 400,
      paths: [
        path.resolve(process.cwd(), "assets/fonts/Inter-Regular.ttf"),
        "C:\\Windows\\Fonts\\arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
      ],
    },
    {
      family: "Inter",
      weight: 700,
      paths: [
        path.resolve(process.cwd(), "assets/fonts/Inter-Bold.ttf"),
        "C:\\Windows\\Fonts\\arialbd.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
      ],
    },
  ];

  for (const candidate of candidates) {
    for (const fontPath of candidate.paths) {
      try {
        const buffer = await fs.readFile(fontPath);
        loaded.push({
          family: candidate.family,
          src: buffer,
          weight: candidate.weight,
          style: "normal",
        });
        break; // Successfully loaded this weight
      } catch {
        // Try next fallback path
      }
    }
  }

  cachedFonts = loaded;
  return loaded;
}

/**
 * renderGraphic: Core renderer for Hyper Elements Canvas templates.
 * Compiles a ReactElement with Canvas root into high-resolution PNG or SVG image bytes.
 */
export async function renderGraphic(
  element: ReactElement,
  options?: GraphicRenderOptions
): Promise<GraphicRenderResult> {
  const defaultFonts = await loadDefaultFonts();
  const format = options?.format || "png";

  const defaultImages: Record<string, Uint8Array> = {};
  const assetPaths = [
    { key: "/assets/download.jpg", rel: "public/assets/download.jpg" },
    { key: "https://hackflow.local/assets/download.jpg", rel: "public/assets/download.jpg" },
    { key: "/assets/selection.jpg", rel: "public/assets/selection.jpg" },
    { key: "https://hackflow.local/assets/selection.jpg", rel: "public/assets/selection.jpg" },
    { key: "/assets/background.jpg", rel: "public/assets/background.jpg" },
    { key: "https://hackflow.local/assets/background.jpg", rel: "public/assets/background.jpg" },
  ];
  for (const item of assetPaths) {
    try {
      const buf = await fs.readFile(path.resolve(process.cwd(), item.rel));
      defaultImages[item.key] = buf;
    } catch {
      // ignore
    }
  }

  const renderOpts: ImageOptions = {
    ...options,
    format,
    fonts: options?.fonts && options.fonts.length > 0 ? options.fonts : defaultFonts,
    images: {
      ...defaultImages,
      ...options?.images,
    },
  };

  const result: ImageResult = await renderImage(element, renderOpts);

  return {
    image: result.image,
    width: result.width,
    height: result.height,
    format,
    diagnostics: result.diagnostics || [],
  };
}

/**
 * renderAndSaveGraphic: High-level helper that compiles and saves a PNG/SVG graphic to disk.
 */
export async function renderAndSaveGraphic(
  element: ReactElement,
  options: SaveGraphicOptions
): Promise<SavedGraphicResult> {
  const { outputDir = "output/graphics", filename, format = "png", ...renderOptions } = options;

  const resolvedDir = path.resolve(process.cwd(), outputDir);
  await fs.mkdir(resolvedDir, { recursive: true });

  const result = await renderGraphic(element, { ...renderOptions, format });

  const ext = format === "svg" ? ".svg" : ".png";
  const finalFilename = filename.endsWith(ext) ? filename : `${filename}${ext}`;
  const filePath = path.join(resolvedDir, finalFilename);

  await fs.writeFile(filePath, Buffer.from(result.image));

  return {
    ...result,
    filePath,
    byteSize: result.image.length,
  };
}
