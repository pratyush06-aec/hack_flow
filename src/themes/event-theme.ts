import { defineTheme } from "@hyper-elements/react";
import type { EventBranding } from "@/config/types";

/**
 * Creates a calibrated Hyper Elements theme from EventBranding tokens.
 * Enforces Emil Kowalski motion standards & ibelick UI tokens.
 * Note: Token keys must start with a letter and contain only letters and digits.
 */
export function createEventTheme(branding: EventBranding) {
  const { colors, fonts } = branding;

  return defineTheme({
    colors: {
      brand: colors.primary,
      secondary: colors.secondary,
      background: colors.background,
      surface: colors.surface,
      text: colors.text,
      muted: colors.muted,
      border: colors.border,
      success: "#10B981",
      warning: "#F59E0B",
      info: "#3B82F6",
      danger: "#EF4444",
    },
    spacing: {
      none: "0px",
      xs: "4px",
      sm: "8px",
      md: "16px",
      lg: "24px",
      xl: "32px",
      xxl: "48px",
      xxxl: "64px",
    },
    radii: {
      none: "0px",
      sm: "4px",
      md: "8px",
      lg: "12px",
      xl: "16px",
      full: "9999px",
    },
    fonts: {
      heading: fonts.heading,
      body: fonts.body,
      mono: fonts.mono || "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    },
    fontSizes: {
      xs: "12px",
      sm: "14px",
      base: "16px",
      lg: "18px",
      xl: "20px",
      xxl: "24px",
      xxxl: "30px",
      xxxxl: "36px",
      xxxxxl: "48px",
    },
    lineHeights: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  });
}
