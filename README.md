# ✦ VIKTORGODDY — "NEW DESIGN ERA" Portfolio

A single-viewport, neo-brutalist Y2K hero built with **React + Vite + Tailwind CSS + Framer Motion**.

## Quick start

\`\`\`bash
npm install
npm run dev      # http://localhost:3000
npm run build    # → /dist
\`\`\`

## Dropping in your portrait

1. Export your subject as a **transparent PNG** (≈ \`1200×1800\`, head close to the top edge, torso cropped at the bottom).
2. Save it as **\`public/portrait.png\`**.

That's it — \`<Portrait />\` picks it up automatically. The container applies a CSS \`mask-image\` fade at the bottom so the torso melts into the orange gradient. Until the file exists, a hand-drawn SVG silhouette is rendered instead (no broken-image icon).

Tune the fade in \`src/index.css\` → \`.portrait-fade\`.

## Project structure

\`\`\`
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── src
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components
        ├── Backdrop.jsx      # gradient stack, grid, vignette, grain
        ├── Watermark.jsx     # giant "OLIVIA" background text
        ├── Navbar.jsx        # transparent header
        ├── Headline.jsx      # SVG "NEW DESIGN ERA" (edge-to-edge at any width)
        ├── Portrait.jsx      # cut-out slot + bottom mask fade + fallback
        ├── SideCopy.jsx      # mid-left / mid-right monospace copy
        └── BrandBar.jsx      # GUCCI · ZARA · VOGUE · SONY · ZALORA
\`\`\`

## Deploy to Vercel

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

Or import the repo on [vercel.com/new](https://vercel.com/new) — the framework is auto-detected as **Vite** (\`npm run build\` → \`dist\`), and \`vercel.json\` already wires up the SPA rewrite.