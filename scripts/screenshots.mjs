import fs from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173'
const OUT_DIR = path.resolve('docs/screens')

const VIEWPORTS = [
  { width: 412, height: 917 },
  { width: 360, height: 740 },
  { width: 768, height: 1024 },
  { width: 1366, height: 768 },
  { width: 1536, height: 730 },
  { width: 1917, height: 872 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
]

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true })
  const browser = await chromium.launch()
  const results = []

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: vp })
      const page = await context.newPage()

      // 1. Splash screen (/)
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(900) // allow 0.8s fade-in to finish
      await page.screenshot({
        path: path.join(OUT_DIR, `splash-${vp.width}x${vp.height}.png`),
      })

      // 2. Onboarding screen (/onboarding)
      await page.goto(`${BASE_URL}/onboarding`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(200)

      const metrics = await page.evaluate(() => {
        const doc = document.documentElement
        const hasScrollbar = doc.scrollHeight > doc.clientHeight
        const btn = Array.from(document.querySelectorAll('button')).find((b) =>
          b.textContent?.includes('Get started'),
        )
        const rect = btn ? btn.getBoundingClientRect() : null
        const buttonVisible = Boolean(
          rect &&
            rect.width > 0 &&
            rect.height > 0 &&
            rect.top >= 0 &&
            rect.bottom <= window.innerHeight &&
            rect.left >= 0 &&
            rect.right <= window.innerWidth,
        )
        return {
          hasScrollbar,
          scrollHeight: doc.scrollHeight,
          clientHeight: doc.clientHeight,
          buttonVisible,
          buttonBottom: rect ? Math.round(rect.bottom) : null,
        }
      })

      await page.screenshot({
        path: path.join(OUT_DIR, `onboarding-${vp.width}x${vp.height}.png`),
      })

      results.push({ viewport: `${vp.width}x${vp.height}`, ...metrics })
      await context.close()
    }
  } finally {
    await browser.close()
  }

  console.table(results)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
