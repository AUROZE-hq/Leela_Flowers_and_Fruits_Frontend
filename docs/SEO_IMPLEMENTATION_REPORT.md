# SEO Implementation Report

## Scope

The project is a React and Vite client-rendered Coming Soon website. The SEO implementation covers the single published homepage. No empty service or location pages have been added.

## Existing state reviewed

- The site had a generic title and description but no canonical URL, sitemap, robots file, structured data or verification-token configuration.
- The site has one public route and no route-specific service pages.
- Contact details were already supplied by the business owner and are retained in the central configuration.
- The app has English and Arabic interface text on the same URL; it does not have separate localized URLs.

## Changes implemented

- Centralized verified identity, domain, Doha/Qatar location, contact links, social profile, logo, social image and current published routes in `src/config/businessConfig.json`.
- Added build-time homepage title, description, canonical, Open Graph and Twitter metadata from that configuration.
- Added JSON-LD for `Organization`, `Florist`, `WebSite` and `WebPage`. Schema includes only the known city/country, user-provided contacts and official Instagram profile.
- Generated `public/sitemap.xml` and `public/robots.txt` from the published-route list and canonical site URL on production builds.
- Added optional Google Search Console and Bing verification tags. No verification token is configured until the owner obtains one.
- Added a no-JavaScript homepage text fallback. The interactive page remains client-rendered; the site was not migrated to another framework.
- Added accessible descriptive text for the promotional video and kept the existing metadata preload and video poster.
- Existing service photos have descriptive alt text and are lazy-loaded below the fold. Decorative logo images use empty alt text.
- Added optional GA4 event hooks for contact clicks, service enquiry actions, valid enquiry attempts, successful API submissions, and user-triggered video controls. The GA4 script does not load until a visitor grants analytics consent. No measurement ID is configured.
- Added an analytics settings banner and a persistent privacy-settings control when GA4 is configured. Consent is stored locally; analytics remains disabled when consent storage fails.

## Published metadata and crawl coverage

- Canonical host: `https://www.leelaflowersandfruits.com`
- Published routes: homepage `/` only.
- Current title: `Leela Flowers & Fruits Qatar | Florist Doha`
- Current description: `Leela Flowers and Fruits Cayambe in Doha, Qatar offers home and villa floral styling, wholesale flowers, and fresh-fruit supply for business enquiries.`
- Sitemap: generated at `/sitemap.xml`; currently contains the homepage only.
- Robots: generated at `/robots.txt`; allows crawling and points to the sitemap.
- Canonical: absolute HTTPS root URL; query strings and alternate hostnames are not added as canonical routes.
- `hreflang` is intentionally omitted: English and Arabic currently share one URL and do not have separate equivalent pages.
- `Service` and `BreadcrumbList` schema are intentionally omitted until distinct service pages exist.

## Local-business data limitations

No street address, postal code, opening hours, confirmed service-area list, prices, reviews or awards were supplied. They are therefore omitted from structured data and should not be invented. The schema contains only Doha and Qatar as the known locality/country. Confirm the exact address or service-area business status and actual coverage before adding more location claims.

## Rendering and indexability decision

The site remains on Vite and React; a framework migration or full SSR stack was not justified for the current single-page site. SEO metadata and JSON-LD are emitted into the initial HTML at build time, and a concise no-JavaScript fallback is present. The interactive homepage itself remains client-rendered and initially shows the existing loading experience. After deployment, check Search Console's rendered-page inspection. If Google cannot reliably see the page content, add static prerendering before publishing the planned service routes.

## Performance and media observations

- The existing hero video uses `preload="metadata"` and a local poster, so the complete video is not explicitly preloaded by markup.
- The loading logo/artwork are preloaded for the existing intro; below-the-fold service images use lazy loading.
- The loading artwork and both service photos are served as WebP derivatives; the original supplied PNGs remain unchanged. Together, the three images dropped from about 7.42 MB to 0.69 MB. The social-sharing image is the 1365 × 768 wholesale image.
- AVIF conversion, responsive image variants and a Core Web Vitals/Lighthouse audit have not been performed. Run a production performance audit before launch.
- Check the promotional video for spoken content. Add human-reviewed captions or a transcript if speech is present; no transcript was inferred.

## Search Console and Bing setup

1. Deploy the site to the confirmed HTTPS domain.
2. Add the domain property in Google Search Console and complete ownership verification. If using the HTML-tag method, set `VITE_GOOGLE_SITE_VERIFICATION` to the exact token.
3. If using Bing Webmaster Tools, set `VITE_BING_SITE_VERIFICATION` to its exact token.
4. Run `npm run build`, deploy `dist/`, then confirm the homepage metadata, verification tags, `/robots.txt` and `/sitemap.xml` in the deployed source.
5. Submit `https://www.leelaflowersandfruits.com/sitemap.xml` in both webmaster tools.
6. Inspect the homepage's rendered HTML, canonical, mobile rendering, crawl/index status and Core Web Vitals. Monitor crawl and indexing reports after launch.

## Google Business Profile and local consistency checklist

- Create or claim a profile only for the real business; use the exact customer-facing business name and the most accurate primary category (likely Florist).
- Follow Google's current eligibility rules. Do not publish a fabricated address; use a service-area profile only if the business actually qualifies and confirms its service areas.
- Add the confirmed phone, website, hours, address/service area, services and photos consistently.
- Complete verification through Google's official process; this implementation does not claim that the profile exists or is verified.
- Claim Bing Places and keep business name, phone, website and location consistent.
- Add genuine local citations only; avoid bulk directories with inaccurate NAP data.
- Request honest reviews from real customers without incentives, fabricated reviews or review gating.
- Link only official social profiles.

## Analytics configuration

Set `VITE_GA4_ID` to the real GA4 Measurement ID to enable the consent interface and event hooks. No Google tag loads until a visitor chooses to allow analytics. Do not add personal form values to analytics events. Google Tag Manager is not installed; use one tag-management approach only if the business later needs it.

## Remaining owner tasks

- Supply or confirm an exact public address, if the business serves customers at a physical location.
- Confirm actual delivery and wholesale coverage by location before publishing location claims or pages.
- Confirm opening hours, service availability, fulfilment details and whether online ordering will be offered.
- Obtain Google Search Console/Bing verification tokens and a GA4 Measurement ID if those services will be used.
- Have a fluent Arabic reviewer approve Arabic keyword phrases and any Arabic SEO titles/descriptions before separate Arabic URLs are published.
- Review the video for speech and provide captions/transcript if applicable.
- Optimize image formats and run a production Core Web Vitals audit.
