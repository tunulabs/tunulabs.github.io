import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!fs.existsSync(CHROME)) {
  console.error('Google Chrome not found at:', CHROME);
  process.exit(1);
}

// List of [srcSvgRel, outPngRel, width, height, transparent]
const JOBS = [
  // Logos (transparent background, 2x crisp)
  ['logo/logo-light.svg', 'logo/logo-light.png', 1120, 256, true],
  ['logo/logo-dark.svg', 'logo/logo-dark.png', 1120, 256, true],
  ['logo/logo-mono-white.svg', 'logo/logo-mono-white.png', 1120, 256, true],
  ['logo/logo-mono-dark.svg', 'logo/logo-mono-dark.png', 1120, 256, true],
  ['logo/mark-indigo.svg', 'logo/mark-indigo.png', 512, 512, true],
  ['logo/mark-lavender.svg', 'logo/mark-lavender.png', 512, 512, true],
  ['logo/mark-white.svg', 'logo/mark-white.png', 512, 512, true],
  ['logo/mark-dark.svg', 'logo/mark-dark.png', 512, 512, true],
  ['logo/mark-tile.svg', 'logo/mark-tile-512.png', 512, 512, true],
  ['logo/mark-tile.svg', 'logo/mark-tile-1024.png', 1024, 1024, true],

  // Avatars
  ['avatar/avatar-indigo.svg', 'avatar/avatar-indigo-1024.png', 1024, 1024, false],
  ['avatar/avatar-dark.svg', 'avatar/avatar-dark-1024.png', 1024, 1024, false],
  ['avatar/avatar-light.svg', 'avatar/avatar-light-1024.png', 1024, 1024, false],

  // Backgrounds
  ['backgrounds/bg-dark-1920x1080.svg', 'backgrounds/bg-dark-1920x1080.png', 1920, 1080, false],
  ['backgrounds/bg-light-1920x1080.svg', 'backgrounds/bg-light-1920x1080.png', 1920, 1080, false],
  ['backgrounds/bg-indigo-gradient-1920x1080.svg', 'backgrounds/bg-indigo-gradient-1920x1080.png', 1920, 1080, false],

  // Buy Me a Coffee
  ['donate/buymeacoffee/bmc-cover-dark.svg', 'donate/buymeacoffee/bmc-cover-dark.png', 1600, 400, false],
  ['donate/buymeacoffee/bmc-cover-light.svg', 'donate/buymeacoffee/bmc-cover-light.png', 1600, 400, false],
  ['donate/buymeacoffee/bmc-support-card.svg', 'donate/buymeacoffee/bmc-support-card.png', 1200, 630, false],
  ['avatar/avatar-indigo.svg', 'donate/buymeacoffee/bmc-avatar-512.png', 512, 512, false],

  // Ko-fi
  ['donate/kofi/kofi-cover-dark.svg', 'donate/kofi/kofi-cover-dark.png', 1200, 300, false],
  ['donate/kofi/kofi-cover-light.svg', 'donate/kofi/kofi-cover-light.png', 1200, 300, false],
  ['donate/kofi/kofi-post-cover.svg', 'donate/kofi/kofi-post-cover.png', 1200, 675, false],
  ['avatar/avatar-indigo.svg', 'donate/kofi/kofi-avatar-512.png', 512, 512, false],

  // PayPal
  ['donate/paypal/paypal-header-light.svg', 'donate/paypal/paypal-header-light.png', 1500, 300, false],
  ['donate/paypal/paypal-header-dark.svg', 'donate/paypal/paypal-header-dark.png', 1500, 300, false],
  ['donate/paypal/paypal-logo-380x120.svg', 'donate/paypal/paypal-logo-380x120.png', 380, 120, true],
  ['avatar/avatar-indigo.svg', 'donate/paypal/paypal-avatar-512.png', 512, 512, false],

  // Social Covers & OG
  ['covers/og-image-dark.svg', 'covers/og-image-dark.png', 1200, 630, false],
  ['covers/og-image-light.svg', 'covers/og-image-light.png', 1200, 630, false],
  ['covers/github-social-preview.svg', 'covers/github-social-preview.png', 1280, 640, false],
  ['covers/social-cover-1500x500-dark.svg', 'covers/social-cover-1500x500-dark.png', 1500, 500, false],
  ['covers/social-cover-1500x500-light.svg', 'covers/social-cover-1500x500-light.png', 1500, 500, false],
];

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tunulabs-render-'));

try {
  for (const [srcRel, outRel, w, h, transparent] of JOBS) {
    const srcPath = path.join(ROOT, srcRel);
    const outPath = path.join(ROOT, outRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    const svgContent = fs.readFileSync(srcPath, 'utf8');
    const htmlPath = path.join(tmpDir, 'render.html');
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${w}px;
    height: ${h}px;
    overflow: hidden;
    background: transparent;
  }
  svg {
    display: block;
    width: ${w}px;
    height: ${h}px;
  }
</style>
</head>
<body>${svgContent}</body>
</html>`;
    fs.writeFileSync(htmlPath, html, 'utf8');

    const args = [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${w},${h}`,
      `--screenshot=${outPath}`,
    ];
    if (transparent) {
      args.push('--default-background-color=00000000');
    }
    args.push(`file://${htmlPath}`);

    execFileSync(CHROME, args, { stdio: 'ignore' });
    const sizeKB = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`✓ ${outRel} (${w}x${h}, ${sizeKB} KB)`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log('\nAll PNG assets rendered successfully.');
