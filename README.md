# Royal Levant

Static landing page for Royal Levant — authentic Levantine food products.

## Prerequisites

- [Node.js](https://nodejs.org/) v22+
- [pnpm](https://pnpm.io/) v9+

## Getting Started

Install dependencies from the monorepo root:

```bash
pnpm install
```

### Development

Start the local dev server (hot-reloading at http://localhost:3000):

```bash
pnpm dev
```

### Production Build

Generate a fully static site in `apps/web/out/`:

```bash
pnpm build
```

The `out/` directory can be deployed to any static hosting service (Netlify, Vercel, S3, GitHub Pages, etc.).

## Project Structure

```
royal-levant/
├── apps/
│   └── web/          # Next.js static landing page
├── packages/         # Shared packages (future use)
├── assets/           # Source images and brochure
├── pnpm-workspace.yaml
└── package.json
```
