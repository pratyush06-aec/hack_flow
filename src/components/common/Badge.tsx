import React from "react";
import { Column, Text } from "@hyper-elements/react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning" | "info" | "neutral";
  size?: "sm" | "md";
}

const variantStyles: Record<
  NonNullable<BadgeProps["variant"]>,
  { bg: string; text: string; border: string }
> = {
  primary: {
    bg: "rgba(37, 99, 235, 0.2)",
    text: "#60A5FA",
    border: "1px solid rgba(59, 130, 246, 0.4)",
  },
  secondary: {
    bg: "rgba(13, 148, 136, 0.2)",
    text: "#2DD4BF",
    border: "1px solid rgba(20, 184, 166, 0.4)",
  },
  success: {
    bg: "rgba(16, 185, 129, 0.2)",
    text: "#34D399",
    border: "1px solid rgba(16, 185, 129, 0.4)",
  },
  warning: {
    bg: "rgba(245, 158, 11, 0.2)",
    text: "#FBBF24",
    border: "1px solid rgba(245, 158, 11, 0.4)",
  },
  info: {
    bg: "rgba(14, 165, 233, 0.2)",
    text: "#38BDF8",
    border: "1px solid rgba(14, 165, 233, 0.4)",
  },
  neutral: {
    bg: "rgba(148, 163, 184, 0.15)",
    text: "#CBD5E1",
    border: "1px solid rgba(148, 163, 184, 0.3)",
  },
};

/**
 * Badge: Accessible status and category indicator.
 * Implemented as a Hyper Elements Column pill with concentric border radius.
 */
export function Badge({ children, variant = "neutral", size = "sm" }: BadgeProps) {
  const { bg, text, border } = variantStyles[variant];
  const isSmall = size === "sm";

  return (
    <Column
      style={{
        backgroundColor: bg,
        border,
        borderRadius: 9999,
        padding: isSmall ? "2px 8px" : "4px 12px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          color: text,
          fontSize: isSmall ? 11 : 13,
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        {children}
      </Text>
    </Column>
  );
}
