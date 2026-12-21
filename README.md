# ascii

**ascii** is a browser-based editor for drawing technical diagrams as plain text. Sketch boxes, arrows, lines, freeform characters, and labels on an infinite canvas, then export them as text ready for source code, docs, READMEs, and terminal output.

Live at **[ascii.kodexglobal.cc](https://ascii.kodexglobal.cc)**.

## Features

- **Infinite grid canvas** with pan, zoom, HiDPI rendering, and optional gridlines
- **Box, select/move, freeform, arrow, line, and text tools**
- **Entity-aware select tool** — move boxes and attached lines together
- **Export options** — Unicode or basic ASCII character sets, code wrappers (C, Python, Markdown, SQL, etc.), clipboard copy, and preview
- **Local drawings** saved in `localStorage`, with rename, delete, and shareable compressed links
- **Dark and light themes**
- **Client-side only** — no backend, no accounts, no tracking
- **Self-hosted font** — Source Code Pro, no CDN required

## Development

Requires Node.js 22+.

```bash
npm install
npm run dev        # watch + local dev server at http://localhost:5173
npm run build      # production build into dist/
npm run typecheck  # TypeScript check
```

## Project structure

```
client/                # Frontend application
  app.tsx              # React entry, routing, clipboard handling
  controller.ts        # Input event handling
  view.tsx             # Canvas rendering
  toolbar.tsx          # Top bar and panels (files, export, view, help)
  export.tsx           # Export formatting and preview
  font.ts              # Font loading and cell measurement
  layer.ts             # Sparse grid data model
  constants.ts         # Character sets, limits, input config
  store/               # Zustand state, canvases, share serialization
  draw/                # Drawing tools
  ui/                  # Theme tokens and shared components
  public/              # Favicon and fonts
common/                # Shared serializers
testing/               # Browser shims for tests
scripts/build.mjs      # esbuild build + dev server
```

## Deployment

Pushes to `main` build the site and deploy it to GitHub Pages via `.github/workflows/deploy.yml`. The custom domain is pinned in `CNAME` (`ascii.kodexglobal.cc`).

To serve it yourself, run `npm run build` and host the contents of `dist/` on any static host.

## License

MIT — see [LICENSE](./LICENSE).
