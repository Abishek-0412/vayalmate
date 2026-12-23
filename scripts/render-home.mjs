/**
 * Renders the map and soil pictures for the home page into src/assets/home.
 * Needs the dev server, Playwright and ImageMagick: node scripts/render-home.mjs http://localhost:5199
 * The map is @svg-maps/india by Victor Cazanave, CC BY 4.0, recoloured.
 */
import { execFileSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import india from '@svg-maps/india'

const base = process.argv[2] ?? 'http://localhost:5173'
const { chromium } = createRequire(join(homedir(), 'package.json'))('playwright')
const out = fileURLToPath(new URL('../src/assets/home/', import.meta.url))
const south = ['tn', 'kl', 'ka', 'ap', 'tg', 'py']
const paths = india.locations.map(({ id, path }) => `<path d="${path}" fill="${south.includes(id) ? '#ffb21a' : '#f7fbf7'}" stroke="#0b4a26" stroke-width="1"/>`)

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=gl-egl', '--ignore-gpu-blocklist'] })
async function shoot(name, width, height, open) {
  const page = await browser.newPage({ viewport: { width, height } })
  await open(page)
  const png = join(tmpdir(), `home-${name}.png`)
  await page.screenshot({ path: png, omitBackground: true })
  execFileSync('convert', [png, '-trim', '+repage', '-resize', 'x760>', '-quality', '86', join(out, `${name}.webp`)])
  rmSync(png)
}
await Promise.all([
  shoot('india', 918, 1044, (page) => page.setContent(`<body style="margin:0"><svg viewBox="${india.viewBox}" width="918">${paths.join('')}</svg>`)),
  ...['red', 'black', 'laterite'].map((soil) =>
    shoot(`soil-${soil}`, 900, 1100, async (page) => {
      await page.goto(`${base}/studio.html?soil=${soil}`)
      await page.waitForTimeout(3500)
    }),
  ),
])
await browser.close()
