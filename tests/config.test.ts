import { describe, it, expect } from "vitest";
import { validateEventConfig, EventConfigSchema } from "@/config/schema";
import { sampleEventConfig } from "@/data/sample-event";
import { createEventTheme } from "@/themes/event-theme";
import { loadAppEnv } from "@/config/env";

describe("EventConfig & Domain Validation", () => {
  it("successfully validates the benchmark sampleEventConfig", () => {
    const validated = validateEventConfig(sampleEventConfig);
    expect(validated.meta.name).toBe("HackVelocity 2026");
    expect(validated.tracks.length).toBe(4);
    expect(validated.prizes.length).toBe(4);
    expect(validated.schedule.length).toBe(9);
    expect(validated.sponsors.length).toBe(4);
    expect(validated.stakeholders.judges.length).toBe(3);
  });

  it("fails validation when required fields are missing or malformed", () => {
    const invalidConfig = {
      ...sampleEventConfig,
      meta: {
        ...sampleEventConfig.meta,
        organizerEmail: "not-an-email", // Malformed email
      },
    };

    expect(() => validateEventConfig(invalidConfig)).toThrow();
  });

  it("fails validation when color tokens are not valid hex codes", () => {
    const invalidColors = {
      ...sampleEventConfig,
      branding: {
        ...sampleEventConfig.branding,
        colors: {
          ...sampleEventConfig.branding.colors,
          primary: "blue-color", // Not a valid hex code
        },
      },
    };

    expect(() => validateEventConfig(invalidColors)).toThrow();
  });

  it("generates a frozen Hyper Elements theme with valid design tokens", () => {
    const theme = createEventTheme(sampleEventConfig.branding);
    expect(theme).toBeDefined();
    expect(theme.colors.brand).toBe(sampleEventConfig.branding.colors.primary);
    expect(theme.colors.background).toBe(sampleEventConfig.branding.colors.background);
    expect(theme.tokens).toBeDefined();
    expect(theme.tokens.colors.brand).toEqual({ $token: "colors.brand" });
    expect(theme.radii.md).toBe("8px");
  });

  it("loads application environment defaults and detects configuration", () => {
    const env = loadAppEnv();
    expect(env.smtpHost).toBeDefined();
    expect(env.smtpPort).toBe(465);
    expect(typeof env.smtpSecure).toBe("boolean");
  });
});
