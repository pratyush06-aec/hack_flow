import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const originalBuffer = fs.readFileSync('assets/download.jpg');
const imgBase64 = originalBuffer.toString('base64');

// Render the 736x920 newspaper image with "WRAPPED ON" / "APRIL 18TH" replacing "COMING SOON"
// Fully covers the entire COMING SOON region (ink bounds: y=314..480, x=264..464)
// with a seamless horizontal paper gradient matching the authentic lighting of the newsprint.
const fullSvg = `<svg width="736" height="920" viewBox="0 0 736 920" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Paper gradient matching the subtle horizontal lighting across the newspaper page -->
    <linearGradient id="newspaperPaper" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D2C9C2" />
      <stop offset="35%" stop-color="#CFC6BF" />
      <stop offset="70%" stop-color="#CBC2BB" />
      <stop offset="100%" stop-color="#C7BCB5" />
    </linearGradient>

    <!-- Feathered mask to seamlessly blend the edges into the natural paper texture -->
    <filter id="softBlur">
      <feGaussianBlur stdDeviation="2.5" />
    </filter>
    <mask id="patchMask">
      <!-- Full coverage from y=298 to y=490 and x=240 to x=530 -->
      <rect x="240" y="298" width="290" height="194" rx="4" ry="4" fill="white" filter="url(#softBlur)" />
    </mask>
  </defs>
  <image href="data:image/png;base64,${imgBase64}" width="736" height="920" />
  
  <!-- Seamless paper patch covering COMING SOON entirely -->
  <rect x="236" y="294" width="298" height="202" fill="url(#newspaperPaper)" mask="url(#patchMask)" />
  
  <!-- Headline replacement in authentic editorial serif typography -->
  <text x="384" y="385" text-anchor="middle" font-family="'Times New Roman', Times, 'Playfair Display', Georgia, serif" font-size="37" font-weight="700" letter-spacing="1.5" fill="#181512">WRAPPED ON</text>
  <text x="384" y="440" text-anchor="middle" font-family="'Times New Roman', Times, 'Playfair Display', Georgia, serif" font-size="35" font-weight="700" letter-spacing="1.5" fill="#181512">APRIL 18TH</text>
</svg>`;

const resvg = new Resvg(fullSvg);
const pngData = resvg.render().asPng();

fs.writeFileSync('assets/download-wrapped.jpg', pngData);
fs.writeFileSync('public/assets/download-wrapped.jpg', pngData);
console.log('Successfully updated assets/download-wrapped.jpg and public/assets/download-wrapped.jpg!');
