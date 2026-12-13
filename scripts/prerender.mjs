import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { renderPage } from '../.vite/prerender/entry-server.mjs'

const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
const soldOutProductIds = new Set([8, 11])
const storefrontProducts = [
  [8, 'Gift Hamper', '€49.90', 'A festive reading hamper with a Secret Book, accessories, a tote and a candle.', 'Gift Hampers', '/images/products/gift-hamper.jpeg'],
  [18, 'Santa Dog Cup', '€16.90', 'A festive personalized cup with cheerful Christmas dogs, a gift idea for Berlin shoppers.', 'Cups', '/images/products/WhatsApp Image 2026-12-07 at 8.35.55 PM (2).jpeg'],
  [19, 'Cute Cat Cup', '€16.90', 'A festive personalized mug with playful Christmas cats, a gift idea for Berlin shoppers.', 'Cups', '/images/products/WhatsApp Image 2026-12-07 at 8.35.55 PM (1).jpeg'],
  [20, 'Hello Winter Cup', '€16.90', 'A cozy personalized mug with Hello Winter lettering and snowy details, a gift idea for Berlin shoppers.', 'Cups', '/images/products/WhatsApp Image 2026-12-07 at 8.35.55 PM.jpeg'],
  [17, 'Cute Christmas Dog Tumbler', '€21.90', 'A festive glass tumbler featuring an adorable Christmas dog design.', 'Tumblers', '/images/products/WhatsApp Image 2026-12-07 at 8.26.54 PM (1).jpeg'],
  [12, 'Christmas Santa Tumbler', '€19.90', 'A festive glass tumbler decorated with cheerful Santa and Christmas details.', 'Tumblers', '/images/products/christmas-edition-tumbler.jpeg'],
  [13, 'Cute Christmas Cat Tumbler', '€21.90', 'A cheerful glass tumbler featuring adorable black cats in festive Christmas outfits.', 'Tumblers', '/images/products/cute-christmas-cat-tumbler.jpeg'],
  [14, 'Hello Winter Tumbler', '€19.90', 'A cozy glass tumbler decorated with snowy blue winter accessories and Hello Winter lettering.', 'Tumblers', '/images/products/hello-winter-tumbler-design.jpeg'],
  [15, 'Christmas Cookie Tumbler', '€19.90', 'A festive glass tumbler decorated with Christmas cookies, trees, stars and Merry Christmas lettering.', 'Tumblers', '/images/products/christmas-cookie-tumbler.jpeg'],
  [16, 'Christmas Charm Tumbler', '€19.90', 'A festive glass tumbler decorated with Santa, gingerbread, stockings, gifts and Merry Christmas lettering.', 'Tumblers', '/images/products/christmas-charm-tumbler.jpeg'],
  [5, 'Tote Bag', '€12.00', 'A practical tote bag for carrying everyday essentials.', 'Tote Bags', '/images/products/tote-bag.jpeg'],
  [11, 'Christmas Hamper', '€49.90', 'A festive Secret Book gift set with reading accessories, a glass tumbler and straw, straw cleaner, coaster, tote bag and candle.', 'Gift Hampers', '/images/products/christmas-hamper-new.jpeg'],
  [10, 'Mystery Book Pack', '€18.50', 'A paired collection of poetry and classic literature, curated as a thoughtful reading gift.', 'Mystery Books', '/images/products/mystery-book-pack.jpeg'],
]

const storefrontSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'Store'],
      '@id': 'https://cattycreations.eu/#business',
      name: 'Catty Creations',
      url: 'https://cattycreations.eu/',
      description: 'Personalized mugs Berlin and Personalisierte Tassen Berlin, with gift ideas and local delivery options.',
      email: 'contact@cattycreations.eu',
      currenciesAccepted: 'EUR',
      paymentAccepted: 'Credit Card',
      priceRange: '€',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Berlin',
        addressRegion: 'Berlin',
        addressCountry: 'DE',
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Berlin',
      },
      knowsLanguage: ['en', 'de'],
    },
    ...storefrontProducts.map(([id, name, price, description, category, image]) => ({
      '@type': 'Product',
      '@id': `https://cattycreations.eu/#product-${id}`,
      name,
      description,
      category,
      sku: `CATTY-${id}`,
      url: `https://cattycreations.eu/#product-${id}`,
      image: encodeURI(`https://cattycreations.eu${image}`),
      brand: {
        '@type': 'Brand',
        name: 'Catty Creations',
      },
      offers: {
        '@type': 'Offer',
        url: `https://cattycreations.eu/#product-${id}`,
        priceCurrency: 'EUR',
        price: price.replace(/[^\d.,]/g, '').replace(',', '.'),
        availability: soldOutProductIds.has(id)
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@type': 'Organization',
          name: 'Catty Creations',
        },
      },
    })),
  ],
}
const storefront = {
  path: '/',
  title: 'Personalized Mugs Berlin | Catty Creations',
  description: 'Personalized mugs Berlin, photo mug printing and gift ideas. Personalisierte Tassen Berlin, Fototasse bedrucken Berlin and Geschenkideen Berlin.',
  canonical: 'https://cattycreations.eu/',
  schema: storefrontSchema,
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
    .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${page.description}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${page.canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${page.title}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${page.description}" />`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
    .replace(
      '</head>',
      page.schema
        ? `<script type="application/ld+json">${JSON.stringify(page.schema)}</script>\n  </head>`
        : '</head>'
    )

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
