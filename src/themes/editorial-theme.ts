import { defineTheme } from "@hyper-elements/react";

/**
 * Editorial Theme: Swiss-style modernist typography and monochromatic structure.
 * Inspired by Lenbachhaus & high-end cultural institution publications.
 * Strict, content-focused, architectural, zero AI-slop gradients.
 */
export const editorialTheme = defineTheme({
  colors: {
    background: "#FFFFFF",
    foreground: "#111111",
    primary: "#111111",
    primaryForeground: "#FFFFFF",
    muted: "#666666",
    border: "#DADADA",
    secondaryBorder: "#E5E5E0",
    surface: "#F4F4F0",
    accent: "#C53B2C",
    accentMuted: "rgba(197, 59, 44, 0.08)",
  },

  fonts: {
    heading: "'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
    body: "Inter, Arial, -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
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
    sm: "0px",
    md: "2px",
    lg: "4px",
    full: "9999px",
  },

  fontSizes: {
    micro: "9px",
    xs: "11px",
    sm: "13px",
    base: "15px",
    lg: "18px",
    xl: "24px",
    xxl: "32px",
    xxxl: "44px",
    display: "72px",
  },

  lineHeights: {
    solid: 1.0,
    tight: 1.15,
    normal: 1.5,
    relaxed: 1.7,
  },

  elements: {
    Heading: {
      by: {
        level: {
          1: {
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.0,
          },
          2: {
            fontSize: 36,
            fontWeight: 600,
            lineHeight: 1.1,
          },
          3: {
            fontSize: 22,
            fontWeight: 600,
            lineHeight: 1.25,
          },
          4: {
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.3,
          },
        },
      },
    },

    Button: {
      borderRadius: 0,
    },
  },

  styles: {
    editorialLabel: {
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 1.5,
      textTransform: "uppercase",
    },
    editorialSection: {
      padding: 24,
      gap: 20,
    },
  },
});
