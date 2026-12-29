// Read-only production HTML audit. Run against a local build with BASE_URL set.
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const canonicalOrigin = 'https://srigurubrundavanaastrology.com'
const origin = process.env.BASE_URL || 'http://127.0.0.1:3000'
const snapshot = process.env.SEO_SNAPSHOT
const output = process.env.SEO_OUTPUT || 'audit-previews/search'
mkdirSync(output, { recursive: true })
const status = snapshot
  ? new Map(
      JSON.parse(readFileSync(snapshot + '/status.json', 'utf8')).map(([path, code]) => [
        path,
        code,
      ]),
    )
  : null
async function get(path) {
  if (snapshot)
    return {
      status: status.get(path) || 200,
      body: readFileSync(snapshot + '/' + path.replaceAll('/', '_') + '.html', 'utf8'),
    }
  const r = await fetch(new URL(path, origin), {
    redirect: 'manual',
    signal: AbortSignal.timeout(35000),
  })
  return { status: r.status, body: await r.text() }
}
const sitemap = (await get('/sitemap.xml')).body
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((v) => new URL(v[1]))
const paths = urls.map((u) => u.pathname)
const root = await get('/')
const missing = await get('/en/not-a-real-page')
const robots = (await get('/robots.txt')).body
const browser = await chromium.launch(
  process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' },
)
const results = []
try {
  const page = await browser.newPage({ javaScriptEnabled: true })
  await page.route('**/*', (route) => route.abort())
  for (const path of paths) {
    const { status, body } = await get(path)
    const row = await page.evaluate(
      ({ path, body, domain }) => {
        const doc = new DOMParser().parseFromString(body, 'text/html')
        const all = (q) => [...doc.querySelectorAll(q)]
        const attr = (q, a = 'content') => doc.querySelector(q)?.getAttribute(a) || ''
        const meta = (n) => attr('meta[name="' + n + '"]')
        const og = (n) => attr('meta[property="og:' + n + '"]')
        const canonical = domain + path
        const locale = path.slice(1, 3)
        const graph = all('script[type="application/ld+json"]').flatMap(
          (el) => JSON.parse(el.textContent)['@graph'] || [],
        )
        const node = (t) => graph.find((n) => n['@type'] === t)
        const business = node('LocalBusiness'),
          person = node('Person'),
          site = node('WebSite')
        const web = graph.find((n) => n['@id'] === canonical + '#page')
        const links = all('a[href]').map((a) => a.getAttribute('href'))
        const localLinks = [
          ...new Set(
            links
              .filter((h) => h.startsWith('/') && !h.startsWith('/videos/'))
              .map((h) => h.split(/[?#]/)[0]),
          ),
        ]
        const h1 = all('h1').map((h) => h.textContent.trim())
        const faq = all('.faq button')
        const answers = all('.faq .answer p')
        const norm = (s) => s?.replace(/\s+/g, ' ').trim()
        const service = /^\/(en|te)\/(services|spiritual)\//.test(path)
        const topic = node('Service')
        const languageLinks = Object.fromEntries(
          all('link[hreflang]').map((el) => [el.getAttribute('hreflang'), el.getAttribute('href')]),
        )
        return {
          path,
          title: doc.title,
          description: meta('description'),
          h1: h1.join(' / '),
          image: og('image'),
          localLinks,
          checks: {
            index: !/noindex/i.test(meta('robots') + meta('googlebot')),
            canonical:
              all('link[rel=canonical]').length === 1 &&
              attr('link[rel=canonical]', 'href') === canonical,
            language: doc.documentElement.lang === locale + '-IN',
            hreflang: ['en-IN', 'te-IN', 'x-default'].every(
              (k) =>
                languageLinks[k] === domain + '/' + (k === 'te-IN' ? 'te' : 'en') + path.slice(3),
            ),
            heading: h1.length === 1 && !!h1[0],
            imageAlt: all('img').every((i) => i.hasAttribute('alt')),
            preview:
              og('url') === canonical &&
              !!og('title') &&
              !!og('description') &&
              og('image').startsWith(domain + '/') &&
              meta('twitter:card') === 'summary_large_image',
            phone:
              links.includes('tel:+916366888444') &&
              links.some((h) => h.startsWith('https://wa.me/916366888444')),
            address: !!doc.querySelector('footer address'),
            business:
              !!business?.address?.streetAddress &&
              business.telephone.replaceAll(' ', '') === '+916366888444',
            web:
              !!web &&
              web.url === canonical &&
              web.inLanguage === locale + '-IN' &&
              !!site &&
              web.isPartOf?.['@id'] === site['@id'],
            person:
              !!person?.name && !!person?.image && person.worksFor?.['@id'] === business?.['@id'],
            crumbs:
              path.length === 3
                ? null
                : node('BreadcrumbList')?.itemListElement?.at(-1)?.item === canonical,
            service: service
              ? !!topic?.description &&
                topic?.name === h1[0] &&
                topic?.provider?.['@id'] === business?.['@id']
              : null,
            serviceDetail: service
              ? !!topic?.url &&
                topic.url === canonical &&
                !!topic.image &&
                topic.serviceType === h1[0]
              : null,
            topics: service ? all('.serviceTopics li').length >= 3 : null,
            faq: faq.length ? faq.every((el, i) => !!norm(answers[i]?.textContent)) : null,
            answers: faq.length
              ? web?.hasPart?.length === faq.length &&
                faq.every(
                  (el, i) =>
                    norm(web.hasPart[i].name) === norm(el.textContent) &&
                    norm(web.hasPart[i].acceptedAnswer.text) === norm(answers[i].textContent),
                )
              : null,
            calendar: path.endsWith('/panchangam')
              ? all('.calendarNav time').length === 7 && all('.values dd').length >= 9
              : null,
          },
        }
      },
      { path, body, domain: canonicalOrigin },
    )
    results.push({ ...row, status })
  }
} finally {
  await browser.close()
}
const incoming = new Set(results.flatMap((r) => r.localLinks))
for (const r of results) {
  Object.assign(r.checks, {
    status: r.status === 200,
    title: !!r.title && results.filter((a) => a.title === r.title).length === 1,
    description:
      !!r.description && results.filter((a) => a.description === r.description).length === 1,
    incoming: incoming.has(r.path),
    links: r.localLinks.every((p) => paths.includes(p)),
  })
}
const summary = {
  count: results.length,
  root: root.status,
  missing: missing.status,
  robots: robots.includes(canonicalOrigin + '/sitemap.xml'),
  sitemapPublic: urls.every((u) => u.origin === canonicalOrigin),
  alternateLinks: (sitemap.match(/hreflang=/gi) || []).length,
  images: new Set(results.map((r) => r.image)).size,
}
for (const k in results[0].checks) {
  const applicable = results.filter((r) => r.checks[k] !== null)
  const bad = applicable.filter((r) => !r.checks[k])
  summary[k] = [applicable.length - bad.length, applicable.length]
  if (!snapshot && bad.length) console.error(k, bad.map((r) => r.path).slice(0, 6))
}
console.log(JSON.stringify(summary))
writeFileSync(output + '/results.json', JSON.stringify({ summary, results }, null, 2))
if (
  !snapshot &&
  (summary.count !== 76 ||
    summary.root !== 308 ||
    summary.missing !== 404 ||
    !summary.robots ||
    !summary.sitemapPublic ||
    summary.alternateLinks !== paths.length * 3 ||
    Object.values(summary).some((v) => Array.isArray(v) && v[0] !== v[1]))
)
  process.exitCode = 1
