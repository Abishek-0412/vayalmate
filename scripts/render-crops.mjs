/**
 * Renders the 3D crops to transparent WebP cut-outs in src/assets/crops.
 * Needs the dev server, Playwright and ImageMagick:
 *   npm run dev -- --port 5199
 *   npx -p playwright node scripts/render-crops.mjs http://localhost:5199 [names to render, all by default]
 */
import { execFileSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir, tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const base = process.argv[2] ?? 'http://localhost:5173'
const { chromium } = createRequire(join(homedir(), 'package.json'))('playwright')
const out = fileURLToPath(new URL('../src/assets/crops/', import.meta.url))
const only = process.argv.slice(3)

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=gl-egl', '--ignore-gpu-blocklist'] })
const list = await browser.newPage()
await list.goto(`${base}/studio.html`)
await list.waitForFunction('window.plantNames')
const plants = await list.evaluate('window.plantNames')
await list.close()

// coconut.webp is the brown nut from plant-studio. The green one from the home page is coconut-whole.
const shots = [
  ...['maize', 'coconut', 'sunflower', 'tomato'].flatMap((crop) => [
    { query: `crop=${crop}&explode=0`, name: crop === 'coconut' ? 'coconut-whole' : crop, size: 1000 },
    { query: `crop=${crop}&explode=1`, name: `${crop}-apart`, size: 1000 },
  ]),
  ...plants.map((plant) => ({ query: `plant=${plant}`, name: plant, size: 800 })),
].filter(({ name }) => !only.length || only.includes(name))

async function render({ query, name, size }) {
  const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } })
  page.on('pageerror', (e) => console.error(name, e.message))
  await page.goto(`${base}/studio.html?${query}`)
  await page.waitForTimeout(4000)
  const png = join(tmpdir(), `agro-${name}.png`)
  await page.screenshot({ path: png, omitBackground: true })
  execFileSync('convert', [png, '-resize', `${size}x${size}`, '-quality', '86', join(out, `${name}.webp`)])
  rmSync(png)
  await page.close()
}

// Six at a time keeps the graphics card comfortable.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (shots.length) await render(shots.shift())
  }),
)
await browser.close()
