import puppeteer from 'puppeteer-core'

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const BASE = 'http://localhost:4173'

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

let failures = 0
const report = (ok, msg) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${msg}`)
  if (!ok) failures++
}

const clickText = (page, text) =>
  page.evaluate((t) => {
    const el = [...document.querySelectorAll('button, a')].find((b) => b.textContent.includes(t))
    if (!el) return false
    el.click()
    return true
  }, text)

const typeInput = (page, index, value) =>
  page.evaluate(
    (i, v) => {
      const el = document.querySelectorAll('input[type="url"]')[i]
      if (!el) return false
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
      setter.call(el, v)
      el.dispatchEvent(new Event('input', { bubbles: true }))
      return true
    },
    index,
    value
  )

const page = await browser.newPage()
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 })
const errors = []
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
page.on('pageerror', (e) => errors.push(String(e)))

// ---------- LANDING ----------
await page.goto(`${BASE}/#/`, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 2200))
const landing = await page.evaluate(() => {
  const canvas = document.querySelector('canvas')
  const gl = canvas ? canvas.getContext('webgl2') || canvas.getContext('webgl') : null
  const heroH = document.querySelector('h1')
  const minFont = () => {
    const all = [...document.querySelectorAll('body *')].filter((e) => getComputedStyle(e).display !== 'none')
    return Math.min(...all.map((e) => parseFloat(getComputedStyle(e).fontSize)).filter((v) => !isNaN(v)))
  }
  const btns = [...document.querySelectorAll('a, button')].filter((b) => b.offsetParent !== null)
  const smallTargets = btns.filter((b) => {
    const r = b.getBoundingClientRect()
    return r.width > 0 && (r.width < 32 || r.height < 32)
  }).length
  return {
    webgl: !!gl,
    canvasCount: document.querySelectorAll('canvas').length,
    h1: heroH ? heroH.textContent.replace(/\s+/g, ' ').trim().slice(0, 60) : null,
    minFont: minFont(),
    smallTargets,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }
})
report(landing.webgl, 'landing: 3D WebGL canvas rendered (not CSS fallback)')
report(landing.canvasCount >= 1, `landing: canvas count = ${landing.canvasCount}`)
report(landing.h1?.includes('60 DAYS'), `landing: hero headline present: "${landing.h1}"`)
report(landing.minFont >= 11, `landing: min visible font = ${landing.minFont}px`)
report(landing.smallTargets === 0, `landing: small tap targets = ${landing.smallTargets}`)
report(landing.overflow === 0, `landing: overflow = ${landing.overflow}px`)

const sectionIds = await page.evaluate(() =>
  ['problem', 'arc', 'how', 'tracks', 'proof'].map((id) => ({ id, exists: !!document.getElementById(id) }))
)
report(sectionIds.every((s) => s.exists), `landing: sections exist: ${sectionIds.map((s) => `${s.id}=${s.exists}`).join(', ')}`)

// ---------- DASHBOARD ----------
await page.goto(`${BASE}/#/dashboard`, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 2200))
const dash = await page.evaluate(() => {
  const texts = document.body.textContent
  const nodes = document.querySelectorAll('#arc span[aria-label]')
  return {
    hasGreeting: /GOOD EVENING, VIJAY/i.test(texts),
    hasDay12: /DAY 12/.test(texts),
    hasStreak: /12 DAY STREAK/.test(texts),
    hasMission: /Today's mission/i.test(texts),
    hasMilestones: /First Flame/.test(texts) && /Finisher/.test(texts),
    hasStanding: /Top 18%/.test(texts),
    hasRecovery: /momentum matters more than perfection/i.test(texts),
    arcNodes: nodes.length,
    bottomNav: /Overview/.test(texts) && /Mission/.test(texts),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }
})
report(dash.hasGreeting, 'dashboard: greeting present')
report(dash.hasDay12, 'dashboard: DAY 12 / 60 present')
report(dash.hasStreak, 'dashboard: streak chip present')
report(dash.hasMission, 'dashboard: mission card present')
report(dash.hasMilestones, 'dashboard: milestones present')
report(dash.hasStanding, 'dashboard: standing present')
report(dash.hasRecovery, 'dashboard: momentum recovery present')
report(dash.arcNodes === 60, `dashboard: 60-day arc nodes = ${dash.arcNodes}`)
report(dash.bottomNav, 'dashboard: bottom nav present')
report(dash.overflow === 0, `dashboard: overflow = ${dash.overflow}px`)

// recovery demo interaction
report(await clickText(page, 'Preview a missed day'), 'recovery: preview button found')
await new Promise((r) => setTimeout(r, 400))
report(await page.evaluate(() => /Momentum paused/.test(document.body.textContent)), 'recovery: missed-day state shows "Momentum paused"')
report(await clickText(page, 'Start Recovery Mission'), 'recovery: start mission button found')
await new Promise((r) => setTimeout(r, 400))
const taskCount = await page.evaluate(() => document.querySelectorAll('#recovery button').length)
for (let i = 0; i < taskCount; i++) {
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll('#recovery button')]
    const b = btns.find((x) => (x.textContent.includes('Refactor') || x.textContent.includes('README')) && !x.getAttribute('data-c'))
    if (b) {
      b.setAttribute('data-c', '1')
      b.click()
    }
  })
  await new Promise((r) => setTimeout(r, 150))
}
await clickText(page, 'Complete Recovery')
await new Promise((r) => setTimeout(r, 500))
report(await page.evaluate(() => /Streak saved/.test(document.body.textContent)), 'recovery: completion state shows "Streak saved"')

// ---------- DAY 12 ----------
await page.goto(`${BASE}/#/day/12`, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 2200))
const day = await page.evaluate(() => ({
  title: /Semantic Search API/.test(document.body.textContent),
  goal: /embedding/.test(document.body.textContent),
  build: /embedding pipeline/.test(document.body.textContent) && /ranked results/.test(document.body.textContent),
  ship: /Ship checklist/i.test(document.body.textContent),
  proof: /Prove you shipped/i.test(document.body.textContent),
  orb: document.querySelectorAll('canvas').length,
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
}))
report(day.title, 'day12: mission title present')
report(day.goal, 'day12: today\'s goal present')
report(day.build, 'day12: build checklist present')
report(day.ship, 'day12: ship checklist present')
report(day.proof, 'day12: proof submission present')
report(day.orb >= 1, 'day12: 3D canvas present')
report(day.overflow === 0, `day12: overflow = ${day.overflow}px`)

report(await clickText(page, 'Create an embedding pipeline'), 'day12: checklist item found')
await new Promise((r) => setTimeout(r, 200))
report(await page.evaluate(() => /1 \/ 5/.test(document.body.textContent)), 'day12: checklist progress updates to 1/5')

// ---------- PROOF SUBMISSION FLOW ----------
report(await typeInput(page, 0, 'https://github.com/vijay/semantic-search'), 'proof: github input typed')
await clickText(page, 'Verify GitHub')
await new Promise((r) => setTimeout(r, 1700))
report(await page.evaluate(() => /VERIFIED/.test(document.body.textContent)), 'proof: GitHub verified state')
report(await typeInput(page, 1, 'https://linkedin.com/posts/vijay/day12'), 'proof: linkedin input typed')
await clickText(page, 'Verify LinkedIn')
await new Promise((r) => setTimeout(r, 1700))
await new Promise((r) => setTimeout(r, 900))
report(await page.evaluate(() => /DAY 12 SHIPPED/.test(document.body.textContent)), 'completion: "DAY 12 SHIPPED" appears')
report(await page.evaluate(() => /View Tomorrow's Mission/.test(document.body.textContent)), 'completion: CTA to tomorrow present')
report(await page.evaluate(() => /12\s*\u2192/.test(document.body.textContent)), 'completion: streak 12 → 13 animation rendered')

// ---------- EDGE CASE: /day/1 ----------
await page.goto(`${BASE}/#/day/1`, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 1500))
report(
  await page.evaluate(() => /Every streak starts with one build/.test(document.body.textContent)),
  'day1: first-day edge state present'
)

// ---------- DESKTOP ----------
await page.setViewport({ width: 1440, height: 900 })
await page.goto(`${BASE}/#/`, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 1800))
const desk = await page.evaluate(() => ({
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  navVisible: !!document.querySelector('nav a'),
}))
report(desk.overflow === 0, `desktop: overflow = ${desk.overflow}px`)
report(desk.navVisible, 'desktop: navbar links visible')

report(errors.length === 0, `console/page errors = ${errors.length}`)
errors.slice(0, 5).forEach((e) => console.log('  ERR:', e.slice(0, 200)))

await browser.close()
console.log(failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECKS FAILED`)
process.exit(failures === 0 ? 0 : 1)
