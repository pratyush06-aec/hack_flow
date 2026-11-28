import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const originalBuffer = fs.readFileSync('assets/download.jpg');
const imgBase64 = originalBuffer.toString('base64');

// Render the 736x920 newspaper image with "WRAPPED ON" / "APRIL 18TH" replacing "COMING SOON"
const fullSvg = `<svg width="736" height="920" viewBox="0 0 736 920" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Paper gradient for newsprint area under masthead -->
    <linearGradient id="patchGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7D0C8" />
      <stop offset="30%" stop-color="#DAD3CB" />
      <stop offset="70%" stop-color="#DDD6CE" />
      <stop offset="100%" stop-color="#DFD8D0" />
    </linearGradient>
    <filter id="softBlur">
      <feGaussianBlur stdDeviation="3.5" />
    </filter>
    <mask id="patchMask">
      <rect x="242" y="334" width="284" height="138" rx="8" ry="8" fill="white" filter="url(#softBlur)" />
    </mask>
  </defs>
  <image href="data:image/png;base64,${imgBase64}" width="736" height="920" />
  
  <!-- Cover "COMING SOON" with feathered patch -->
  <rect x="238" y="330" width="292" height="146" fill="url(#patchGrad)" mask="url(#patchMask)" />
  
  <!-- Add "WRAPPED ON" / "APRIL 18TH" in matching editorial serif typography -->
  <text x="384" y="392" text-anchor="middle" font-family="'Times New Roman', Times, 'Playfair Display', Georgia, serif" font-size="38" font-weight="700" letter-spacing="1.5" fill="#181512">WRAPPED ON</text>
  <text x="384" y="445" text-anchor="middle" font-family="'Times New Roman', Times, 'Playfair Display', Georgia, serif" font-size="36" font-weight="700" letter-spacing="1.5" fill="#181512">APRIL 18TH</text>
</svg>`;

const resvg = new Resvg(fullSvg);
const pngData = resvg.render().asPng();

fs.writeFileSync('assets/download-wrapped.jpg', pngData);
fs.writeFileSync('public/assets/download-wrapped.jpg', pngData);
console.log('Successfully created assets/download-wrapped.jpg and public/assets/download-wrapped.jpg!');
