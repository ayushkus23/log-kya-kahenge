# LOG KYA KAHENGE? – The Rishtedaar Engine

A playful React + Vite web app built with JavaScript and plain CSS.

## Folder Structure

- `public/` - Static files served as-is
- `public/memes/` - Real downloaded meme images organized into `family`, `relatives`, `career`, `education`, `marriage`, and `gossip`
- `src/assets/` - Images, icons, and fonts imported in code
- `src/components/` - Reusable UI components (`Masthead`, `ConfessionForm`, `HighlightCard`, `CastStrip`, `ComicSticker`, `InvestigationScreen`, `SocialRiskMeter`, `WhatsAppMockup`, `RelativeVerdictCard`, `MemeCard`, `SurvivalModePanel`, `ErrorBoundary`, `Footer`)
- `src/data/` - Static copy, highlights, investigation steps, and 6-category meme catalog (`courtContent.js`, `memesCatalog.js`)
- `src/pages/` - Page-level components (`HomePage.jsx`, `VerdictPage.jsx`)
- `src/styles/` - Plain CSS stylesheets (`global.css`, `homepage.css`, `investigation.css`, `verdict.css`)
- `src/utils/` - Hinglish drama analyzer & verdict generator (`rishtedaarEngine.js`)
- `src/App.jsx` - Root component managing the homepage, investigation, and verdict views
- `src/main.jsx` - Entry point that mounts React into `index.html`

## Getting Started

1. Install dependencies (already done):
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```
