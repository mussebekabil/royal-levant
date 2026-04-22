# Royal Levant — Project Instructions

## Overview

Static landing page for Royal Levant, a Levantine food products company. Built as a pnpm monorepo to allow future backend services to be added under `packages/` or additional `apps/`.

## Repository Structure

```
royal-levant/
├── apps/
│   └── web/                  # Next.js 16 static landing page
│       ├── app/              # App Router (layout, page, globals.css)
│       ├── components/       # Header, Hero, Gallery, GalleryCard, Footer, Ornament
│       └── public/images/    # Product images (copied from /assets/images)
├── packages/                 # Shared packages — empty, reserved for future use
├── assets/
│   ├── newsamplebrochure.jpg # Design reference brochure
│   └── images/               # Source product photos
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

## Tech Stack

- **Framework:** Next.js 16 (App Router), output: static export
- **Node version:** 22
- **Package manager:** pnpm 9+ (monorepo via pnpm workspaces)
- **Styling:** Tailwind CSS v4 with custom design tokens in `@theme`
- **Fonts:** Google Fonts via `next/font/google` — Pinyon Script (titles), Inter (body)
- **Images:** `next/image` with `unoptimized: true` for static export

## Design System

| Token | Value |
|---|---|
| Background | `#034039` (dark green) |
| Primary text | `#b4832b` (gold) |
| Title gradient | `linear-gradient(180deg, #e7aa51, #ffe499, #8d5a1b, #e7aa51, #ac7031)` |
| Title font | Pinyon Script, 32.5px base |
| Layout | Flexbox column, centered content, footer at bottom |

Design tokens are defined as Tailwind v4 `@theme` variables in `apps/web/app/globals.css`. The gradient title effect uses `background-clip: text` via the `.text-gradient-title` utility class.

## Page Sections

1. **Header** — Brand name in Pinyon Script with gold gradient, arabesque SVG ornaments, phone + email contact row
2. **Hero** — Tagline and brand description with decorative dividers
3. **Gallery** — 3-column responsive product grid (9 products), each card with image, name, and excerpt
4. **Footer** — Contact info and copyright, anchored at bottom

## Product Images

Source images live in `/assets/images/`. They are copied and renamed into `apps/web/public/images/` at setup:

| Public path | Product |
|---|---|
| `/images/black-olives.jpeg` | Black Olives |
| `/images/red-pepper-paste.jpg` | Red Pepper Paste |
| `/images/olive-oil-tins.jpg` | Natural Virgin Olive Oil |
| `/images/extra-virgin-olive-oil.jpg` | Extra Virgin Olive Oil |
| `/images/pomegranate-molasses.jpg` | Pomegranate Molasses |
| `/images/marinated-olives.jpg` | Marinated Olive Varieties |
| `/images/product-range.jpg` | Product Range |
| `/images/stuffed-green-olives.jpg` | Stuffed Green Olives |
| `/images/green-olives.jpg` | Green Olives |

## Commands

```bash
pnpm install        # install all workspace dependencies
pnpm dev            # start dev server at http://localhost:3000
pnpm build          # static export → apps/web/out/
```

## Future Expansion

Add new services as additional apps under `apps/` or shared libraries under `packages/`. Register them in `pnpm-workspace.yaml` (already configured to pick up `apps/*` and `packages/*`).