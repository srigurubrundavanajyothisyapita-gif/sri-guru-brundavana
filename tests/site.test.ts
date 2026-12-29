import test from 'node:test'
import assert from 'node:assert/strict'
import { chart, panchangam } from '@/lib/astro'
import { enquirySchema, whatsappURL } from '@/lib/enquiry'
import { phone, whatsapp, business, enquiry } from '@/lib/business'
import { spiritual } from '@/content/home'
import { services, featuredSlugs } from '@/content/services'
import { schema, metadata, paths, base, url } from '@/lib/seo'
import { panchangamWeek } from '@/lib/panchangam'
test('Swiss Ephemeris 2.10 Lahiri geocentric positions, mean node and Ascendant in Hyderabad', () => {
  for (const [date, values] of [
    [
      '2000-01-01T12:00Z',
      [
        256.5157, 199.4706, 304.1101, 248.0361, 1.3998, 217.7126, 16.5424, 101.1874, 281.1874,
        72.2904,
      ],
    ],
    [
      '2024-04-08T18:00Z',
      [
        355.1916, 354.988, 318.8455, 0.6125, 24.848, 340.2326, 320.2591, 351.4531, 171.4531,
        244.1293,
      ],
    ],
    [
      '1985-10-25T06:00Z',
      [
        188.1139, 329.8677, 154.8479, 207.7325, 284.2482, 167.1512, 213.6998, 15.7523, 195.7523,
        259.6977,
      ],
    ],
  ] as const) {
    const c = chart(new Date(date), 17.385, 78.4867)
    values.forEach((v, i) => assert(Math.abs(v - c.positions[i]) < 0.02, date + ' ' + i))
  }
  const c = chart(new Date('2000-01-01T12:00Z'), 17.385, 78.4867)
  assert.deepEqual([c.western, c.moonSign, c.star, c.pada], [9, 6, 14, 4])
})
test('Swiss Ephemeris rise/set minutes and sunrise indices', () => {
  for (const [day, rise, set, t, s, y, k] of [
    ['2025-01-14', 409.06, 1081.27, 15, 6, 0, 1],
    ['2024-03-20', 379.87, 1107.23, 10, 7, 5, 5],
    ['2025-10-20', 370.27, 1071.2, 28, 12, 26, 7],
  ] as const) {
    const d = panchangam(day),
      start = Date.parse(day + 'T00:00:00+05:30')
    assert(Math.abs((+d.sunrise - start) / 60000 - rise) < 1)
    assert(Math.abs((+d.sunset - start) / 60000 - set) < 1)
    assert.deepEqual([d.tithi, d.star, d.yoga, d.karana], [t, s, y, k])
  }
  const jan = panchangam('2025-01-14')
  assert.equal(jan.rahu[0].toISOString().slice(11, 16), '09:43')
})
test('Panchangam starts today, advances at local midnight and covers seven dates', () => {
  const before = panchangamWeek(new Date('2026-12-31T18:29:59Z'))
  assert.equal(before.refreshAfter, 1000)
  assert.equal(before.days[0].date, '2026-12-31')
  assert.equal(before.days.at(-1)?.date, '2027-01-06')
  const after = panchangamWeek(new Date('2026-12-31T18:30:00Z'))
  assert.equal(after.refreshAfter, 86400000)
  assert.deepEqual(
    after.days.map((d) => d.date),
    [
      '2027-01-01',
      '2027-01-02',
      '2027-01-03',
      '2027-01-04',
      '2027-01-05',
      '2027-01-06',
      '2027-01-07',
    ],
  )
  assert(after.days.every((d) => d.values.length === 9))
  const leap = panchangamWeek(new Date('2028-02-28T09:00:00Z'))
  assert.equal(leap.days[1].date, '2028-02-29')
  assert.equal(leap.days[2].date, '2028-03-01')
})
test('contact endpoints, translated validation, encoding and service links', () => {
  assert.equal(phone, 'tel:+916366888444')
  assert.equal(whatsapp, 'https://wa.me/916366888444')
  for (const l of ['en', 'te'] as const) {
    const schema = enquirySchema(
      l,
      services.map((s) => s.name[l]),
    )
    const data = {
      name: l === 'en' ? 'Test User' : 'పరీక్ష పేరు',
      language: business.languages[0][l],
      service: services[0].name[l],
      phone: '9876543210',
      date: '2099-12-31',
      time: '14:15',
      message: 'A & B + C? #1 తెలుగు',
    }
    const url = new URL(whatsappURL(schema.parse(data), l))
    assert.equal(url.origin + url.pathname, whatsapp)
    for (const v of [data.name, data.phone, data.message, data.service, data.time])
      assert(url.searchParams.get('text')?.includes(v))
    for (const invalid of [
      { date: '2020-01-01' },
      { time: '99:30' },
      { phone: '111' },
      { name: '  ' },
      { message: '<script>' },
      { service: 'other' },
    ])
      assert(!schema.safeParse({ ...data, ...invalid }).success)
    for (const s of services)
      assert(new URL(enquiry(l, s.name[l])).searchParams.get('text')?.includes(s.name[l]))
  }
})
test('distinct bilingual pages and six consultation points for each featured service', () => {
  assert.equal(services.length, 18)
  assert.equal(paths.length, 28 + spiritual.length)
  assert(!paths.some((path) => /^(tools|blog)(\/|$)/.test(path)))
  assert.equal(new Set(featuredSlugs).size, 10)
  assert.equal(featuredSlugs.at(-1), 'graha-dosha')
  for (const l of ['en', 'te'] as const) {
    assert.equal(new Set(paths.map((path) => metadata(path, l).title)).size, paths.length)
    for (const slug of featuredSlugs) {
      const service = services.find((s) => s.slug === slug)!
      assert.equal(service.topics[l].split('|').filter(Boolean).length, 6, slug)
      if (l === 'te') assert.match(service.name[l], /\p{Script=Telugu}/u)
    }
  }
})

test('each spiritual service has a unique image, bilingual page and three to five points', () => {
  assert.equal(spiritual.length, 10)
  assert.equal(new Set(spiritual.map((item) => item.image)).size, spiritual.length)
  for (const item of spiritual) {
    const page = 'spiritual/' + item.slug
    assert(paths.includes(page))
    assert(item.points.length >= 3 && item.points.length <= 5)
    if (item.bookingSlug) assert(services.some((s) => s.slug === item.bookingSlug))
    for (const l of ['en', 'te'] as const) {
      assert(String(metadata(page, l).title).includes(item.title[l]))
      assert.equal(metadata(page, l).description, item.intro[l])
      for (const point of item.points)
        assert.match(point[l], l === 'te' ? /\p{Script=Telugu}/u : /[A-Za-z]/)
    }
  }
})

test('public search identity, page links, translations and previews agree', async () => {
  const { existsSync } = await import('node:fs')
  assert.equal(base, 'https://srigurubrundavanaastrology.com')
  for (const l of ['en', 'te'] as const) {
    const descriptions = new Set()
    for (const path of paths) {
      const page = metadata(path, l)
      const canonical = url(path, l)
      assert.equal(page.alternates?.canonical, canonical)
      assert.equal(page.alternates?.languages?.['x-default'], url(path, 'en'))
      assert.equal(page.openGraph?.siteName, business.name[l])
      assert.equal(page.openGraph?.url, canonical)
      const image = page.openGraph?.images
      assert(
        Array.isArray(image) && existsSync('public' + new URL(String(image[0])).pathname),
        path,
      )
      assert(page.description && !descriptions.has(page.description), path)
      descriptions.add(page.description)
      const graph = schema(path, l)['@graph']
      const record = graph.find((v) => v['@id'] === canonical + '#page')
      assert.equal(record?.description, page.description)
      assert.equal(record?.inLanguage, l + '-IN')
      assert.equal(graph.find((v) => v['@type'] === 'LocalBusiness')?.name, business.name[l])
      if (path.includes('/'))
        assert.equal(graph.find((v) => v['@type'] === 'Service')?.url, canonical)
    }
  }
})
