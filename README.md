# sri-guru-brundavana

Sri Guru Brundavana Jyothishya Peetham

The Next.js App Router serves 38 pages in each language. The root opens English at /en. The header links each page to its Telugu equivalent at /te and preserves the selected service or horoscope sign. Enquiries open an external WhatsApp draft. Sending the message and arranging a visit are separate steps.

See the [search audit](docs/search-audit.md) and [76-page comparison](docs/search-audit.csv) for the production checks and deployment priorities.

## Local setup

Use Node 24 LTS and npm. Run these commands from the folder containing package.json.

```sh
npm ci
npm run dev
```

Open http://localhost:3000/en. No API keys or database are required. Fonts are served locally.

## Production deployment

1. Import this directory as a Next.js project on Vercel. Select Node 24, npm ci and npm run build. Keep the framework output settings at their defaults.
2. The public origin is https://srigurubrundavanaastrology.com in lib/seo.ts. Canonicals, language alternates, social previews, structured data and the sitemap share this origin. Optional Google and Bing verification tokens go in the build environment. See .env.example.
3. For self-hosting, run npm ci, npm run build and npm run start behind an HTTPS reverse proxy. Keep /_next/image and the root language redirect active. The site requires a Next-compatible runtime.
4. Check /robots.txt, /sitemap.xml, the canonical links, social sharing, phone links and a WhatsApp draft on an actual device. Confirm the listed services, review translations with a Telugu editor, and have the draft legal pages checked for your operation before launch.
5. Set the final domain in the hosting platform, rebuild and submit the sitemap to your search console. No third-party analytics are installed.

## Editing guide

| Change | Source |
| --- | --- |
| Public identity, phone, location and contact links | lib/business.ts |
| Navigation, questions and page labels | content/ui.ts |
| SEO summaries, schema, URLs | lib/seo.ts |
| Services, topics, FAQs and related service indices | content/services.ts |
| Sign profiles and editorial readings | content/signs.ts |
| Calendar vocabulary and reviewed dates | content/calendar.ts |
| Legal drafts | content/info.ts |
| Design tokens, typography and responsive layout | app/globals.css |
| Enquiry rules and WhatsApp format | lib/enquiry.ts |
| Calculation methods | lib/astro.ts, lib/panchangam.ts and CALCULATIONS.md |

Publish both en and te values. Use Telugu script for te. Use stable, unique URL slugs. Services use zero-based indices for art and related links. Add the corresponding WebP and bilingual alt text in components/common.tsx when adding an entry. If you reorder the service list, update image and relationship indices. Route generation and the sitemap follow the data. Update the test totals if the catalog changes.

The featuredSlugs list in content/services.ts controls the ten service links beneath the hero. Each linked page has six topics in each language. Map their images in components/common.tsx. The four supplied consultation photographs are reading.webp, couple.webp, palm.webp and thumb.webp under public/consultations. The welcome recording uses public/audio/welcome.ogg with an MP3 fallback. The two-second splash and greeting start together on each full page load, including refreshes. The splash stays still for people who prefer reduced motion. When a browser blocks sound, the splash offers a sound button. The first tap, click or key press can also start playback after the splash closes. A temporary speaker control sits outside the hero. Edit the ten spiritual services, their images and bilingual bullet points in content/home.ts. Each card links to /[lang]/spiritual/[slug]. Use bookingSlug when a consultation already exists in the booking form.

The gallery accepts a photos array with local src and localized alt strings. Pass only approved genuine photographs in the Gallery call. The gallery combines practitioner photographs, illustrations. The homepage video and caption tracks are in public/videos. It starts muted when half visible, respects reduced motion and pauses when scrolled away. Edit the consultation fee in lib/business.ts. The Testimonials component stays empty until approved quotes with attribution and consent are provided. Never create ratings from these entries.

The horoscope module offers evergreen daily, weekly and monthly exercises. It has no live prediction feed. Keep these labels if updating the prompts. For dated editions add the applicable date range, time zone, source and usage rights, then display only entries whose range includes the requested date. Do not imply freshness from the browser clock. Missing reviewed calendar entries remain unavailable. See CALCULATIONS.md.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run start
```

With the server running, use a second terminal.

```sh
npx playwright install chromium
npm run test:browser
npm run visual
# Mobile homepage checks with installed Chrome and optional WebKit
node tests/homepage.mjs
npx playwright install webkit
BROWSER=webkit node tests/homepage.mjs
```

The browser suite uses /usr/bin/chromium when present. Set CHROME for a different local binary or BASE_URL to point at another local port. It crawls sitemap routes, checks local links, checks localized navigation, fees and language switching, tests widths from 320 to 1920 pixels and runs axe-core on representative screens. The WhatsApp navigation is intercepted. Visual captures go to test-results. Run npm run format before committing. A passing automated accessibility scan does not cover every WCAG requirement.

## Design skill

UI UX Pro Max is installed for this project at .agents/skills/ui-ux-pro-max from nextlevelbuilder/ui-ux-pro-max-skill revision ac914674f125a7db527ce23a5070269ba045ad3f. Its Python 3 search tool and MIT license are included for design work only. It is independent of the website runtime.

```sh
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "focus not obscured" --domain ux
```
