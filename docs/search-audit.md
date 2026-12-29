# Sri Guru Brundavana Jyothishya Peetham

## Search visibility audit · 29 December 2026

The live baseline covers all 76 URLs in [the public sitemap](https://srigurubrundavanaastrology.com/sitemap.xml). The comparison uses the same routes on a local Next.js production build. No changes were published. No sections, ratings, reviews, hours, credentials or location coordinates were added. The existing local name, Telugu name, logo and H1 remain unchanged. The live English HTML said “Brindavana” while the supplied workspace already said “Brundavana.” Check the intended spelling against the business listing before publication.

**Priority after publication** — confirm Google can fetch the production pages. Ordinary public requests returned 200 on every sitemap URL. A live mobile Lighthouse request for /en received HTTP 403. That does not establish whether Googlebot is blocked. Check host logs and use Search Console’s live URL test before drawing a conclusion. Google documents how to [verify genuine crawlers](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot).

## Scorecard

**Mobile Lighthouse SEO** · Six local production URLs tested with Lighthouse 13.8.0. [View the individual checks](lighthouse-seo.json). The live test had no score.

| Tested route | SEO score |
|---|---:|
| /en/panchangam | 100/100 |
| /en/services/marriage-compatibility | 100/100 |
| /en | 100/100 |
| /te/contact | 100/100 |
| /te/spiritual/ashlesha-bali | 100/100 |
| /te | 100/100 |

| HTML and routing observation | Live | Optimized build |
|---|---:|---:|
| Pages returning 200 | 76/76 | 76/76 |
| Distinct page titles and descriptions | 76/76 | 76/76 |
| Single H1, self-canonical, correct language and matching hreflang destinations | 76/76 | 76/76 |
| Pages with at least one internal link from another page | 76/76 | 76/76 |
| Homepage redirect | 307 | 308 |
| www service or language URL | Duplicate page on /en | 308 to apex |
| XML language alternates including x-default | 0 | 228 |
| Unique social preview images | 11 | 28 |
| Titles longer than 70 Unicode characters | 27 | 0 |
| Descriptions under 72 or over 165 Unicode characters | 38 | 0 |
| Linked WebSite and page records with consistent IDs | 0/76 | 76/76 |
| Separately identified practitioner linked to the business | 0/76 | 76/76 |
| Service entries with URL, image and matching service type | 0/56 | 56/56 |
| FAQ pages with machine-readable answers matching visible answers | 0/40 | 40/40 |
| Panchangam pages with seven dates and today’s values in initial HTML | 0/2 | 2/2 |
| Missing address tested at /en/not-a-real-page | 404 | 404 |

The [page-by-page comparison](search-audit.csv) lists old and new titles and descriptions, headings, images and individual checks. Across the two crawls the same implementation checklist passed **1,366/1,616** live and **1,616/1,616** locally. Each applicable yes/no check counts once per page. Unrelated checks are excluded. More heavily templated issues repeat across many pages. These figures measure implementation coverage. Character counts are editorial diagnostics and Google can choose different [title links](https://developers.google.com/search/docs/appearance/title-link) or [descriptions](https://developers.google.com/search/docs/appearance/snippet).

### Answer engine optimization

**98/98 selected checks passed locally** across 56 service pages with at least three discussion points, 40 pages with matching FAQ questions and answers in HTML and JSON-LD, and two server-rendered Panchangams. This subset overlaps the checklist. The checks do not assess the validity of astrological claims or how often an answer engine chooses a quotation.

The existing FAQ answers where to visit, which languages are available, how to book and what to do without an exact birth time. Service descriptions lead with what a consultation covers and what to bring. The main calendar returns the current Hyderabad week at request time and rechecks on the client. Both language versions showed 29 December through 4 January in the browser test. The home preview still refreshes in the browser.

### Generative engine optimization and local identity

**208/208 selected checks passed locally** across 76 linked site/page records, 76 linked practitioner records and 56 complete service entries. These checks are a subset of the implementation checklist. AI citations, model preferences, field Core Web Vitals, backlinks, Google-selected canonicals and local-pack placement were not measured.

The structured data connects the Peetham, practitioner, page, service, breadcrumb and relevant list with stable IDs. The provider’s name, number, languages and street address come from the site. The sitemap and HTML identify equivalent English and Telugu pages, with English as the default, following [Google’s multilingual guidance](https://developers.google.com/search/docs/specialty/international/localized-versions). The public robots file permits crawling by default. Separate hosting rules can still restrict access. See [OpenAI crawler guidance](https://developers.openai.com/api/docs/bots) and [Google’s guidance for generative search](https://developers.google.com/search/docs/appearance/ai-features).

## Hyderabad competitor review

The review sampled public results for Vedic astrologers in Miyapur and Hyderabad, Telugu consultations, marriage matching, palmistry and Vastu. These are search competitors for relevant queries. Their precise ranks, traffic and conversion rates were unavailable.

| Competitor and observation | Application to this site |
|---|---|
| [Shree Hanuman Jyothis](https://shreehanumanjyothis.in/hyderabad/) connects its Kukatpally location and language to practical matching questions. Public HTML included one H1 and a canonical. No hreflang was observed on the sampled landing page. | Use Madeenaguda and Miyapur for genuine local intent. Mention the two birth records for matching and explain what an approximate time changes. Keep the existing full Telugu counterparts. |
| [Sri Sai Durga Astrology Centre](https://srisaidurgaastrologer.com/) explains visit planning, service selection, preparation and practitioner experience. Public HTML included local identity data, one H1 and a canonical. No hreflang was observed on that page. | Give the practitioner a consistent identity across both languages. Provide practical information before the visitor opens WhatsApp. Avoid publishing unverified hours, ratings or a guessed pin. |
| [Sri Sai Baba Jyothishalayam](https://saibabajyothish.com/) groups horoscope, Vastu and related queries prominently. The indexed page was readable. Its direct HTML request returned 406, so markup was not graded. | Separate broad astrology, personal birth-chart, relationship, career and ritual queries. Explain what each service covers without promising results. |
| [Sri Durga Jyothishalayam on WeddingWire](https://www.weddingwire.in/astrologers/sri-durga-jyothishalayam--e113572) competes for wedding searches in Miyapur with service, location and booking details. | Keep marriage matching distinct from relationship guidance and muhurtham selection. The visible fee stays in the existing closing consultation block. |

### Query ownership

| Visitor intent | English destination | Telugu destination |
|---|---|---|
| Vedic astrologer in Miyapur or Madeenaguda | /en | /te |
| Practitioner experience and approach | /en/about | /te/about |
| Marriage compatibility or జాతక పొంతన | /en/services/marriage-compatibility | /te/services/marriage-compatibility |
| Wedding timing | /en/services/muhurtham | /te/services/muhurtham |
| Horoscope and Kundali analysis | /en/services/kundali | /te/services/kundali |
| Layout consultation versus a Vastu ceremony | /en/services/vastu and /en/spiritual/vastu-dosha-puja | /te/services/vastu and /te/spiritual/vastu-dosha-puja |
| Palm or thumb examination | /en/services/palmistry and /en/services/thumb-impression | /te/services/palmistry and /te/services/thumb-impression |
| Hyderabad sunrise, Tithi, Nakshatra and Rahu Kalam | /en/panchangam | /te/panchangam |
| Directions and appointments | /en/contact and /en/book | /te/contact and /te/book |

## Validation and release priorities

1. **Before publishing**, reconcile the English spelling with the existing business identity. The current map uses a place-name lookup. Verify the pin, phone and street address with the owner. Leave coordinates and opening hours unspecified until confirmed. [Local search results](https://support.google.com/business/answer/7091?hl=en) also depend on distance and prominence.
2. **At release**, deploy the build on the supplied domain. Confirm the host forwards the original hostname and clears stale caches. Test HTTPS, www, root, language paths and one 404. Confirm the www redirect preserves the path and query. Recheck robots.txt, sitemap.xml and the live Lighthouse refusal.
3. **Indexing**, verify the domain property in Search Console. Optional build variables support Google and Bing verification tags for URL-prefix properties. Submit the public sitemap once deployed. Inspect /en, /te, a service in each language and the Panchangam. Check rendered content, canonical selection and exclusions. Confirm the [business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) in the Rich Results Test. The project check parses JSON and compares selected fields. It does not certify eligibility.
4. **After 28 days**, compare search impressions, clicks, CTR and average position by page, query, country and device against the preceding 28 days. Track branded and non-branded queries separately. Check if palmistry and palm-reading pages compete for the same queries before consolidating anything. Review real user mobile performance in Search Console. No verified property data or Google Business Profile account was supplied.
5. **Answer visibility**, repeat a small set of Telugu and English queries monthly and record actual cited URLs with dates. Track whether appointment details and directions are quoted accurately. Treat a missing answer as an observation. [Google’s SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) explains why the top result cannot be guaranteed.

### Reproduce the audit

Build with `npm run build`, start the production server, set `BASE_URL` to the tested origin, then run `node tests/search-audit.mjs`. Results are written to `audit-previews/search/results.json`. The script parses response HTML without executing the site’s scripts. It checks links to known routes, metadata, language mappings and selected structured-data fields. Use `npm test` for the seven unit checks, including preview file existence, then `npm run lint`. For a separate mobile SEO run use `npx lighthouse@13.8.0 URL --only-categories=seo`. The browser sample covered both languages on the homepage, Panchangam, service list, marriage matching, Ashlesha Bali and contact at 320, 390, 768 and 1440 pixels. No horizontal overflow or hydration errors were observed in this sample.
