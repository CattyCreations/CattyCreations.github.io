import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { renderPage } from '../.vite/prerender/entry-server.mjs'

const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
const storefront = {
  path: '/',
  title: 'Catty Creations | Personalised Gifts and Curated Finds',
  description: 'Shop personalised cups, tumblers, tote bags, thoughtful gift hampers and curated book finds from Catty Creations.',
  canonical: 'https://cattycreations.eu/',
}
const studio = {
  path: '/studio',
  title: 'Design Studio | Catty Creations',
  description: 'Create a custom mug wrap or tumbler design with stickers, text and your own SVG or PNG artwork. Download a transparent 300 DPI PNG.',
  canonical: 'https://cattycreations.eu/studio/',
}
const fulfillment = {
  path: '/fulfillment-services',
  title: 'Fulfillment Services | Catty Creations',
  description: 'Helping businesses based outside the EU sell to EU customers with manufacturing, packing, delivery, and legal representation for EU packaging EPR requirements, while keeping full brand control.',
  canonical: 'https://cattycreations.eu/fulfillment-services/',
}

for (const page of [storefront, studio, fulfillment]) {
  const markup = renderPage(page.path)
  const html = template
    .replace('<title>Catty Creations</title>', `<title>${page.title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${page.description}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${page.canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${page.title}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${page.description}" />`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)

  if (!html.includes(markup)) {
    throw new Error(`Failed to prerender ${page.path}: root element was not found in the HTML template.`)
  }

  const output = page.path === '/'
    ? new URL('../dist/index.html', import.meta.url)
    : new URL(`../dist${page.path}/index.html`, import.meta.url)
  if (page.path !== '/') await mkdir(new URL(`../dist${page.path}/`, import.meta.url), { recursive: true })
  await writeFile(output, html)
  console.log(`Prerendered ${page.path}`)
}
