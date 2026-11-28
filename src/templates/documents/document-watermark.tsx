import React from "react";
import { Layer, Image, Column } from "@hyper-elements/react";

export const documentWatermarkSrc = "/assets/background-watermark.png";

export interface DocumentWatermarkPageProps {
  children: React.ReactNode;
  style?: any;
}

/**
 * DocumentWatermarkPage: Wraps page content with a subtle, translucent newspaper collage watermark
 * derived from The HackFlow Press editorial background.
 */
export function DocumentWatermarkPage({
  children,
  style,
}: DocumentWatermarkPageProps) {
  return (
    <Layer style={{ width: "100%", height: 950 }}>
      <Image
        src={{
          src: documentWatermarkSrc,
          width: 675,
          height: 1200,
        }}
        alt="The HackFlow Press newspaper watermark"
        style={{
          width: "100%",
          height: 950,
        }}
      />
      <Column style={{ width: "100%", ...style }}>
        {children}
      </Column>
    </Layer>
  );
}
