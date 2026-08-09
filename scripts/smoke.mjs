import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'fs'

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const BASE = 'http://localhost:4173'
const routes = [
  { path: '/', name: 'landing' },
  { path: '/dashboard', name: 'dashboard' },
  { path: '/day/12', name: 'day12' },
]

mkdirSync('shots', { recursive: true })

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

let failures = 0

for (const { path, name } of routes) {
  const page = await browser.newPage()
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  const errors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push(String(err)))
  await page.goto(`${BASE}/#${path}`, { waitUntil: 'networkidle0', timeout: 60000 })
  await new Promise((r) => setTimeout(r, 2500))
  await page.screenshot({ path: `shots/${name}-390.png` })
  const scrollY = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (scrollY > 1) errors.push(`HORIZONTAL OVERFLOW: ${scrollY}px`)
  console.log(`[${name}] overflow=${scrollY}px errors=${errors.length}`)
  if (errors.length) {
    failures++
    errors.forEach((e) => console.log('   ERR:', e.slice(0, 300)))
  }
  await page.close()
}

const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto(`${BASE}/#/`, { waitUntil: 'networkidle0', timeout: 60000 })
await new Promise((r) => setTimeout(r, 2500))
await page.screenshot({ path: 'shots/landing-desktop.png' })
await page.close()

await browser.close()
console.log(failures === 0 ? 'ALL ROUTES OK' : `${failures} ROUTES HAD ERRORS`)
process.exit(failures === 0 ? 0 : 1)
