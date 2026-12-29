import assert from 'node:assert/strict'
import { chromium, devices, webkit } from 'playwright'
const baseURL = process.env.BASE_URL || 'http://localhost:3000'
const target = process.env.BROWSER || 'chrome'
const browser =
  target === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' })
const errors = []
const setup = async (device, blocked = false, reducedMotion = 'reduce') => {
  const page = await browser.newPage({
    ...(devices[device] || { viewport: { width: 1440, height: 940 } }),
    baseURL,
    reducedMotion,
  })
  page.setDefaultTimeout(35000)
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (e) => {
    if (e.type() === 'error' && /hydration|hydrated/.test(e.text()))
      errors.push(e.text().slice(0, 150))
  })
  await page.addInitScript((block) => {
    window.attempts = 0
    window.greetings = 0
    document.addEventListener(
      'play',
      (e) => {
        if (e.target.tagName === 'AUDIO') window.greetings++
      },
      true,
    )
    const original = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      if (this.tagName === 'AUDIO') {
        window.splashAtPlay = !!document.querySelector('.welcome[open]')
        window.attempts++
        if (block && window.attempts === 1)
          return Promise.reject(new DOMException('Test blocked autoplay', 'NotAllowedError'))
      }
      return original.call(this)
    }
  }, blocked)
  return page
}
const waitAudio = async (page, playing) =>
  page.waitForFunction((p) => document.querySelector('audio').paused !== p, playing)
try {
  const device = target === 'webkit' ? 'iPhone 13' : 'Pixel 5'
  const intro = await setup(device, true, 'no-preference')
  await intro.goto('/en', { waitUntil: 'domcontentloaded' })
  await intro.waitForFunction(() => window.attempts === 1)
  assert(await intro.evaluate(() => window.splashAtPlay))
  assert.equal(await intro.locator('.hero audio, .welcomeAudio, .voicePlay').count(), 0)
  await intro.locator('.welcome .startGreeting').waitFor()
  await intro.locator('.welcome .startGreeting').evaluate((el) => {
    const r = el.getBoundingClientRect()
    if (r.top < 0 || r.bottom > innerHeight) throw new Error('Sound button outside splash')
  })
  await intro.touchscreen.tap(150, 240)
  await waitAudio(intro, true)
  await intro.locator('.welcome').waitFor({ state: 'hidden' })
  assert(await intro.locator('audio').evaluate((a) => !a.paused && a.currentTime > 0))
  await intro.locator('.stopGreeting').tap()
  await waitAudio(intro, false)
  await intro.locator('.hero h1').tap()
  assert.equal(await intro.evaluate(() => window.attempts), 2)
  await intro.evaluate(() => sessionStorage.setItem('pitam-welcome', 'seen'))
  await intro.reload({ waitUntil: 'domcontentloaded' })
  await intro.locator('.welcome .startGreeting').waitFor()
  assert(await intro.evaluate(() => window.splashAtPlay))
  const prompt = await intro.locator('.welcome .startGreeting').boundingBox()
  await intro.touchscreen.tap(prompt.x + prompt.width / 2, prompt.y + prompt.height / 2)
  await waitAudio(intro, true)
  await intro.locator('.welcome').waitFor({ state: 'hidden' })
  assert.equal(await intro.evaluate(() => window.greetings), 1)
  await intro.close()

  const page = await setup(device, true)
  await page.goto('/te', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => window.attempts === 1)
  assert(await page.evaluate(() => window.splashAtPlay))
  assert.equal(
    await page.locator('.welcome').evaluate((el) => getComputedStyle(el).animationName),
    'none',
  )
  await page.locator('.greetingControl.startGreeting').waitFor()
  await page.locator('.greetingControl.startGreeting').tap()
  await waitAudio(page, true)
  await page.locator('.soundControl').tap()
  await waitAudio(page, false)
  await page.waitForFunction(() => !document.querySelector('video').muted)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => window.attempts === 1)
  await page.goto('/en')
  console.log(device, 'splash timing, blocked fallback, stop, interview handoff and reload passed')
  for (const [width, height] of [
    [320, 568],
    [320, 940],
    [390, 844],
    [768, 844],
    [1440, 844],
  ]) {
    await page.setViewportSize({ width, height })
    const grid = page.locator('.concernGrid')
    assert.equal(
      await grid.evaluate((g) => getComputedStyle(g).gridTemplateColumns.split(' ').length),
      width < 601 ? 2 : 3,
    )
    assert.equal(await grid.locator('a').count(), 10)
    assert.equal(await grid.locator('a').last().innerText(), 'Graha Dosha Nivarana')
  }
  await page.setViewportSize({ width: 390, height: 844 })
  for (const lang of ['en', 'te']) {
    await page.goto('/' + lang)
    await page.setViewportSize({ width: 320, height: 568 })
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.welcome').waitFor({ state: 'hidden' })
    const booking = page.locator('.hero .actions')
    assert(
      await booking.evaluate((row) => {
        const buttons = [...row.querySelectorAll('a')].map((link) => link.getBoundingClientRect())
        return (
          buttons.every(
            (rect) =>
              rect.height >= 44 &&
              rect.bottom <= document.querySelector('.bottom').getBoundingClientRect().top,
          ) && buttons[0].right <= buttons[1].left
        )
      }),
      lang + ' hero actions should fit above the sticky contact bar',
    )
    await page.setViewportSize({ width: 390, height: 844 })
    for (const selector of ['.hero', '.meetAstrologer']) {
      const portrait = page.locator(selector + ' .portraitOpen')
      await portrait.scrollIntoViewIfNeeded()
      const photo = await portrait.locator('img').boundingBox()
      assert(photo.width >= 250 && Math.abs(photo.height - (photo.width * 1026) / 720) < 1)
      await portrait.tap()
      const viewer = page.locator('.portraitViewer[open]')
      await viewer.locator('img').evaluate((img) => img.decode())
      const enlarged = await viewer.locator('img').boundingBox()
      assert(enlarged.width > photo.width && enlarged.width <= 390 && enlarged.height <= 844)
      await viewer.locator('button').tap()
      await viewer.waitFor({ state: 'hidden' })
    }
    const links = await page
      .locator('.concernGrid a')
      .evaluateAll((as) => as.map((a) => [a.pathname, a.innerText]))
    for (const [path, title] of links) {
      await page.goto(path)
      assert.equal(await page.locator('h1').textContent(), title)
      assert.equal(await page.locator('.serviceTopics li').count(), 6)
      assert(
        await page.locator('.serviceFrame img').evaluate(async (img) => {
          await img.decode()
          return img.naturalWidth > 0
        }),
      )
      const href = new URL(
        await page.locator('main .split a[href^="https://wa.me"]').getAttribute('href'),
      )
      assert(href.searchParams.get('text').includes(title))
      assert.equal(
        await page.locator('main .split a[href^="tel:"]').getAttribute('href'),
        'tel:+916366888444',
      )
      assert.equal(
        await page.locator('.serviceTopics + a').getAttribute('href'),
        '/' + lang + '/book#' + path.split('/').at(-1),
      )
    }
  }
  console.log(device, 'service pages passed')
  await page.goto('/en')
  await page.locator('.welcome').waitFor({ state: 'hidden' })
  const gallery = page.locator('.spiritualRail')
  await gallery.scrollIntoViewIfNeeded()
  const cards = gallery.locator('.spiritualSet').first().locator('a')
  assert.equal(await cards.count(), 10)
  const services = await cards.evaluateAll((links) =>
    links.map((a) => [a.pathname, a.querySelector('.spiritualTitle').textContent]),
  )
  assert.equal(new Set(services.map(([path]) => path)).size, 10)
  assert.match(
    await page.locator('.hero .portraitOpen img').getAttribute('src'),
    /siddhanti-throne/,
  )
  assert.match(
    await page.locator('.meetAstrologer .portraitOpen img').getAttribute('src'),
    /siddhanti-temple/,
  )
  assert.equal(
    await page.locator('.railTools button').nth(1).getAttribute('aria-label'),
    'Resume scrolling',
  )
  await page.locator('.railTools button').first().click()
  await page.waitForTimeout(200)
  await page.locator('.railTools button').nth(1).click()
  await page.waitForTimeout(1950)
  const left = await gallery.evaluate((el) => el.scrollLeft)
  await page.waitForTimeout(600)
  assert.notEqual(await gallery.evaluate((el) => el.scrollLeft), left)
  await page.locator('.railTools button').nth(1).click()
  const paused = await gallery.evaluate((el) => el.scrollLeft)
  await page.waitForTimeout(300)
  assert.equal(await gallery.evaluate((el) => el.scrollLeft), paused)
  await cards.first().click()
  await page.waitForURL('**' + services[0][0])
  for (const [path, title] of services) {
    if (path !== services[0][0]) await page.goto(path, { waitUntil: 'domcontentloaded' })
    assert.equal(await page.locator('h1').textContent(), title)
    const detail = page.locator('.spiritualDetail')
    const points = await detail.locator('li').count()
    assert(points >= 3 && points <= 5)
    await detail.locator('img').evaluate((img) => img.decode())
    const enquiry = new URL(await detail.locator('a[href^="https://wa.me"]').getAttribute('href'))
    assert(enquiry.searchParams.get('text').includes(title))
    assert.equal(await detail.locator('a[href^="tel:"]').getAttribute('href'), 'tel:+916366888444')
    assert.match(await detail.locator('.serviceTopics + a').getAttribute('href'), /^\/en\/book#/)
  }
  await page.close()
  console.log(
    device,
    'portrait swap, ten spiritual service pages, carousel and booking links passed',
  )
  const natural = await setup(device, false, 'no-preference')
  await natural.goto('/en', { waitUntil: 'domcontentloaded' })
  await natural.waitForFunction(() => window.attempts === 1)
  assert(await natural.evaluate(() => window.splashAtPlay))
  await natural.waitForTimeout(500)
  console.log(
    'First load',
    await natural
      .locator('audio')
      .evaluate((a) => [a.currentSrc, a.duration, a.paused ? 'browser blocked' : 'playing']),
  )
  if (await natural.locator('audio').evaluate((a) => a.paused))
    await natural.touchscreen.tap(150, 240)
  await waitAudio(natural, true)
  await natural.close()
  const visit = await setup(device)
  await visit.goto('/en/about', { waitUntil: 'load' })
  await visit.waitForFunction(() => window.attempts === 1)
  await visit.locator('header .brand').first().tap()
  await visit.waitForTimeout(350)
  console.log(
    'After internal navigation',
    await visit.locator('audio').evaluate((a) => (a.paused ? 'blocked' : 'playing')),
  )
  await visit.locator('.hero .actions a').last().tap()
  await visit.waitForURL('**/en/services')
  await visit.locator('header .brand').first().tap()
  await visit.locator('.hero h1').waitFor()
  assert.equal(await visit.evaluate(() => window.greetings), 1)
  assert.deepEqual(errors, [])
  console.log('Navigation and hydration passed')
} finally {
  await browser.close()
}
