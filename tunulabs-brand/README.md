# Tunu Labs — Brand Kit (`tunulabs-brand`)

Complete visual brand kit built directly from the official Tunu Labs logo (`/brand/logo-dark.svg`, `/brand/logo-light.svg`, `/brand/tn.svg`) and design system (`styles.css`).

Open **[`preview.html`](./preview.html)** in your browser to inspect every asset visually.

---

## Directory Structure

```text
tunulabs-brand/
├── README.md                     # Brand guidelines & upload specs
├── brand-tokens.json             # Design tokens (colors, typography, dimensions)
├── preview.html                  # Interactive visual gallery of all assets
├── logo/                         # Horizontal wordmarks, TN monograms, app icon tile (SVG + PNG)
├── avatar/                       # 1024×1024 circle-safe profile avatars (Indigo, Dark, Light)
├── backgrounds/                  # 1920×1080 studio wallpapers + seamless SVG pattern tiles
├── covers/                       # Open Graph (1200×630), GitHub preview (1280×640), Social 3:1 (1500×500)
├── donate/
│   ├── copy-templates.md         # Ready-to-paste EN/VI bios, thank-you notes, colors, embed code
│   ├── buymeacoffee/             # 1600×400 covers (dark/light), 512×512 avatar, 1200×630 support card
│   ├── kofi/                     # 1200×300 covers (dark/light), 512×512 avatar, 1200×675 post cover
│   ├── paypal/                   # 1500×300 donate headers (light/dark), 380×120 checkout logo, 512×512 avatar
│   └── badges/                   # SVG donate buttons (BMC, Ko-fi, PayPal, Tunu Labs) in Dark/Light/Indigo
└── scripts/
    ├── build-brand-assets.mjs    # Regenerate all SVG assets from official logo paths
    └── render-pngs.mjs           # Render crisp PNGs from all SVGs using headless Chrome
```

---

## Color Palette

### Light Theme
| Role | Hex | Usage |
| --- | --- | --- |
| **Primary Accent** | `#5145D9` | Brand mark, primary CTAs, platform theme color |
| **Soft Tint** | `#EEEDFF` | Ambient hero glow, pill backgrounds |
| **Background** | `#FCFCFE` | Page canvas |
| **Surface** | `#FFFFFF` | Cards, panels |
| **Foreground** | `#181922` | Wordmark, headings |
| **Muted** | `#596073` | Body copy, subtitles |
| **Border / Line** | `#E4E5EC` | Hairline borders |
| **Mint Accent** | `#087865` / `#E1F8F1` | Status pills, privacy highlights |

### Dark Theme
| Role | Hex | Usage |
| --- | --- | --- |
| **Primary Accent** | `#ACA5FF` | Brand mark on dark, highlights |
| **Soft Tint** | `#292746` | Ambient dark glow, pill backgrounds |
| **Background** | `#101116` | Dark canvas |
| **Surface** | `#191A22` | Dark cards, badges |
| **Foreground** | `#F6F6FA` | Headings, wordmark (`#FFFFFF`) |
| **Muted** | `#B4B7C8` | Subtitles, descriptions |
| **Border / Line** | `#30323F` | Hairline borders |
| **Mint Accent** | `#73E3C6` / `#163430` | Status pills, secondary ambient glow |

---

## Platform Quick Upload Guide

| Platform | File to Upload | Dimensions |
| --- | --- | --- |
| **Buy Me a Coffee** — Cover | `donate/buymeacoffee/bmc-cover-dark.png` (or `light`) | 1600 × 400 |
| **Buy Me a Coffee** — Avatar | `donate/buymeacoffee/bmc-avatar-512.png` | 512 × 512 |
| **Buy Me a Coffee** — Card | `donate/buymeacoffee/bmc-support-card.png` | 1200 × 630 |
| **Ko-fi** — Cover Banner | `donate/kofi/kofi-cover-dark.png` (or `light`) | 1200 × 300 |
| **Ko-fi** — Profile Picture | `donate/kofi/kofi-avatar-512.png` | 512 × 512 |
| **Ko-fi** — Post / Goal Cover | `donate/kofi/kofi-post-cover.png` | 1200 × 675 |
| **PayPal** — Donate Header | `donate/paypal/paypal-header-light.png` (or `dark`) | 1500 × 300 |
| **PayPal** — Checkout Logo | `donate/paypal/paypal-logo-380x120.png` | 380 × 120 |
| **PayPal.me** — Avatar | `donate/paypal/paypal-avatar-512.png` | 512 × 512 |
| **Website OG Image** | `covers/og-image-dark.png` (or `light`) | 1200 × 630 |
| **GitHub Social Preview** | `covers/github-social-preview.png` | 1280 × 640 |
| **X / LinkedIn Cover** | `covers/social-cover-1500x500-dark.png` (or `light`) | 1500 × 500 |

---

## Regenerating Assets

If you edit colors, taglines, or layouts in `scripts/build-brand-assets.mjs`:

```bash
node tunulabs-brand/scripts/build-brand-assets.mjs
node tunulabs-brand/scripts/render-pngs.mjs
```
