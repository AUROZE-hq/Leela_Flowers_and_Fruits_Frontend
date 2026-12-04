# Leela Flowers and Fruits Cayambe

Premium coming-soon landing page for Leela Flowers and Fruits Cayambe, built with React and Vite.

## Technology

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Development

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production

```bash
npm run build
npm run preview
```

## Loading experience

The first visit includes a progressive, approximately seven-second SVG illustration reveal with a visible progress indicator. Use **Skip intro** to enter the homepage immediately. The animation shortens and avoids moving petals when reduced motion is enabled.

## Assets

### Logo

Place the original approved logo at:

`public/images/leela-logo.jpeg`

Do not resize, redesign, or replace the supplied artwork. The application includes a graceful text fallback while the logo is unavailable.

### Promotional video

Place the MP4 promotional video at:

`public/videos/leela-intro.mp4`

The video is configured for autoplay, mute, looping, and inline playback. If the file is unavailable, the page displays a branded Coming Soon fallback.

## SEO setup.

Business identity, the canonical production domain, verified contact details, homepage metadata, social-sharing image, and published routes are centralized in `src/config/businessConfig.json`.

The production build generates `public/sitemap.xml` and `public/robots.txt` from the published-route list. The homepage's canonical URL, social metadata, and JSON-LD are injected into the initial HTML by the Vite SEO plugin. Add a route to the sitemap configuration only after the page is live and contains useful, verified content.

Copy `.env.example` to `.env` when configuring deployment. Set the real Google or Bing verification token to include its verification tag, or set `VITE_GA4_ID` to enable optional GA4 events. Analytics is not loaded until a visitor opts in. Do not add placeholder verification or tracking IDs.

See `docs/SEO_IMPLEMENTATION_REPORT.md`, `docs/SEO_KEYWORD_STRATEGY.md`, and `docs/SEO_ARABIC_KEYWORDS.md` for the setup checklist, roadmap, and Arabic review requirements.
