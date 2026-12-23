# TEJAS.OS — Digital Dreamscape Portfolio

A 100% static, animated personal portfolio website for **Tejaswisri Sabarigiri** (Integrated MSc Data Science, Amrita Vishwa Vidyapeetham), styled with the **Digital Dreamscape** visual identity (Obsidian Black, Deep Plum, Dark Cherry, Cherry Red, Dusty Rose, Pearl Silver, Soft Champagne, Muted Lavender) and self-hosted editorial typography.

## Features

- **Cinematic session-once preloader** featuring a custom editorial `TS` monogram and smooth reveal.
- **Floating translucent navigation bar** with active section highlighting, reading scroll progress bar, mobile menu drawer, and `Ctrl+K` / `Cmd+K` Command Palette.
- **Digital Dreamscape Hero** with rotating roles, magnetic CTA buttons, cursor-responsive Pinterest-inspired collage (holographic butterflies, glass stars, abstract iridescent flower, flowing silk ribbons, pearl spheres), and dynamically computed hero stats.
- **Featured Projects Bento Gallery** with category filters, 3D tilt cards, custom animated visualizations, and a full-screen **Case Study Modal** supporting hash-based URLs (`#project/<id>`), browser Back/Forward, keyboard navigation, and focus trapping.
- **Pyoda Industry Experience** with conceptual Agentic AI flow and an illustrative client-side conversational demo.
- **Research Lab** with a replayable conceptual optimization contour landscape and an interactive illustrative Financial Sentiment Analysis NLP demo.
- **Academic Profile** featuring an animated `8.25 / 10` CGPA radial gauge and editorial academic interest cards.
- **Interactive Skills Mood Board** with category filters and a technology detail inspector linking related portfolio projects.
- **TEJAS.AI Portfolio Assistant** (100% frontend keyword search over centralized data).
- **About Me**, **Open to Work** banner, **Digital Invitation Contact** with clipboard copy & validated `mailto:` composer, and minimal footer.
- **Self-hosted fonts** (`Syne`, `Cormorant Garamond`, `Manrope`, `IBM Plex Mono`) via `@fontsource/*` — zero external CDN requests.
- **Accessibility & Performance** — respects `prefers-reduced-motion`, pauses off-screen CSS animations, visible focus indicators, semantic HTML, ARIA dialogs.

## Local Development

```bash
npm install
npm run dev
```

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Customizing Your Details

All editable data lives in one file: **`src/data/portfolioData.ts`**.

Currently left editable/blank (UI hides or adapts cleanly until filled):

- `personal.phone`
- `personal.githubUrl`
- `personal.linkedinUrl`
- `personal.resumePath` (e.g., place PDF in `public/Tejaswisri_Sabarigiri_CV.pdf` and set `'/Tejaswisri_Sabarigiri_CV.pdf'`)
- `personal.portraitImage` (optional real photograph in `public/`)
- `experience.year`
- `experience.certificateUrl`
- `projects[*].githubUrl`, `liveDemoUrl`, `screenshots`, `verifiedResults`
- `research[*].documentUrl`
- `brand.siteUrl`, plus `https://example.com` placeholders in `index.html`, `public/robots.txt`, and `public/sitemap.xml`

## Deployment (Cloudflare)

Build settings:

- **Framework preset**: Vite
- **Build command**: `npm run build`
- **Output directory**: `dist`

### 1. Cloudflare Pages — Git Integration

1. Push this repository to GitHub or GitLab.
2. In the Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository, choose **Vite**, set build command `npm run build`, output directory `dist`, and deploy.

### 2. Cloudflare Pages — Direct Upload

```bash
npm run build
npx wrangler pages deploy dist --project-name=tejas-portfolio
```

Or drag and drop the generated `dist/` folder in **Workers & Pages → Create → Pages → Upload assets**.

### 3. Cloudflare Workers Static Assets

This project includes `wrangler.jsonc` configured with `assets.directory: "./dist"` and `not_found_handling: "single-page-application"`.

```bash
npm run build
npx wrangler deploy
```

## License

Portfolio content © 2026 Tejaswisri Sabarigiri.
