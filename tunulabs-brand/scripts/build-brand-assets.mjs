import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Official Tunu Labs vector paths (from /brand/logo-dark.svg & /brand/logo-light.svg)
const TN_MARK_D =
  'M4 4H16L15 7H4ZM7 9H10.5L15.8 15.1L17 4H20L18.3 20H15.3L9.5 13.3L8.7 20H5.6Z';

const WORDMARK_D =
  'M22.816-53.152L3.223-53.152L3.223-64.023L55.516-64.023L55.516-53.152L35.965-53.152L35.965 0L22.816 0L22.816-53.152ZM76.821 0.602L76.821 0.602Q71.837 0.602 68.099-1.568Q64.360-3.738 62.319-7.799Q60.278-11.859 60.278-17.488L60.278-17.488L60.278-48.039L73.169-48.039L73.169-19.723Q73.169-15.254 75.489-12.719Q77.810-10.184 81.849-10.184L81.849-10.184Q84.599-10.184 86.704-11.365Q88.810-12.547 89.991-14.803Q91.173-17.059 91.173-20.238L91.173-20.238L91.173-48.039L104.106-48.039L104.106 0L91.903 0L91.774-10.012Q89.927-5.371 86.704-2.664L86.704-2.664Q82.794 0.602 76.821 0.602ZM123.994-27.801L123.994-27.801L123.994 0L111.103 0L111.103-48.039L123.264-48.039L123.435-38.113Q125.283-42.668 128.463-45.375L128.463-45.375Q132.287-48.641 138.389-48.641L138.389-48.641Q143.373-48.641 147.090-46.471Q150.807-44.301 152.848-40.240Q154.889-36.180 154.889-30.551L154.889-30.551L154.889 0L141.998 0L141.998-28.316Q141.998-32.785 139.699-35.320Q137.400-37.855 133.318-37.855L133.318-37.855Q130.611-37.855 128.484-36.674Q126.357-35.492 125.176-33.258Q123.994-31.023 123.994-27.801ZM178.472 0.602L178.472 0.602Q173.487 0.602 169.749-1.568Q166.011-3.738 163.970-7.799Q161.929-11.859 161.929-17.488L161.929-17.488L161.929-48.039L174.819-48.039L174.819-19.723Q174.819-15.254 177.140-12.719Q179.460-10.184 183.499-10.184L183.499-10.184Q186.249-10.184 188.354-11.365Q190.460-12.547 191.641-14.803Q192.823-17.059 192.823-20.238L192.823-20.238L192.823-48.039L205.757-48.039L205.757 0L193.554 0L193.425-10.012Q191.577-5.371 188.354-2.664L188.354-2.664Q184.444 0.602 178.472 0.602ZM270.669 0L229.934 0L229.934-64.023L243.040-64.023L243.040-10.871L270.669-10.871L270.669 0ZM288.838 0.945L288.838 0.945Q284.283 0.945 280.652-0.666Q277.021-2.277 274.937-5.479Q272.853-8.680 272.853-13.449L272.853-13.449Q272.853-17.445 274.336-20.152Q275.818-22.859 278.375-24.492Q280.931-26.125 284.176-26.984Q287.420-27.844 290.986-28.188L290.986-28.188Q295.154-28.617 297.711-28.982Q300.267-29.348 301.449-30.143Q302.631-30.938 302.631-32.484L302.631-32.484L302.631-32.699Q302.631-34.762 301.771-36.180Q300.912-37.598 299.215-38.350Q297.517-39.102 295.111-39.102L295.111-39.102Q292.619-39.102 290.771-38.350Q288.924-37.598 287.763-36.352Q286.603-35.105 286.045-33.559L286.045-33.559L274.228-35.492Q275.474-39.703 278.353-42.625Q281.232-45.547 285.508-47.094Q289.783-48.641 295.154-48.641L295.154-48.641Q299.021-48.641 302.674-47.717Q306.326-46.793 309.226-44.859Q312.127-42.926 313.824-39.811Q315.521-36.695 315.521-32.355L315.521-32.355L315.521 0L303.318 0L303.318-6.660L302.888-6.660Q301.728-4.426 299.795-2.729Q297.861-1.031 295.133-0.043Q292.404 0.945 288.838 0.945ZM292.490-8.121L292.490-8.121Q295.541-8.121 297.840-9.324Q300.138-10.527 301.427-12.590Q302.717-14.652 302.717-17.188L302.717-17.188L302.717-22.387Q302.158-21.957 300.998-21.613Q299.838-21.270 298.420-21.012Q297.002-20.754 295.627-20.539Q294.252-20.324 293.177-20.195L293.177-20.195Q290.814-19.852 289.010-19.078Q287.205-18.305 286.217-17.037Q285.228-15.770 285.228-13.793L285.228-13.793Q285.228-11.945 286.174-10.678Q287.119-9.410 288.752-8.766Q290.385-8.121 292.490-8.121ZM349.460 0.816L349.460 0.816Q345.550 0.816 342.842-0.516Q340.135-1.848 338.438-3.803Q336.741-5.758 335.839-7.691L335.839-7.691L335.237-7.691L335.237 0L322.561 0L322.561-64.023L335.452-64.023L335.452-39.961L335.839-39.961Q336.741-41.852 338.395-43.871Q340.050-45.891 342.757-47.266Q345.464-48.641 349.546-48.641L349.546-48.641Q354.874-48.641 359.300-45.891Q363.725-43.141 366.368-37.641Q369.010-32.141 369.010-23.934L369.010-23.934Q369.010-15.941 366.432-10.420Q363.854-4.898 359.428-2.041Q355.003 0.816 349.460 0.816ZM345.507-9.539L345.507-9.539Q348.858-9.539 351.157-11.387Q353.456-13.234 354.637-16.500Q355.819-19.766 355.819-23.977L355.819-23.977Q355.819-28.188 354.637-31.410Q353.456-34.633 351.178-36.480Q348.901-38.328 345.507-38.328L345.507-38.328Q342.198-38.328 339.878-36.545Q337.557-34.762 336.354-31.561Q335.151-28.359 335.151-23.977L335.151-23.977Q335.151-19.637 336.376-16.393Q337.600-13.148 339.921-11.344Q342.241-9.539 345.507-9.539ZM393.152 0.945L393.152 0.945Q387.351 0.945 382.882-0.709Q378.414-2.363 375.578-5.521Q372.742-8.680 371.925-13.148L371.925-13.148L383.914-15.211Q384.859-11.859 387.222-10.184Q389.586-8.508 393.539-8.508L393.539-8.508Q397.234-8.508 399.361-9.904Q401.488-11.301 401.488-13.449L401.488-13.449Q401.488-15.340 399.963-16.543Q398.437-17.746 395.300-18.391L395.300-18.391L387.007-20.109Q380.047-21.527 376.609-24.943Q373.172-28.359 373.172-33.730L373.172-33.730Q373.172-38.371 375.707-41.701Q378.242-45.031 382.754-46.836Q387.265-48.641 393.367-48.641L393.367-48.641Q399.039-48.641 403.207-47.072Q407.375-45.504 409.953-42.625Q412.531-39.746 413.390-35.836L413.390-35.836L401.961-33.816Q401.230-36.266 399.146-37.834Q397.062-39.402 393.539-39.402L393.539-39.402Q390.359-39.402 388.211-38.070Q386.062-36.738 386.062-34.504L386.062-34.504Q386.062-32.699 387.459-31.453Q388.855-30.207 392.250-29.520L392.250-29.520L400.886-27.801Q407.847-26.383 411.242-23.182Q414.636-19.980 414.636-14.824L414.636-14.824Q414.636-10.098 411.886-6.553Q409.136-3.008 404.302-1.031Q399.468 0.945 393.152 0.945Z';

const FONT = "Inter, -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', system-ui, sans-serif";

const C = {
  light: {
    accent: '#5145D9',
    accent2: '#6C60F0',
    soft: '#EEEDFF',
    bg: '#FCFCFE',
    surface: '#FFFFFF',
    fg: '#181922',
    muted: '#596073',
    line: '#E4E5EC',
    green: '#087865',
    mint: '#E1F8F1',
  },
  dark: {
    accent: '#ACA5FF',
    accentDeep: '#5145D9',
    soft: '#292746',
    bg: '#101116',
    surface: '#191A22',
    fg: '#F6F6FA',
    muted: '#B4B7C8',
    line: '#30323F',
    green: '#73E3C6',
    mint: '#163430',
  },
};

function writeSvg(relPath, svg) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const safeSvg = svg.trim().replace(/&(?!amp;|lt;|gt;|quot;|apos;|#)/g, '&amp;');
  fs.writeFileSync(full, safeSvg + '\n', 'utf8');
  console.log('✓', relPath);
}

// Helper: full horizontal logo group (original viewBox 560x128)
function logoGroup({ x = 0, y = 0, scale = 1, markColor, textColor }) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path transform="translate(-8 -8) scale(6)" fill="${markColor}" d="${TN_MARK_D}"/>
    <path transform="translate(132.77734375 95.5390625)" fill="${textColor}" d="${WORDMARK_D}"/>
  </g>`;
}

// Helper: TN mark alone (original 24x24, inner glyph spans 4..20 = 16x16)
function markGroup({ x = 0, y = 0, scale = 1, color, opacity = 1 }) {
  return `<path transform="translate(${x} ${y}) scale(${scale})" fill="${color}" fill-opacity="${opacity}" d="${TN_MARK_D}"/>`;
}

// Helper: subtle dot grid pattern
function dotPattern(id, color, opacity = 0.22, size = 32, r = 1.2) {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="${color}" fill-opacity="${opacity}"/>
  </pattern>`;
}

// Helper: pill tag
function pill({ x, y, text, bg, border, dotColor, textColor, height = 34, fontSize = 14 }) {
  const charW = fontSize * 0.56;
  const width = Math.round(text.length * charW + 44);
  return {
    width,
    svg: `<g transform="translate(${x} ${y})">
      <rect width="${width}" height="${height}" rx="${height / 2}" fill="${bg}" stroke="${border}" stroke-width="1"/>
      <circle cx="17" cy="${height / 2}" r="3.5" fill="${dotColor}"/>
      <text x="29" y="${height / 2 + fontSize * 0.35}" font-family="${FONT}" font-size="${fontSize}" font-weight="600" fill="${textColor}">${text}</text>
    </g>`,
  };
}

// Helper: centered row of pills
function pillRow({ cx, y, items, gap = 12, height = 34, fontSize = 14 }) {
  const built = items.map((item) => pill({ ...item, x: 0, y: 0, height, fontSize }));
  const totalW = built.reduce((a, b) => a + b.width, 0) + gap * (built.length - 1);
  let curX = cx - totalW / 2;
  return built
    .map((b) => {
      const out = `<g transform="translate(${Math.round(curX)} ${y})">${b.svg}</g>`;
      curX += b.width + gap;
      return out;
    })
    .join('\n');
}

// ============================================================================
// 1. LOGOS (/logo)
// ============================================================================
function buildLogos() {
  const variants = [
    { name: 'logo-light.svg', mark: C.light.accent, text: C.light.fg },
    { name: 'logo-dark.svg', mark: C.dark.accent, text: '#FFFFFF' },
    { name: 'logo-mono-white.svg', mark: '#FFFFFF', text: '#FFFFFF' },
    { name: 'logo-mono-dark.svg', mark: C.light.fg, text: C.light.fg },
  ];
  for (const v of variants) {
    writeSvg(
      `logo/${v.name}`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 128" width="1120" height="256">
  <title>Tunu Labs</title>
  ${logoGroup({ markColor: v.mark, textColor: v.text })}
</svg>`
    );
  }

  // Standalone TN marks (512x512 with generous padding)
  const marks = [
    { name: 'mark-indigo.svg', color: C.light.accent },
    { name: 'mark-lavender.svg', color: C.dark.accent },
    { name: 'mark-white.svg', color: '#FFFFFF' },
    { name: 'mark-dark.svg', color: C.light.fg },
  ];
  for (const m of marks) {
    writeSvg(
      `logo/${m.name}`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <title>Tunu Labs Mark</title>
  ${markGroup({ x: 32, y: 32, scale: 18.6667, color: m.color })}
</svg>`
    );
  }

  // App icon / Rounded square tile (512x512)
  writeSvg(
    'logo/mark-tile.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <title>Tunu Labs Icon Tile</title>
  <defs>
    <linearGradient id="tileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6458F2"/>
      <stop offset="55%" stop-color="#5145D9"/>
      <stop offset="100%" stop-color="#3C31B8"/>
    </linearGradient>
    <radialGradient id="tileGlow" cx="25%" cy="20%" r="70%">
      <stop offset="0%" stop-color="#ACA5FF" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#5145D9" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#tileGrad)"/>
  <rect width="512" height="512" rx="112" fill="url(#tileGlow)"/>
  <rect x="6" y="6" width="500" height="500" rx="106" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2"/>
  ${markGroup({ x: 64, y: 64, scale: 16, color: '#FFFFFF' })}
</svg>`
  );
}

// ============================================================================
// 2. AVATARS (/avatar) - 1024x1024 circle-safe
// ============================================================================
function buildAvatars() {
  // Indigo gradient avatar (primary for BMC, Ko-fi, PayPal, GitHub)
  writeSvg(
    'avatar/avatar-indigo.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <title>Tunu Labs Avatar — Indigo</title>
  <defs>
    <linearGradient id="avIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6559F5"/>
      <stop offset="55%" stop-color="#5145D9"/>
      <stop offset="100%" stop-color="#372CA8"/>
    </linearGradient>
    <radialGradient id="avGlow" cx="30%" cy="22%" r="70%">
      <stop offset="0%" stop-color="#C8C3FF" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#5145D9" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('avDots', '#FFFFFF', 0.09, 44, 1.8)}
  </defs>
  <rect width="1024" height="1024" fill="url(#avIndigo)"/>
  <rect width="1024" height="1024" fill="url(#avGlow)"/>
  <rect width="1024" height="1024" fill="url(#avDots)"/>
  <circle cx="512" cy="512" r="420" fill="none" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="2"/>
  ${markGroup({ x: 176, y: 176, scale: 28, color: '#FFFFFF' })}
</svg>`
  );

  // Dark studio avatar
  writeSvg(
    'avatar/avatar-dark.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <title>Tunu Labs Avatar — Dark</title>
  <defs>
    <radialGradient id="avDarkGlow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#5145D9" stop-opacity="0.42"/>
      <stop offset="65%" stop-color="#292746" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#101116" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('avDarkDots', '#ACA5FF', 0.12, 44, 1.6)}
  </defs>
  <rect width="1024" height="1024" fill="#101116"/>
  <rect width="1024" height="1024" fill="url(#avDarkGlow)"/>
  <rect width="1024" height="1024" fill="url(#avDarkDots)"/>
  <circle cx="512" cy="512" r="380" fill="#191A22" fill-opacity="0.65" stroke="#30323F" stroke-width="3"/>
  ${markGroup({ x: 176, y: 176, scale: 28, color: '#ACA5FF' })}
</svg>`
  );

  // Light clean avatar
  writeSvg(
    'avatar/avatar-light.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <title>Tunu Labs Avatar — Light</title>
  <defs>
    <radialGradient id="avLightGlow" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#EEEDFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#FCFCFE" stop-opacity="1"/>
    </radialGradient>
    ${dotPattern('avLightDots', '#5145D9', 0.08, 44, 1.6)}
  </defs>
  <rect width="1024" height="1024" fill="url(#avLightGlow)"/>
  <rect width="1024" height="1024" fill="url(#avLightDots)"/>
  <circle cx="512" cy="512" r="380" fill="#FFFFFF" stroke="#E4E5EC" stroke-width="3"/>
  ${markGroup({ x: 176, y: 176, scale: 28, color: '#5145D9' })}
</svg>`
  );
}

// ============================================================================
// 3. BACKGROUNDS (/backgrounds) - 1920x1080 + Seamless Patterns
// ============================================================================
function buildBackgrounds() {
  // Dark HD Background
  writeSvg(
    'backgrounds/bg-dark-1920x1080.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <title>Tunu Labs Background — Dark 1920x1080</title>
  <defs>
    <radialGradient id="bgD1" cx="22%" cy="25%" r="55%">
      <stop offset="0%" stop-color="#5145D9" stop-opacity="0.34"/>
      <stop offset="60%" stop-color="#292746" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#101116" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgD2" cx="82%" cy="78%" r="48%">
      <stop offset="0%" stop-color="#73E3C6" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#101116" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('bgDDots', '#ACA5FF', 0.14, 48, 1.4)}
  </defs>
  <rect width="1920" height="1080" fill="#101116"/>
  <rect width="1920" height="1080" fill="url(#bgD1)"/>
  <rect width="1920" height="1080" fill="url(#bgD2)"/>
  <rect width="1920" height="1080" fill="url(#bgDDots)"/>
  <g opacity="0.06">
    ${markGroup({ x: 1180, y: 130, scale: 36, color: '#ACA5FF', opacity: 1 })}
  </g>
</svg>`
  );

  // Light HD Background
  writeSvg(
    'backgrounds/bg-light-1920x1080.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <title>Tunu Labs Background — Light 1920x1080</title>
  <defs>
    <radialGradient id="bgL1" cx="25%" cy="22%" r="58%">
      <stop offset="0%" stop-color="#EEEDFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#FCFCFE" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bgL2" cx="82%" cy="80%" r="48%">
      <stop offset="0%" stop-color="#E1F8F1" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FCFCFE" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('bgLDots', '#5145D9', 0.11, 48, 1.4)}
  </defs>
  <rect width="1920" height="1080" fill="#FCFCFE"/>
  <rect width="1920" height="1080" fill="url(#bgL1)"/>
  <rect width="1920" height="1080" fill="url(#bgL2)"/>
  <rect width="1920" height="1080" fill="url(#bgLDots)"/>
  <g opacity="0.055">
    ${markGroup({ x: 1180, y: 130, scale: 36, color: '#5145D9', opacity: 1 })}
  </g>
</svg>`
  );

  // Indigo Gradient Hero Background
  writeSvg(
    'backgrounds/bg-indigo-gradient-1920x1080.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <title>Tunu Labs Background — Indigo Gradient 1920x1080</title>
  <defs>
    <linearGradient id="bgIG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6053EE"/>
      <stop offset="50%" stop-color="#5145D9"/>
      <stop offset="100%" stop-color="#271F7A"/>
    </linearGradient>
    <radialGradient id="bgIGGlow" cx="75%" cy="20%" r="55%">
      <stop offset="0%" stop-color="#73E3C6" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#5145D9" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('bgIGDots', '#FFFFFF', 0.1, 48, 1.4)}
  </defs>
  <rect width="1920" height="1080" fill="url(#bgIG)"/>
  <rect width="1920" height="1080" fill="url(#bgIGGlow)"/>
  <rect width="1920" height="1080" fill="url(#bgIGDots)"/>
  <g opacity="0.08">
    ${markGroup({ x: 1180, y: 130, scale: 36, color: '#FFFFFF', opacity: 1 })}
  </g>
</svg>`
  );

  // Seamless repeatable pattern tiles
  writeSvg(
    'backgrounds/pattern-tile-light.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
  <rect width="160" height="160" fill="#FCFCFE"/>
  <circle cx="20" cy="20" r="1.5" fill="#5145D9" fill-opacity="0.16"/>
  <circle cx="100" cy="20" r="1.5" fill="#5145D9" fill-opacity="0.16"/>
  <circle cx="20" cy="100" r="1.5" fill="#5145D9" fill-opacity="0.16"/>
  <circle cx="100" cy="100" r="1.5" fill="#5145D9" fill-opacity="0.16"/>
  ${markGroup({ x: 52, y: 52, scale: 2.3, color: '#5145D9', opacity: 0.055 })}
</svg>`
  );

  writeSvg(
    'backgrounds/pattern-tile-dark.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
  <rect width="160" height="160" fill="#101116"/>
  <circle cx="20" cy="20" r="1.5" fill="#ACA5FF" fill-opacity="0.2"/>
  <circle cx="100" cy="20" r="1.5" fill="#ACA5FF" fill-opacity="0.2"/>
  <circle cx="20" cy="100" r="1.5" fill="#ACA5FF" fill-opacity="0.2"/>
  <circle cx="100" cy="100" r="1.5" fill="#ACA5FF" fill-opacity="0.2"/>
  ${markGroup({ x: 52, y: 52, scale: 2.3, color: '#ACA5FF', opacity: 0.07 })}
</svg>`
  );
}

// ============================================================================
// 4. DONATE COVERS & CARDS (/donate/buymeacoffee, /donate/kofi, /donate/paypal)
// ============================================================================

function makeCoverBanner({
  width,
  height,
  theme,
  title,
  eyebrow,
  subtitle,
  pills,
  logoScale = 0.72,
  logoYOffset = 0,
}) {
  const isDark = theme === 'dark';
  const pal = isDark ? C.dark : C.light;
  const cx = width / 2;
  const logoW = 560 * logoScale;
  const logoH = 128 * logoScale;
  const logoX = cx - logoW / 2;
  const logoY = Math.round(height * 0.24) + logoYOffset;

  const eyebrowY = Math.round(height * 0.13);
  const subY = Math.round(logoY + logoH + height * 0.11);
  const pillY = Math.round(subY + height * 0.08);

  const glow1 = isDark
    ? `<stop offset="0%" stop-color="#5145D9" stop-opacity="0.42"/><stop offset="65%" stop-color="#292746" stop-opacity="0.14"/><stop offset="100%" stop-color="#101116" stop-opacity="0"/>`
    : `<stop offset="0%" stop-color="#EEEDFF" stop-opacity="1"/><stop offset="100%" stop-color="#FCFCFE" stop-opacity="0"/>`;
  const glow2 = isDark
    ? `<stop offset="0%" stop-color="#73E3C6" stop-opacity="0.18"/><stop offset="100%" stop-color="#101116" stop-opacity="0"/>`
    : `<stop offset="0%" stop-color="#E1F8F1" stop-opacity="0.95"/><stop offset="100%" stop-color="#FCFCFE" stop-opacity="0"/>`;

  const wmScale = height / 22;
  const subSize = Math.round(Math.max(16, Math.min(24, height * 0.056)));
  const eyeSize = Math.round(Math.max(12, Math.min(14, height * 0.036)));
  const pillH = Math.round(Math.max(28, Math.min(34, height * 0.085)));
  const pillFont = Math.round(Math.max(12, Math.min(14, height * 0.035)));

  const pillItems = (pills || []).map((label, idx) => ({
    text: label,
    bg: idx === 1 ? pal.mint : pal.soft,
    border: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(81,69,217,0.12)',
    dotColor: idx === 1 ? pal.green : pal.accent,
    textColor: idx === 1 ? pal.green : pal.accent,
  }));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <title>${title}</title>
  <defs>
    <radialGradient id="g1" cx="50%" cy="35%" r="58%">${glow1}</radialGradient>
    <radialGradient id="g2" cx="88%" cy="82%" r="42%">${glow2}</radialGradient>
    <radialGradient id="g3" cx="12%" cy="80%" r="38%">${glow2}</radialGradient>
    ${dotPattern('dots', isDark ? '#ACA5FF' : '#5145D9', isDark ? 0.14 : 0.1, 36, 1.25)}
  </defs>
  <rect width="${width}" height="${height}" fill="${pal.bg}"/>
  <rect width="${width}" height="${height}" fill="url(#g1)"/>
  <rect width="${width}" height="${height}" fill="url(#g2)"/>
  <rect width="${width}" height="${height}" fill="url(#g3)"/>
  <rect width="${width}" height="${height}" fill="url(#dots)"/>

  <!-- Decorative subtle TN geometric marks on edges -->
  <g opacity="${isDark ? 0.07 : 0.055}">
    ${markGroup({ x: -width * 0.02, y: height * 0.08, scale: wmScale, color: pal.accent })}
    ${markGroup({ x: width - wmScale * 22, y: height * 0.1, scale: wmScale, color: pal.accent })}
  </g>

  <!-- Top subtle accent bar -->
  <rect x="0" y="0" width="${width}" height="4" fill="${isDark ? '#5145D9' : '#5145D9'}"/>

  <!-- Eyebrow -->
  ${
    eyebrow
      ? `<text x="${cx}" y="${eyebrowY}" text-anchor="middle" font-family="${FONT}" font-size="${eyeSize}" font-weight="600" letter-spacing="0.08em" fill="${pal.accent}">${eyebrow.toUpperCase()}</text>`
      : ''
  }

  <!-- Official Logo -->
  ${logoGroup({ x: logoX, y: logoY, scale: logoScale, markColor: pal.accent, textColor: isDark ? '#FFFFFF' : C.light.fg })}

  <!-- Tagline -->
  <text x="${cx}" y="${subY}" text-anchor="middle" font-family="${FONT}" font-size="${subSize}" font-weight="500" letter-spacing="-0.015em" fill="${pal.muted}">${subtitle}</text>

  <!-- Feature Pills -->
  ${pillItems.length ? pillRow({ cx, y: pillY, items: pillItems, gap: 12, height: pillH, fontSize: pillFont }) : ''}
</svg>`;
}

function makeSupportCard({ width, height, theme, platformLabel, headline, body, ctaText }) {
  const isDark = theme === 'dark';
  const pal = isDark ? C.dark : C.light;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <title>Tunu Labs — ${platformLabel}</title>
  <defs>
    <radialGradient id="scG1" cx="78%" cy="24%" r="60%">
      <stop offset="0%" stop-color="${isDark ? '#5145D9' : '#EEEDFF'}" stop-opacity="${isDark ? 0.45 : 1}"/>
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="scG2" cx="20%" cy="88%" r="48%">
      <stop offset="0%" stop-color="${isDark ? '#73E3C6' : '#E1F8F1'}" stop-opacity="${isDark ? 0.16 : 0.95}"/>
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('scDots', isDark ? '#ACA5FF' : '#5145D9', isDark ? 0.14 : 0.1, 38, 1.3)}
  </defs>
  <rect width="${width}" height="${height}" fill="${pal.bg}"/>
  <rect width="${width}" height="${height}" fill="url(#scG1)"/>
  <rect width="${width}" height="${height}" fill="url(#scG2)"/>
  <rect width="${width}" height="${height}" fill="url(#scDots)"/>

  <!-- Right side decorative TN monogram card -->
  <g transform="translate(${width - 390} ${Math.round((height - 340) / 2)})">
    <rect width="310" height="340" rx="36" fill="${pal.surface}" stroke="${pal.line}" stroke-width="1.5"/>
    <rect x="28" y="28" width="254" height="190" rx="22" fill="${isDark ? '#5145D9' : '#5145D9'}"/>
    ${markGroup({ x: 91, y: 59, scale: 5.3, color: '#FFFFFF' })}
    <text x="155" y="258" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" fill="${pal.fg}">Tunu Labs</text>
    <text x="155" y="286" text-anchor="middle" font-family="${FONT}" font-size="13.5" font-weight="500" fill="${pal.muted}">tunulabs.github.io</text>
    <rect x="75" y="302" width="160" height="24" rx="12" fill="${pal.mint}"/>
    <text x="155" y="318" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="600" fill="${pal.green}">100% Independent</text>
  </g>

  <!-- Left content -->
  <g transform="translate(80 76)">
    ${logoGroup({ x: 0, y: 0, scale: 0.44, markColor: pal.accent, textColor: isDark ? '#FFFFFF' : C.light.fg })}

    <!-- Eyebrow pill -->
    <g transform="translate(0 94)">
      <rect width="268" height="36" rx="18" fill="${pal.soft}" stroke="${isDark ? '#3B3766' : '#DCD9FF'}" stroke-width="1"/>
      <circle cx="18" cy="18" r="4" fill="${pal.accent}"/>
      <text x="32" y="23" font-family="${FONT}" font-size="14" font-weight="600" fill="${pal.accent}">${platformLabel}</text>
    </g>

    <!-- Headline -->
    <text x="0" y="196" font-family="${FONT}" font-size="46" font-weight="800" letter-spacing="-0.04em" fill="${pal.fg}">${headline[0]}</text>
    <text x="0" y="252" font-family="${FONT}" font-size="46" font-weight="800" letter-spacing="-0.04em" fill="${pal.accent}">${headline[1]}</text>

    <!-- Description -->
    <text x="0" y="308" font-family="${FONT}" font-size="20" font-weight="400" fill="${pal.muted}">${body[0]}</text>
    <text x="0" y="338" font-family="${FONT}" font-size="20" font-weight="400" fill="${pal.muted}">${body[1]}</text>

    <!-- CTA Pill -->
    <g transform="translate(0 384)">
      <rect width="256" height="54" rx="14" fill="#5145D9"/>
      <text x="128" y="33" text-anchor="middle" font-family="${FONT}" font-size="17" font-weight="600" fill="#FFFFFF">${ctaText}</text>
    </g>
  </g>
</svg>`;
}

function buildDonateAssets() {
  // 1) Buy Me a Coffee (1600x400 covers + 1200x630 support card)
  writeSvg(
    'donate/buymeacoffee/bmc-cover-dark.svg',
    makeCoverBanner({
      width: 1600,
      height: 400,
      theme: 'dark',
      title: 'Tunu Labs — Buy Me a Coffee Cover (Dark)',
      eyebrow: 'Independent Android & Web Studio',
      subtitle: 'Simple, thoughtful apps for everyday life — fuel our calm, offline-first tools.',
      pills: ['Offline-First', 'Privacy by Default', 'No Bloat'],
      logoScale: 0.72,
      logoYOffset: -6,
    })
  );

  writeSvg(
    'donate/buymeacoffee/bmc-cover-light.svg',
    makeCoverBanner({
      width: 1600,
      height: 400,
      theme: 'light',
      title: 'Tunu Labs — Buy Me a Coffee Cover (Light)',
      eyebrow: 'Independent Android & Web Studio',
      subtitle: 'Simple, thoughtful apps for everyday life — fuel our calm, offline-first tools.',
      pills: ['Offline-First', 'Privacy by Default', 'No Bloat'],
      logoScale: 0.72,
      logoYOffset: -6,
    })
  );

  writeSvg(
    'donate/buymeacoffee/bmc-support-card.svg',
    makeSupportCard({
      width: 1200,
      height: 630,
      theme: 'dark',
      platformLabel: 'Support on Buy Me a Coffee',
      headline: ['Fuel calm, lightweight', 'everyday apps.'],
      body: [
        'Every coffee helps Tunu Labs keep building offline-first,',
        'privacy-friendly Android & Web utilities with zero clutter.',
      ],
      ctaText: 'Buy Tunu Labs a Coffee',
    })
  );

  // 2) Ko-fi (1200x300 covers + 1200x675 post/goal cover)
  writeSvg(
    'donate/kofi/kofi-cover-dark.svg',
    makeCoverBanner({
      width: 1200,
      height: 300,
      theme: 'dark',
      title: 'Tunu Labs — Ko-fi Cover (Dark)',
      eyebrow: 'Independent Android & Web Studio',
      subtitle: 'Simple, thoughtful apps for everyday life.',
      pills: ['Offline-First', 'Privacy by Default', 'Calm Interface'],
      logoScale: 0.56,
      logoYOffset: -6,
    })
  );

  writeSvg(
    'donate/kofi/kofi-cover-light.svg',
    makeCoverBanner({
      width: 1200,
      height: 300,
      theme: 'light',
      title: 'Tunu Labs — Ko-fi Cover (Light)',
      eyebrow: 'Independent Android & Web Studio',
      subtitle: 'Simple, thoughtful apps for everyday life.',
      pills: ['Offline-First', 'Privacy by Default', 'Calm Interface'],
      logoScale: 0.56,
      logoYOffset: -6,
    })
  );

  writeSvg(
    'donate/kofi/kofi-post-cover.svg',
    makeSupportCard({
      width: 1200,
      height: 675,
      theme: 'light',
      platformLabel: 'Support Tunu Labs on Ko-fi',
      headline: ['Built with care,', 'free from clutter.'],
      body: [
        'Support independent development of Tunu Calendar,',
        'Offline Music Player, and future privacy-first tools.',
      ],
      ctaText: 'Support on Ko-fi',
    })
  );

  // 3) PayPal (1500x300 header banners + 380x120 checkout logo)
  writeSvg(
    'donate/paypal/paypal-header-light.svg',
    makeCoverBanner({
      width: 1500,
      height: 300,
      theme: 'light',
      title: 'Tunu Labs — PayPal Donate Header (Light)',
      eyebrow: 'Support Independent Software',
      subtitle: 'Simple, thoughtful, offline-first Android & Web apps — thank you for your support.',
      pills: ['Tunu Calendar', 'Privacy by Default', 'Offline-First'],
      logoScale: 0.54,
      logoYOffset: -6,
    })
  );

  writeSvg(
    'donate/paypal/paypal-header-dark.svg',
    makeCoverBanner({
      width: 1500,
      height: 300,
      theme: 'dark',
      title: 'Tunu Labs — PayPal Donate Header (Dark)',
      eyebrow: 'Support Independent Software',
      subtitle: 'Simple, thoughtful, offline-first Android & Web apps — thank you for your support.',
      pills: ['Tunu Calendar', 'Privacy by Default', 'Offline-First'],
      logoScale: 0.54,
      logoYOffset: -6,
    })
  );

  // PayPal Checkout / Donate Brand Logo (380x120 = 2x of PayPal's 190x60 standard)
  writeSvg(
    'donate/paypal/paypal-logo-380x120.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 120" width="380" height="120">
  <title>Tunu Labs — PayPal Checkout Logo</title>
  <rect width="380" height="120" rx="16" fill="#FFFFFF"/>
  ${logoGroup({ x: 36, y: 24, scale: 0.55, markColor: '#5145D9', textColor: '#181922' })}
</svg>`
  );
}

// ============================================================================
// 5. DONATE BADGES (/donate/badges) - For website & GitHub README
// ============================================================================
function makeBadge({ width = 236, height = 48, bg, border, iconSvg, label, textColor, accentColor }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="12" fill="${bg}" stroke="${border}" stroke-width="1.5"/>
  <g transform="translate(16 12)">${iconSvg(accentColor)}</g>
  <text x="50" y="30" font-family="${FONT}" font-size="15" font-weight="600" letter-spacing="-0.01em" fill="${textColor}">${label}</text>
</svg>`;
}

const ICONS = {
  coffee: (c) =>
    `<path d="M4 6h12v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V6Z" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M16 8h2a2.5 2.5 0 0 1 0 5h-2" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/><path d="M8 2.5c0 1 .8 1.5.8 2.2M12 2.5c0 1 .8 1.5.8 2.2" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
  kofi: (c) =>
    `<path d="M3 6h13v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V6Z" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M16 8h2a2.5 2.5 0 0 1 0 5h-2" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/><path d="M9.5 14.3l-2.3-2.2a1.7 1.7 0 0 1 2.3-2.4 1.7 1.7 0 0 1 2.3 2.4l-2.3 2.2Z" fill="${c}"/>`,
  paypal: (c) =>
    `<path d="M7.5 19.5L9.2 9h5.3c2.4 0 4 1.2 3.6 3.5-.4 2.5-2.3 3.8-4.9 3.8h-2l-.6 3.2H7.5Z" fill="none" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/><path d="M5 16.5L7.1 4.5h5.8c2.6 0 4.3 1.2 3.9 3.7-.4 2.6-2.4 4-5.1 4H9.4" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`,
  tn: (c) => `<path fill="${c}" d="${TN_MARK_D}"/>`,
};

function buildBadges() {
  const styles = {
    dark: { bg: '#191A22', border: '#30323F', text: '#F6F6FA', accent: '#ACA5FF' },
    light: { bg: '#FFFFFF', border: '#E4E5EC', text: '#181922', accent: '#5145D9' },
    indigo: { bg: '#5145D9', border: '#5145D9', text: '#FFFFFF', accent: '#FFFFFF' },
  };

  for (const [k, s] of Object.entries(styles)) {
    writeSvg(
      `donate/badges/badge-bmc-${k}.svg`,
      makeBadge({
        width: 222,
        bg: s.bg,
        border: s.border,
        iconSvg: ICONS.coffee,
        label: 'Buy me a coffee',
        textColor: s.text,
        accentColor: s.accent,
      })
    );
    writeSvg(
      `donate/badges/badge-kofi-${k}.svg`,
      makeBadge({
        width: 214,
        bg: s.bg,
        border: s.border,
        iconSvg: ICONS.kofi,
        label: 'Support on Ko-fi',
        textColor: s.text,
        accentColor: s.accent,
      })
    );
    writeSvg(
      `donate/badges/badge-paypal-${k}.svg`,
      makeBadge({
        width: 222,
        bg: s.bg,
        border: s.border,
        iconSvg: ICONS.paypal,
        label: 'Donate via PayPal',
        textColor: s.text,
        accentColor: s.accent,
      })
    );
  }

  writeSvg(
    'donate/badges/badge-support-tunulabs.svg',
    makeBadge({
      width: 230,
      bg: '#5145D9',
      border: '#5145D9',
      iconSvg: ICONS.tn,
      label: 'Support Tunu Labs',
      textColor: '#FFFFFF',
      accentColor: '#FFFFFF',
    })
  );
}

// ============================================================================
// 6. SOCIAL COVERS & OG IMAGES (/covers)
// ============================================================================
function buildCovers() {
  // OG Images (1200x630)
  for (const theme of ['dark', 'light']) {
    const isDark = theme === 'dark';
    const pal = isDark ? C.dark : C.light;
    writeSvg(
      `covers/og-image-${theme}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <title>Tunu Labs — Open Graph (${theme})</title>
  <defs>
    <radialGradient id="ogG1" cx="50%" cy="22%" r="65%">
      <stop offset="0%" stop-color="${isDark ? '#5145D9' : '#EEEDFF'}" stop-opacity="${isDark ? 0.38 : 1}"/>
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ogG2" cx="85%" cy="85%" r="45%">
      <stop offset="0%" stop-color="${isDark ? '#73E3C6' : '#E1F8F1'}" stop-opacity="${isDark ? 0.16 : 0.9}"/>
      <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('ogDots', isDark ? '#ACA5FF' : '#5145D9', isDark ? 0.14 : 0.1, 40, 1.3)}
  </defs>
  <rect width="1200" height="630" fill="${pal.bg}"/>
  <rect width="1200" height="630" fill="url(#ogG1)"/>
  <rect width="1200" height="630" fill="url(#ogG2)"/>
  <rect width="1200" height="630" fill="url(#ogDots)"/>
  <rect x="0" y="0" width="1200" height="5" fill="#5145D9"/>

  <g opacity="${isDark ? 0.06 : 0.05}">
    ${markGroup({ x: 820, y: 120, scale: 22, color: pal.accent })}
  </g>

  <g transform="translate(88 86)">
    ${logoGroup({ x: 0, y: 0, scale: 0.56, markColor: pal.accent, textColor: isDark ? '#FFFFFF' : C.light.fg })}

    <g transform="translate(0 112)">
      <rect width="290" height="36" rx="18" fill="${pal.soft}"/>
      <circle cx="18" cy="18" r="4" fill="${pal.accent}"/>
      <text x="32" y="23" font-family="${FONT}" font-size="14" font-weight="600" fill="${pal.accent}">Independent Android &amp; Web Studio</text>
    </g>

    <text x="0" y="224" font-family="${FONT}" font-size="56" font-weight="800" letter-spacing="-0.045em" fill="${pal.fg}">Simple, thoughtful apps</text>
    <text x="0" y="290" font-family="${FONT}" font-size="56" font-weight="800" letter-spacing="-0.045em" fill="${pal.fg}">for <tspan fill="${pal.accent}">everyday life.</tspan></text>

    <text x="0" y="352" font-family="${FONT}" font-size="22" font-weight="400" fill="${pal.muted}">Lightweight, offline-first utility apps — no bloat, no clutter.</text>

    <g transform="translate(0 404)">
      ${pill({ x: 0, y: 0, text: 'Offline-First & Fast', bg: pal.surface, border: pal.line, dotColor: pal.accent, textColor: pal.fg, height: 38, fontSize: 14 }).svg}
      ${pill({ x: 214, y: 0, text: 'Privacy by Default', bg: pal.mint, border: isDark ? '#214A44' : '#C3EFE2', dotColor: pal.green, textColor: pal.green, height: 38, fontSize: 14 }).svg}
      ${pill({ x: 414, y: 0, text: 'Calm Interface', bg: pal.surface, border: pal.line, dotColor: pal.accent, textColor: pal.fg, height: 38, fontSize: 14 }).svg}
    </g>
  </g>
</svg>`
    );
  }

  // GitHub Social Preview (1280x640)
  writeSvg(
    'covers/github-social-preview.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 640" width="1280" height="640">
  <title>Tunu Labs — GitHub Social Preview</title>
  <defs>
    <radialGradient id="ghG1" cx="50%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#5145D9" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#101116" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ghG2" cx="85%" cy="85%" r="45%">
      <stop offset="0%" stop-color="#73E3C6" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#101116" stop-opacity="0"/>
    </radialGradient>
    ${dotPattern('ghDots', '#ACA5FF', 0.14, 40, 1.3)}
  </defs>
  <rect width="1280" height="640" fill="#101116"/>
  <rect width="1280" height="640" fill="url(#ghG1)"/>
  <rect width="1280" height="640" fill="url(#ghG2)"/>
  <rect width="1280" height="640" fill="url(#ghDots)"/>

  <!-- Centered safe-zone layout for GitHub 2:1 social preview -->
  ${logoGroup({ x: 388, y: 156, scale: 0.9, markColor: '#ACA5FF', textColor: '#FFFFFF' })}
  <text x="640" y="330" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="600" letter-spacing="-0.025em" fill="#F6F6FA">Simple, thoughtful apps for everyday life.</text>
  <text x="640" y="374" text-anchor="middle" font-family="${FONT}" font-size="20" font-weight="400" fill="#B4B7C8">Independent Android &amp; Web Studio · github.com/tunulabs</text>
  ${pillRow({
    cx: 640,
    y: 422,
    items: [
      { text: 'Offline-First', bg: '#292746', border: '#3D3A66', dotColor: '#ACA5FF', textColor: '#ACA5FF' },
      { text: 'Privacy by Default', bg: '#163430', border: '#24524B', dotColor: '#73E3C6', textColor: '#73E3C6' },
      { text: 'Calm Interface', bg: '#191A22', border: '#30323F', dotColor: '#ACA5FF', textColor: '#F6F6FA' },
    ],
    gap: 14,
    height: 38,
    fontSize: 15,
  })}
</svg>`
  );

  // Social Cover 1500x500 (X/Twitter, LinkedIn, general 3:1)
  for (const theme of ['dark', 'light']) {
    writeSvg(
      `covers/social-cover-1500x500-${theme}.svg`,
      makeCoverBanner({
        width: 1500,
        height: 500,
        theme,
        title: `Tunu Labs — Social Cover 1500x500 (${theme})`,
        eyebrow: 'Independent Android & Web Studio',
        subtitle: 'Simple, thoughtful apps for everyday life — lightweight, offline-first, zero clutter.',
        pills: ['Offline-First & Fast', 'Privacy by Default', 'Calm Interface'],
        logoScale: 0.85,
        logoYOffset: -6,
      })
    );
  }
}

buildLogos();
buildAvatars();
buildBackgrounds();
buildDonateAssets();
buildBadges();
buildCovers();
console.log('\nAll SVG brand assets generated successfully.');
