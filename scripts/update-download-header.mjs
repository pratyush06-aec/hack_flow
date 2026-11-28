import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const originalBuffer = fs.readFileSync('assets/download.jpg');
const imgBase64 = originalBuffer.toString('base64');

// Render the full 736x920 image with HACKVELOCITY on the newspaper masthead
const fullSvg = `<svg width="736" height="920" viewBox="0 0 736 920" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Sample the exact paper color gradient from top to bottom -->
    <linearGradient id="paperGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#C5BEB5" />
      <stop offset="25%" stop-color="#CCC5BC" />
      <stop offset="60%" stop-color="#D2CCC3" />
      <stop offset="100%" stop-color="#D6CFC6" />
    </linearGradient>
    <filter id="softBlur">
      <feGaussianBlur stdDeviation="3" />
    </filter>
    <mask id="featherMask">
      <rect x="210" y="184" width="346" height="78" rx="8" ry="8" fill="white" filter="url(#softBlur)" />
    </mask>
  </defs>
  <image href="data:image/jpeg;base64,${imgBase64}" width="736" height="920" />
  
  <!-- Cover "THE BUSINESS" with soft-feathered newsprint patch -->
  <rect x="206" y="180" width="354" height="86" fill="url(#paperGrad)" mask="url(#featherMask)" />
  
  <!-- Add HACKVELOCITY in classic editorial typography matching THE BUSINESS -->
  <text x="384" y="243" text-anchor="middle" font-family="'Times New Roman', Times, 'Playfair Display', Georgia, serif" font-size="33" font-weight="700" letter-spacing="2" fill="#181512">HACKVELOCITY</text>
</svg>`;

const resvg = new Resvg(fullSvg);
const pngData = resvg.render().asPng();

// Backup original
if (!fs.existsSync('assets/download.original.jpg')) {
  fs.writeFileSync('assets/download.original.jpg', originalBuffer);
}

fs.writeFileSync('assets/download.jpg', pngData);
fs.writeFileSync('public/assets/download.jpg', pngData);
console.log('Successfully updated assets/download.jpg and public/assets/download.jpg with HACKVELOCITY headline!');
