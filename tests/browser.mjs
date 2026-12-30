import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const origin = process.env.BASE_URL || 'http://localhost:3000'
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
})
const page = await browser.newPage({ baseURL: origin, reducedMotion: 'reduce' })
const problems = []
page.on('pageerror', (e) => problems.push(e.message))
page.on('response', (r) => {
  if (r.status() >= 400 && !r.url().includes('missing')) problems.push(r.status() + ' ' + r.url())
})
page.setDefaultTimeout(15000)
const visit = async (route) => {
  await page.goto(route)
  await page.waitForLoadState('load')
  await page.evaluate(() => document.fonts.ready)
}
const resize = async (width) => {
  await page.setViewportSize({ width, height: 860 })
  await page.evaluate(() => document.fonts.ready)
}
try {
  const xml = await (await page.request.get('/sitemap.xml')).text()
  const routes = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]).pathname)
  assert.equal(routes.length, 76)
  const links = new Set()
  for (const path of routes) {
    const r = await page.request.get(path)
    assert.equal(r.status(), 200, path)
    const html = await r.text()
    assert(
      html.includes('class="footerMap"') && html.includes('https://www.google.com/maps?q='),
      path,
    )
    assert.equal(html.split('<h1').length, 2, path)
    assert(html.includes('rel="canonical"'), path)
    assert(html.includes('application/ld+json'), path)
    const lang = path.split('/')[1]
    assert(['en', 'te'].includes(lang))
    assert(html.includes('lang="' + lang + '-IN"'), path)
    assert(html.includes('class="language"'), path)
    assert(html.includes('hrefLang="en-IN"') || html.includes('hreflang="en-IN"'), path)
    for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      if (href === '/videos/jyothishya.mp4') {
        const video = await page.request.head(href)
        assert.equal(video.status(), 200)
        assert.match(video.headers()['content-type'], /video\/mp4/)
        continue
      }
      if (href.startsWith('/')) links.add(href.split('#')[0])
      if (href.startsWith('tel:')) assert.equal(href, 'tel:+916366888444')
      if (href.includes('wa.me')) assert(href.startsWith('https://wa.me/916366888444'))
    }
  }
  assert.deepEqual(
    [...links].filter((x) => !routes.includes(x)),
    [],
  )
  console.log('Crawled', routes.length, 'pages and checked', links.size, 'internal paths')
  for (const l of ['en', 'te']) {
    const keys = routes
      .filter((path) => path.startsWith('/' + l + '/') || path === '/' + l)
      .map((path) => path.slice(3))
    for (const key of keys) {
      if (process.env.INTERACTIONS_ONLY) continue
      const path = '/' + l + key
      await visit(path)
      const address = page.locator('.footerVisit address')
      assert.equal(await address.count(), 1, path)
      assert.match(
        await address.innerText(),
        l === 'te'
          ? /5-194\/A, మదీనాగూడ/
          : /5-194\/A, Madeenaguda \(Miyapur\), Hyderabad, Telangana, India/,
        path,
      )
      if (key === '/book' || key === '/contact') await page.locator('form').waitFor()
      const name = l === 'en' ? 'Pandith Srikanth Siddhanti' : 'పండిట్ శ్రీకాంత్ సిద్ధాంతి'
      const mentions = await page.locator('main').evaluate((main, name) => {
        const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
        let count = 0
        while (walker.nextNode()) {
          const node = walker.currentNode
          if (node.parentElement.closest('script') || !node.textContent.includes(name)) continue
          if (!node.parentElement.closest('.astrologerName')) return -1
          count++
        }
        return count
      }, name)
      assert(mentions > 0, path + ' should highlight every mention of the astrologer')
      const hasClosingSection = !['/book', '/contact'].includes(key)
      const expectedFee = l === 'en' ? '₹499 only' : '₹499 మాత్రమే'
      assert.deepEqual(
        await page.locator('.cta .consultationFee strong').allTextContents(),
        hasClosingSection ? [expectedFee] : [],
        path,
      )
      const feeCount = await page.locator('body').evaluate((body) => {
        const copy = body.cloneNode(true)
        copy.querySelectorAll('script,style,.cta .consultationFee').forEach((node) => node.remove())
        return (copy.textContent.match(/₹\s*499|consultation fee|రుసుము/gi) || []).length
      })
      assert.equal(feeCount, 0, path)
      const bookLabel = l === 'en' ? 'Book Your Slot' : 'మీ స్లాట్ బుక్ చేయండి'
      const bookLinks = await page
        .locator('a[href="/' + l + '/book"],a[href^="/' + l + '/book#"]')
        .allTextContents()
      assert(
        bookLinks.length >= 3 && bookLinks.every((label) => label.trim() === bookLabel),
        path + ' booking labels',
      )
      assert.equal(
        await page.locator('.language').getAttribute('href'),
        (l === 'en' ? '/te' : '/en') + key,
      )
      if (l === 'te') assert.match(await page.locator('main').innerText(), /\p{Script=Telugu}/u)
      if (key === '/panchangam') await page.locator('.calendarNav button').first().waitFor()
      assert.doesNotMatch(
        await page.locator('body').innerText(),
        /\bIST\b|India(n)? (Standard )?Tim(e|ing)|Astro Tools|Vyaasaalu/i,
        path,
      )
      for (const width of [
        320, 360, 375, 390, 414, 430, 760, 761, 768, 1024, 1161, 1280, 1321, 1440, 1920,
      ]) {
        await resize(width)
        const overflow = await page.evaluate(() => {
          const clipped = [...document.querySelectorAll('.btn,.consultationFee')].find((el) => {
            const box = el.getBoundingClientRect()
            return (
              box.width > 0 &&
              (box.left < -1 ||
                box.right > innerWidth + 1 ||
                (box.height < 44 && el.matches('.btn')) ||
                el.scrollWidth > el.clientWidth + 1)
            )
          })
          if (clipped) return 'Clipped or undersized control ' + clipped.textContent
          if (document.documentElement.scrollWidth <= innerWidth + 1) return ''
          return (
            [...document.querySelectorAll('body *')]
              .filter(
                (a) => a.getBoundingClientRect().right > innerWidth + 1 && !a.closest('.hero,.cta'),
              )
              .map(
                (e) =>
                  e.className +
                  ' ' +
                  e.localName +
                  ' ' +
                  Math.round(e.getBoundingClientRect().right),
              )
              .join('|')
              .slice(0, 130) || 'overflow'
          )
        })
        if (overflow) problems.push([path, width, overflow])
      }
      {
        await resize(375)
        await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
        const axe = await page.evaluate(async () => {
          const res = await window.axe.run({
            runOnly: {
              type: 'tag',
              values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
            },
          })
          return res.violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary])
        })
        if (axe.length) problems.push([path, axe])
      }
    }
    console.log('Layout and axe', l, JSON.stringify(problems).slice(-2000))
    await resize(375)
    await page.route('https://wa.me/**', (r) => r.fulfill({ status: 204 }))
    for (const path of ['', '/contact']) {
      await visit('/' + l + path)
      const form = page.locator('.quickContact')
      assert.equal(await form.locator('input,textarea,select').count(), 4)
      const send = form.getByRole('button')
      const field = (name) => form.locator('[name=' + name + ']')
      await send.click()
      assert(await field('name').evaluate((el) => el.matches(':invalid')))
      await field('name').fill(l === 'en' ? 'Test User' : 'శ్రీ')
      await field('phone').fill('123')
      const message = 'జాతకం & Vastu?\nSlot #2'
      await field('message').fill(message)
      await send.click()
      assert(await field('phone').evaluate((el) => el.matches(':invalid')))
      await field('phone').fill('+91 98765 43210')
      await field('email').fill('invalid')
      await send.click()
      assert(await field('email').evaluate((el) => el.matches(':invalid')))
      await field('email').fill(path ? 'test+slot@example.org' : '')
      const [request] = await Promise.all([page.waitForRequest('https://wa.me/**'), send.click()])
      const url = new URL(request.url())
      assert.equal(url.pathname, '/916366888444')
      const draft = url.searchParams.get('text')
      assert(draft.includes(message) && draft.includes('+91 98765 43210'))
      assert.equal(draft.includes(l === 'en' ? 'Email:' : 'ఈమెయిల్:'), Boolean(path))
      if (path) assert(draft.includes('test+slot@example.org'))
    }
    await visit('/' + l + '/services/kundali')
    await page.locator('main a[href$="/book#kundali"]').click()
    await page.waitForFunction(
      () => document.querySelector('select[name=service]')?.selectedIndex === 2,
    )
    await visit('/' + l)
    assert.deepEqual(
      await page.locator('.readingCard h3').allTextContents(),
      l === 'te'
        ? [
            'ప్రేమ, వివాహం',
            'ఉద్యోగం',
            'వ్యాపారం',
            'ఇల్లు, వాస్తు',
            'కుటుంబ శాంతి',
            'గ్రహ దోష నివారణ',
            'బ్లాక్ మ్యాజిక్, దిష్టి భయం',
            'వాహన ప్రమాదాలు',
            'రియల్ ఎస్టేట్ సమస్యలు',
          ]
        : [
            'Love & Marriage',
            'Job & Career',
            'Business',
            'Home & Vastu',
            'Family Harmony',
            'Graha Dosha Nivarana',
            'Black Magic & Evil Eye',
            'Vehicle Accidents',
            'Real Estate Problems',
          ],
    )
    assert.match(
      await page.locator('.consultationDetails').innerText(),
      /Direct Consultation|ప్రత్యక్ష సంప్రదింపు/,
    )
    assert.deepEqual(
      await page
        .locator('main > *')
        .evaluateAll((els) =>
          els
            .filter(
              (x) =>
                x.tagName !== 'SCRIPT' &&
                x.matches(
                  '.hero,.concernGrid,.consultationVideo,.originalServices,.meetAstrologer,.spiritualBand,.homeRashi',
                ),
            )
            .map((x) => x.className.split(' ').filter((c) => !['wrap', 'blockpad'].includes(c))[0]),
        ),
      [
        'hero',
        'concernGrid',
        'consultationVideo',
        'originalServices',
        'meetAstrologer',
        'spiritualBand',
        'homeRashi',
      ],
    )
    assert.deepEqual(
      await page
        .locator('.readingCard a:first-child')
        .evaluateAll((links) => links.map((link) => link.pathname.split('/').at(-1))),
      [
        'relationships',
        'career',
        'business',
        'vastu',
        'family',
        'graha-dosha',
        'black-magic',
        'vehicle-accidents',
        'real-estate',
      ],
    )
    assert.equal(await page.locator('.aboutHighlight').count(), 1)
    assert.equal(await page.locator('.vedicStats').count(), 0)
    assert(
      await page.locator('.astrologerName').evaluateAll((nodes) =>
        nodes.every((el) => {
          const style = getComputedStyle(el)
          return style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.textDecorationLine === 'none'
        }),
      ),
    )
    assert.deepEqual(
      (await page.locator('.hero .actions a').allTextContents()).map((s) => s.trim()),
      l === 'en' ? ['Book Your Slot', 'Our Services'] : ['మీ స్లాట్ బుక్ చేయండి', 'మా సేవలు'],
    )
    assert.equal(await page.locator('video track[default]').getAttribute('srclang'), l)
    assert.match(await page.locator('.hero h1').innerText(), /Brundavana|బృందావన/)
    assert.match(await page.locator('.focusIntro').innerText(), /palmistry|అరచేతి/)
    assert.equal(await page.locator('.concernGrid a').count(), 10)
    await page.locator('.daily dd').first().waitFor()
    assert.equal(await page.locator('.daily dd').count(), 4)
    await page.locator('.navActions .menuButton').click()
    await page.locator('header dialog[open]').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('header dialog').waitFor({ state: 'hidden' })
    await page.locator('.navActions .menuButton').click()
    await page.locator('header dialog a[href="/' + l + '/book"]').click()
    await page.waitForURL('**/' + l + '/book')
    await page.locator('form button').click()
    await page.locator('form [role=alert]').first().waitFor()
    assert((await page.locator('form [role=alert]').count()) >= 4)
    await page.fill('[name=name]', 'Test Person')
    await page.fill('[name=phone]', '9876543210')
    await page.selectOption('[name=service]', { index: 2 })
    await page.fill('[name=date]', '2099-02-28')
    await page.fill('[name=time]', '13:23')
    await page.fill('[name=message]', 'A & B # తెలుగు')
    const [request] = await Promise.all([
      page.waitForRequest('https://wa.me/**'),
      page.locator('form button').click(),
    ])
    const draft = new URL(request.url())
    assert.equal(draft.pathname, '/916366888444')
    assert.doesNotMatch(draft.searchParams.get('text'), /₹499|రుసుము|consultation fee/i)
    assert(draft.searchParams.get('text').includes('A & B # తెలుగు'))
    for (const removed of [
      '/te/tools',
      '/te/blog',
      '/te/blog/vedic-astrology',
      '/en/blog',
      '/en/tools',
      '/te/panchangam/2000-01-01',
    ]) {
      assert.equal((await page.request.get(removed)).status(), 404, removed)
    }
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const expected = Array.from({ length: 7 }, (_, i) =>
      new Date(Date.parse(today) + i * 86400000).toISOString().slice(0, 10),
    )
    for (const date of ['2000-01-01', '2099-01-01']) {
      const res = await page.request.get('/api/panchangam?date=' + date)
      assert.match(res.headers()['cache-control'], /no-store/)
      assert.deepEqual(
        (await res.json()).days.map((d) => d.date),
        expected,
      )
    }
    await visit('/' + l + '/panchangam?date=2000-01-01')
    const buttons = page.locator('.calendarNav button')
    await buttons.first().waitFor()
    assert.deepEqual(
      await buttons.locator('time').evaluateAll((nodes) => nodes.map((el) => el.dateTime)),
      expected,
    )
    assert.equal(await page.locator('input[type=date]').count(), 0)
    assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true')
    const initial = await page.locator('.values').innerText()
    await buttons.last().click()
    assert.equal(await buttons.last().getAttribute('aria-pressed'), 'true')
    assert.notEqual(await page.locator('.values').innerText(), initial)
    await buttons.first().click()
    assert.equal(await page.locator('.values').innerText(), initial)
    await visit('/' + l + '/horoscope#pisces')
    await page.locator('.signs button[aria-pressed=true]').last().waitFor()
    await page.locator('.signs button').nth(7).click()
    await page.locator('.pills button').nth(2).click()
    assert.equal(await page.locator('.pills button').nth(2).getAttribute('aria-pressed'), 'true')
    await resize(1440)
    await visit('/' + l)
    await page.locator('.serviceMenu button').click()
    assert.equal(await page.locator('.flyout a').count(), 22)
    await page.keyboard.press('Escape')
    await page.locator('.faq button').first().click()
    assert.equal(await page.locator('.faq button').first().getAttribute('aria-expanded'), 'true')
    assert.equal(await page.locator('.welcome[open]').count(), 0)
    await visit('/')
    assert.equal(new URL(page.url()).pathname, '/en')
    await visit('/en/services/career?from=test')
    assert.equal(new URL(page.url()).pathname, '/en/services/career')
    assert.equal(new URL(page.url()).search, '?from=test')
    await page.locator('.language').click()
    await page.waitForURL('**/te/services/career?from=test')
    const response = await page.goto('/' + l + '/missing')
    console.log('404', l, response.status(), await page.locator('h1').allTextContents())
    assert.equal(response.status(), 404)
    console.log('Interactions passed', l)
  }
  assert.deepEqual(problems, [])
} finally {
  await browser.close()
}
