import type { ReactNode } from "react";
import { Column, Text, Heading } from "@hyper-elements/react";

export interface EditorialBoxProps {
  label?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  borderWidth?: number;
  borderColor?: string;
  backgroundColor?: string;
}

/**
 * EditorialBox: Framed architectural callout card.
 * Direct translation of the "BLAUEN REITER" framed feature in Lenbachhaus design:
 * High contrast, 1px/2px solid black border, square corners, bold typography.
 */
export function EditorialBox({
  label,
  title,
  description,
  children,
  borderWidth = 2,
  borderColor = "#111111",
  backgroundColor = "#FFFFFF",
}: EditorialBoxProps) {
  return (
    <Column
      style={{
        border: `${borderWidth}px solid ${borderColor}`,
        borderRadius: 0,
        backgroundColor,
        padding: 24,
        gap: 12,
      }}
    >
      {label && (
        <Text
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#666666",
            lineHeight: 1.3,
          }}
        >
          {label}
        </Text>
      )}

      <Heading
        level={2}
        style={{
          fontSize: 26,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: -1,
          color: "#111111",
        }}
      >
        {title.toUpperCase()}
      </Heading>

      {description && (
        <Text
          style={{
            fontSize: 12.5,
            color: "#444444",
            lineHeight: 1.5,
          }}
        >
          {description}
        </Text>
      )}

      {children}
    </Column>
  );
}
