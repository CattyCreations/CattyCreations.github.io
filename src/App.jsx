import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { addCartItem as addItemToCart } from './cart.mjs'
import FallingStars from './FallingStars'

const mugPhoto = 'https://i.etsystatic.com/9936032/r/il/a4f002/1663338967/il_570xN.1663338967_fhmr.jpg'
const coffeeMugPhoto = 'https://live.staticflickr.com/65535/33766651878_638c5c9699_b.jpg'
const totePhoto = 'https://live.staticflickr.com/7363/13240078724_7d5a4b49ae_b.jpg'
const hamperPhoto = 'https://live.staticflickr.com/65535/51616744162_979e6b8be9_b.jpg'
const giftBoxPhoto = 'https://live.staticflickr.com/5300/5473213508_350de4664c.jpg'
const teaHamperPhoto = 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg4ODg0MTktaW1hZ2Uta3d5bzk5Z3guanBn.jpg'
const bookCoffeePhoto = 'https://live.staticflickr.com/8543/29183443693_b793d66aa8_b.jpg'
const bookTeaPhoto = 'https://live.staticflickr.com/1727/41528789245_0b1030f12a_b.jpg'
const logoPhoto = '/images/brand/catty-creations-logo.jpeg'
const newChristmasHamperPhoto = '/images/products/christmas-hamper-new.jpeg'
const giftHamperPhoto = '/images/products/gift-hamper.jpeg'
const mysteryBookBundlePhoto = '/images/products/mystery-book-pack.jpeg'
const cuteChristmasDogPhoto = '/images/products/WhatsApp Image 2026-12-07 at 8.26.54 PM (1).jpeg'
const cuteChristmasDogDesignPhoto = '/images/products/WhatsApp Image 2026-12-07 at 8.26.54 PM.jpeg'
const santaDogCupPhoto = '/images/products/WhatsApp Image 2026-12-07 at 8.35.55 PM (2).jpeg'
const catCupPhoto = '/images/products/WhatsApp Image 2026-12-07 at 8.35.55 PM (1).jpeg'
const helloWinterCupPhoto = '/images/products/WhatsApp Image 2026-12-07 at 8.35.55 PM.jpeg'
const personalisedCoupleMugPhoto = '/images/products/personalised-couple-mug.jpeg'
const personalisedCoupleToteBagPhoto = '/images/products/personalised-couple-tote-bag.jpeg'
const personalisedCoupleTumblerPhoto = '/images/products/personalised-couple-tumbler.jpeg'
const tumblersCategoryPhoto = cuteChristmasDogPhoto
const cupsCategoryPhoto = santaDogCupPhoto
const toteCategoryPhoto = '/images/products/tote-bag.jpeg'
const toteBagSantaDogPhoto = '/images/products/tote-bag-santa-dog.jpeg'
const toteBagHollyCatPhoto = '/images/products/tote-bag-holly-cat.jpeg'
const toteBagHelloWinterPhoto = '/images/products/tote-bag-hello-winter.jpeg'
const toteBagMerryChristmasPhoto = '/images/products/tote-bag-merry-christmas.jpeg'
const christmasEditionTumblerPhoto = '/images/products/christmas-edition-tumbler.jpeg'
const christmasEditionTumblerDesignPhoto = '/images/products/christmas-edition-tumbler-design.jpeg'
const cuteChristmasCatTumblerPhoto = '/images/products/cute-christmas-cat-tumbler.jpeg'
const cuteChristmasCatTumblerDesignPhoto = '/images/products/cute-christmas-cat-tumbler-design.jpeg'
const helloWinterTumblerPhoto = '/images/products/hello-winter-tumbler-design.jpeg'
const helloWinterTumblerDesignPhoto = '/images/products/hello-winter-tumbler.jpeg'
const christmasCookieTumblerPhoto = '/images/products/christmas-cookie-tumbler.jpeg'
const christmasCookieTumblerDesignPhoto = '/images/products/christmas-cookie-tumbler-design.jpeg'
const christmasCharmTumblerPhoto = '/images/products/christmas-charm-tumbler.jpeg'
const christmasCharmTumblerDesignPhoto = '/images/products/christmas-charm-tumbler-design.jpeg'

const categories = [
  { name: 'Cups', count: '4 designs', image: cupsCategoryPhoto },
  { name: 'Tumblers', count: '7 designs', image: tumblersCategoryPhoto },
  { name: 'Tote Bags', count: '6 designs', image: toteCategoryPhoto },
  { name: 'Gift Hampers', count: '2 bundles', image: giftHamperPhoto },
  { name: 'Mystery Books', count: '1 title', image: mysteryBookBundlePhoto },
]

const products = [
  {
    id: 8,
    name: 'Gift Hamper',
    price: '€49.90',
    tag: 'Best seller',
    category: 'Gift Hampers',
    image: giftHamperPhoto,
    description: 'A festive reading hamper with a Secret Book, accessories, a tote and a candle.',
    soldOut: true,
    asksGenre: true,
    asksLanguage: true,
    bestseller: true,
  },
  {
    id: 18,
    name: 'Santa Dog Cup',
    price: '€16.90',
    tag: 'Christmas Edition',
    category: 'Cups',
    image: santaDogCupPhoto,
    description: 'A festive personalized cup with cheerful Christmas dogs, a gift idea for Berlin shoppers.',
    material: 'Premium Porcelain',
  },
  {
    id: 19,
    name: 'Cute Cat Cup',
    price: '€16.90',
    tag: 'Christmas Edition',
    category: 'Cups',
    image: catCupPhoto,
    description: 'A festive personalized mug with playful Christmas cats, a gift idea for Berlin shoppers.',
    material: 'Premium Porcelain',
  },
  {
    id: 20,
    name: 'Hello Winter Cup',
    price: '€16.90',
    tag: 'Winter Edition',
    category: 'Cups',
    image: helloWinterCupPhoto,
    description: 'A cozy personalized mug with Hello Winter lettering and snowy details, a gift idea for Berlin shoppers.',
    material: 'Premium Porcelain',
  },
  {
    id: 25,
    name: 'Personalised Couple Mug',
    price: '€24.90',
    category: 'Cups',
    image: personalisedCoupleMugPhoto,
    description: 'A custom couple mug personalised with your photo.',
    material: 'Premium Porcelain',
    personalisation: ['photo', 'photoStyle'],
    featured: true,
  },
  {
    id: 17,
    name: 'Cute Christmas Dog Tumbler',
    price: '€21.90',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: cuteChristmasDogPhoto,
    gallery: [{
      src: cuteChristmasDogDesignPhoto,
      alt: 'Cute Christmas dog tumbler design sheet',
    }],
    description: 'A festive glass tumbler featuring an adorable Christmas dog design.',
    material: 'Glass',
  },
  {
    id: 12,
    name: 'Christmas Santa Tumbler',
    price: '€19.90',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: christmasEditionTumblerPhoto,
    gallery: [{
      src: christmasEditionTumblerDesignPhoto,
      alt: 'Close-up of the Christmas Santa tumbler design sheet',
    }],
    description: 'A festive glass tumbler decorated with cheerful Santa and Christmas details.',
    material: 'Glass',
  },
  {
    id: 13,
    name: 'Cute Christmas Cat Tumbler',
    price: '€21.90',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: cuteChristmasCatTumblerPhoto,
    gallery: [{
      src: cuteChristmasCatTumblerDesignPhoto,
      alt: 'Cute Christmas cat tumbler design sheet',
    }],
    description: 'A cheerful glass tumbler featuring adorable black cats in festive Christmas outfits.',
    material: 'Glass',
  },
  {
    id: 14,
    name: 'Hello Winter Tumbler',
    price: '€19.90',
    tag: 'Winter Edition',
    category: 'Tumblers',
    image: helloWinterTumblerPhoto,
    gallery: [{
      src: helloWinterTumblerDesignPhoto,
      alt: 'Hello Winter tumbler design sheet',
    }],
    description: 'A cozy glass tumbler decorated with snowy blue winter accessories and Hello Winter lettering.',
    material: 'Glass',
  },
  {
    id: 15,
    name: 'Christmas Cookie Tumbler',
    price: '€19.90',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: christmasCookieTumblerPhoto,
    gallery: [{
      src: christmasCookieTumblerDesignPhoto,
      alt: 'Christmas cookie tumbler design sheet',
    }],
    description: 'A festive glass tumbler decorated with Christmas cookies, trees, stars and Merry Christmas lettering.',
    material: 'Glass',
  },
  {
    id: 16,
    name: 'Christmas Charm Tumbler',
    price: '€19.90',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: christmasCharmTumblerPhoto,
    gallery: [{
      src: christmasCharmTumblerDesignPhoto,
      alt: 'Christmas charm tumbler design sheet',
    }],
    description: 'A festive glass tumbler decorated with Santa, gingerbread, stockings, gifts and Merry Christmas lettering.',
    material: 'Glass',
  },
  {
    id: 27,
    name: 'Personalised Couple Tumbler',
    price: '€24.90',
    category: 'Tumblers',
    image: personalisedCoupleTumblerPhoto,
    description: 'A custom couple tumbler personalised with your photo.',
    material: 'Glass',
    personalisation: ['photo', 'photoStyle'],
    featured: true,
  },
  {
    id: 5,
    name: 'Wonderful Tote Bag',
    price: '€12.00',
    category: 'Tote Bags',
    image: toteCategoryPhoto,
    description: 'A practical tote bag for carrying everyday essentials.',
    bestseller: true,
  },
  {
    id: 21,
    name: 'Santa Dog Tote Bag',
    price: '€12.00',
    category: 'Tote Bags',
    image: toteBagSantaDogPhoto,
    description: 'A practical tote bag with a festive Santa dog design.',
  },
  {
    id: 22,
    name: 'Holly Cat Tote Bag',
    price: '€12.00',
    category: 'Tote Bags',
    image: toteBagHollyCatPhoto,
    description: 'A practical tote bag with a festive holly cat design.',
  },
  {
    id: 23,
    name: 'Hello Winter Tote Bag',
    price: '€12.00',
    category: 'Tote Bags',
    image: toteBagHelloWinterPhoto,
    description: 'A practical tote bag with a Hello Winter design.',
  },
  {
    id: 24,
    name: 'Merry Christmas Tote Bag',
    price: '€12.00',
    category: 'Tote Bags',
    image: toteBagMerryChristmasPhoto,
    description: 'A practical tote bag with a Merry Christmas design.',
  },
  {
    id: 26,
    name: 'Personalised Couple Tote Bag',
    price: '€12.00',
    category: 'Tote Bags',
    image: personalisedCoupleToteBagPhoto,
    description: 'A reusable tote bag with a personalised couple design.',
  },
  {
    id: 11,
    name: 'Christmas Hamper',
    price: '€49.90',
    tag: 'Limited Edition',
    category: 'Gift Hampers',
    image: newChristmasHamperPhoto,
    description: 'A festive Secret Book gift set with reading accessories, a glass tumbler and straw, straw cleaner, coaster, tote bag and candle.',
    soldOut: true,
    asksGenre: true,
    asksLanguage: true,
  },
  {
    id: 10,
    name: 'Mystery Book Pack',
    price: '€18.50',
    category: 'Mystery Books',
    image: mysteryBookBundlePhoto,
    description: 'A paired collection of poetry and classic literature, curated as a thoughtful reading gift.',
    asksGenre: true,
    asksLanguage: true,
    bestseller: true,
  },
]

const mainFeaturedProduct = products.find((product) => product.id === 27)
const personalisedFeaturedProducts = products.filter(
  (product) => product.featured && product.id !== mainFeaturedProduct.id
)

const reasons = [
  'Premium personalisation for meaningful gifting',
  'Small-batch production with European quality standards',
  'Thoughtful packaging for gifting occasions all year round',
  'Curated book selections',
]

const tabs = ['Catalogue', 'Fulfillment Services']
const productFilters = ['All', 'Cups', 'Tumblers', 'Tote Bags', 'Gift Hampers', 'Mystery Books']
const tabLabels = {
  en: {
    Catalogue: 'Catalogue',
    'Fulfillment Services': 'Fulfillment Services',
  },
  de: {
    Catalogue: 'Katalog',
    'Fulfillment Services': 'Fulfillment-Dienstleistungen',
  },
}
const pageCopy = {
  en: {
    search: 'Search',
    cart: 'Cart',
    heroCatalogue: 'Personalised cups, custom tote bags, curated hampers and literary treasures — all built to feel premium, intentional and gift-worthy.',
    heroFulfillment: 'We handle manufacturing, packing, delivery, and EU packaging EPR representation—while you keep full control of your brand and products.',
    heroCatalogueCta: 'Shop the collection',
    heroFulfillmentCta: 'See service details',
    sellerTitle: 'Bring your non-EU business to EU customers',
    sellerText: 'We help businesses based outside the EU sell to customers across the EU. We coordinate manufacturing, packing, and delivery, and act as your legal representative for EU packaging EPR requirements. You keep control of your brand and the products sold to your customers.',
    sellerSupport: 'Fulfillment, clearly',
    sellerWho: 'Who it’s for',
    sellerWhoText: 'Businesses based outside the EU that want to reach EU customers while selling under their own brand.',
    sellerIncluded: 'What’s included',
    sellerMinimum: 'Minimums & turnaround',
    sellerNoMinimum: 'No minimum order.',
    sellerTurnaround: 'Typical turnaround is 3–4 days. We’ll confirm the schedule and delivery timing for your project.',
    sellerAskProject: 'Ask about your project',
    sellerInquiryNote: 'Tell us about your products, brand, target EU countries, and ideal launch date.',
    sellerProducts: 'Products We Cover',
    sellerExclusions: 'Products Not Included in Fulfillment Services',
    cosmetic: 'Cosmetic items',
    consumables: 'Consumable goods',
    taxes: 'Taxes included. Shipping calculated at checkout.',
    soldOut: 'Sold out',
    share: 'Share',
    viewProduct: 'View product',
    byCategory: 'By Category',
    bestsellers: 'Bestsellers',
    featureEyebrow: 'Why customers choose us',
    featureTitle: 'Beautiful design meets thoughtful fulfilment',
    contactUs: 'Contact Us',
    privacyPolicy: 'Privacy Policy',
    refundPolicy: 'Refund Policy',
    imprint: 'Imprint',
    addToCart: 'Add to cart',
    productTagChristmas: 'Christmas Edition',
    productTagWinter: 'Winter Edition',
    productTagLimited: 'Limited Edition',
    productTagBestSeller: 'Best seller',
  },
  de: {
    search: 'Suchen',
    cart: 'Warenkorb',
    heroCatalogue: 'Personalisierte Tassen, individuelle Stofftaschen, sorgfältig zusammengestellte Geschenksets und literarische Schätze – hochwertig, persönlich und perfekt zum Verschenken.',
    heroFulfillment: 'Wir übernehmen Herstellung, Verpackung, Lieferung und EU-Verpackungs-EPR-Repräsentation – Sie behalten die volle Kontrolle über Ihre Marke und Produkte.',
    heroCatalogueCta: 'Kollektion entdecken',
    heroFulfillmentCta: 'Dienstleistungen ansehen',
    sellerTitle: 'Bringen Sie Ihr Unternehmen außerhalb der EU zu EU-Kundinnen und Kunden',
    sellerText: 'Wir helfen Unternehmen außerhalb der EU dabei, Kunden in der EU zu erreichen. Wir koordinieren Herstellung, Verpackung und Lieferung und vertreten Ihr Unternehmen bei den Anforderungen der EU-Verpackungs-EPR. Sie behalten die Kontrolle über Ihre Marke und die Produkte, die Sie Ihren Kunden anbieten.',
    sellerSupport: 'Fulfillment – klar erklärt',
    sellerWho: 'Für wen',
    sellerWhoText: 'Unternehmen außerhalb der EU, die EU-Kundinnen und Kunden erreichen möchten und unter ihrer eigenen Marke verkaufen.',
    sellerIncluded: 'Was enthalten ist',
    sellerMinimum: 'Mindestmengen & Durchlaufzeit',
    sellerNoMinimum: 'Keine Mindestbestellmenge.',
    sellerTurnaround: 'Die typische Durchlaufzeit beträgt 3–4 Tage. Wir bestätigen den Zeitplan und die Lieferzeit für Ihr Projekt.',
    sellerAskProject: 'Fragen Sie nach Ihrem Projekt',
    sellerInquiryNote: 'Erzählen Sie uns von Ihren Produkten, Ihrer Marke, den gewünschten EU-Ländern und Ihrem Wunschtermin für den Marktstart.',
    sellerProducts: 'Produkte, die wir abdecken',
    sellerExclusions: 'Produkte, die nicht im Fulfillment-Service enthalten sind',
    cosmetic: 'Kosmetikartikel',
    consumables: 'Verbrauchsgüter',
    taxes: 'Inklusive Steuern. Versandkosten werden an der Kasse berechnet.',
    soldOut: 'Ausverkauft',
    share: 'Teilen',
    viewProduct: 'Produkt ansehen',
    byCategory: 'Nach Kategorie',
    bestsellers: 'Bestseller',
    featureEyebrow: 'Warum Kundinnen und Kunden uns wählen',
    featureTitle: 'Wundervolles Design trifft durchdachte Umsetzung',
    contactUs: 'Kontakt',
    privacyPolicy: 'Datenschutzerklärung',
    refundPolicy: 'Rückgabe & Erstattung',
    imprint: 'Impressum',
    addToCart: 'In den Warenkorb',
    productTagChristmas: 'Weihnachtsedition',
    productTagWinter: 'Winteredition',
    productTagLimited: 'Limitierte Edition',
    productTagBestSeller: 'Bestseller',
  },
}

const policyCopy = {
  en: {
    privacy: {
      eyebrow: 'Your information',
      title: 'Privacy Policy',
      date: 'Last updated: December 16, 2026',
      sections: [
        {
          title: 'Orders and emails',
          paragraphs: [
            "Stripe handles checkout. You enter your contact, delivery and payment details on Stripe's hosted checkout. We do not store your card details. Stripe shares the order and delivery information we need to fulfil your purchase, and handles that information under its own privacy policy.",
            'If you email us, we receive your email address and whatever information you include. We use it to reply and help with your request.',
          ],
        },
        {
          title: 'The website and its providers',
          paragraphs: [
            "GitHub Pages hosts this website, and Cloudflare hosts checkout and private storage for personalisation photos. Fonts load from Google Fonts, and some images come from other image hosts. When your browser requests that content, those providers may receive technical information such as your IP address. Their own privacy notices apply to that information.",
            'We do not use customer accounts, analytics, or advertising tools.',
          ],
        },
        {
          title: 'Cookies and browser storage',
          paragraphs: [
            'We do not set analytics or advertising cookies. When you start checkout, we temporarily save your cart items and selected options in your browser session storage so we can restore your cart when you return from Stripe. Stripe may use cookies or similar technologies on its checkout page. You can manage cookies in your browser settings.',
          ],
        },
        {
          title: 'How we use and keep information',
          paragraphs: [
            'We use order information and uploaded personalisation photos to fulfil your purchase and meet our legal obligations. Photos are stored in a private Cloudflare R2 bucket, linked to the order in Stripe, and automatically deleted 30 days after upload. We keep email correspondence for as long as we need it to respond and handle any follow-up. Please do not email us payment card details; email is not a secure way to send them.',
          ],
        },
        {
          title: 'Your choices and rights',
          paragraphs: [
            'Depending on the data protection laws that apply to you, you may be able to ask for a copy of your information, have it corrected or deleted, or object to or limit how it is used. Email us to make a request. You can also contact your local data protection authority.',
          ],
        },
        {
          title: 'Changes',
          paragraphs: [
            'If our website or the way we handle information changes, we will update this page.',
          ],
        },
        {
          title: 'Contact us',
          paragraphs: ['Questions or a privacy request? Email us at'],
          email: 'contact@cattycreations.eu',
        },
      ],
    },
    refund: {
      eyebrow: 'Returns & refunds',
      title: 'Refund Policy',
      date: 'Last updated: December 8, 2026',
      intro: 'Need to cancel an order, return an item, or report a problem? Email us at',
      email: 'contact@cattycreations.eu',
      introEnd: 'and include your order number. Nothing on this page takes away your rights under consumer law.',
      sections: [
        {
          title: 'Cancellations',
          paragraphs: [
            'If you want to stop an order, email us as soon as possible. We may not be able to stop it once it is being prepared or has been dispatched. Your legal cancellation rights still apply.',
          ],
        },
        {
          title: 'Changed your mind?',
          paragraphs: [
            'For many online purchases in the EU, you can cancel within 14 days of receiving your goods. Some exceptions apply, including items made to your specifications or clearly personalised. Email us before sending an item back so we can give you return instructions.',
          ],
        },
        {
          title: 'Something wrong with your order?',
          paragraphs: [
            'If an item arrives faulty, damaged, or incorrect, email us your order number and tell us what happened. We will work with you to provide the remedy required by law.',
          ],
        },
        {
          title: 'Refunds',
          paragraphs: [
            'If a refund is due, we will send it to your original payment method. Your bank or payment provider controls how long it takes to appear. Return costs and delivery charges are handled as required by law.',
          ],
        },
      ],
    },
    imprint: {
      eyebrow: 'Business information',
      title: 'Imprint',
      businessName: 'Catty Creations',
      details: [
        { label: 'Location', value: 'Berlin, Germany' },
        { label: 'Email', value: 'contact@cattycreations.eu', href: 'mailto:contact@cattycreations.eu' },
        { label: 'Tax ID', value: 'Application submitted' },
      ],
    },
  },
  de: {
    privacy: {
      eyebrow: 'Ihre Informationen',
      title: 'Datenschutzerklärung',
      date: 'Zuletzt aktualisiert: 16. Dezember 2026',
      sections: [
        {
          title: 'Bestellungen und E-Mails',
          paragraphs: [
            'Stripe verarbeitet den Checkout. Ihre Kontaktdaten, Lieferdaten und Zahlungsdaten geben Sie im gehosteten Checkout von Stripe ein. Wir speichern Ihre Kartendaten nicht. Stripe gibt uns die Bestell- und Lieferinformationen, die wir zur Ausführung Ihres Kaufs benötigen, und verarbeitet diese Informationen gemäß seiner eigenen Datenschutzerklärung.',
            'Wenn Sie uns eine E-Mail senden, erhalten wir Ihre E-Mail-Adresse und alle Informationen, die Sie darin angeben. Wir verwenden diese Daten, um zu antworten und Ihre Anfrage zu bearbeiten.',
          ],
        },
        {
          title: 'Website und Dienstleister',
          paragraphs: [
            'GitHub Pages hostet diese Website; Cloudflare hostet den Checkout und den privaten Speicher für Personalisierungsfotos. Schriftarten werden von Google Fonts geladen und einige Bilder stammen von anderen Bildhosts. Wenn Ihr Browser diese Inhalte anfordert, können diese Anbieter technische Informationen wie Ihre IP-Adresse erhalten. Für diese Informationen gelten deren eigene Datenschutzbestimmungen.',
            'Wir verwenden keine Kundenkonten, Analysewerkzeuge oder Werbetools.',
          ],
        },
        {
          title: 'Cookies und Browserspeicher',
          paragraphs: [
            'Wir setzen keine Analyse- oder Werbecookies. Wenn Sie den Checkout starten, speichern wir Ihre Warenkorbartikel und ausgewählten Optionen vorübergehend im Session Storage Ihres Browsers, damit wir Ihren Warenkorb wiederherstellen können, wenn Sie von Stripe zurückkehren. Stripe kann Cookies oder ähnliche Technologien auf seiner Checkout-Seite verwenden. Sie können Cookies in Ihren Browsereinstellungen verwalten.',
          ],
        },
        {
          title: 'Verwendung und Aufbewahrung von Informationen',
          paragraphs: [
            'Wir verwenden Bestellinformationen und hochgeladene Personalisierungsfotos, um Ihren Kauf auszuführen und unsere gesetzlichen Verpflichtungen zu erfüllen. Fotos werden in einem privaten Cloudflare-R2-Speicher gespeichert, mit der Bestellung in Stripe verknüpft und 30 Tage nach dem Hochladen automatisch gelöscht. Wir bewahren E-Mail-Korrespondenz so lange auf, wie wir sie zur Beantwortung und Bearbeitung weiterer Anliegen benötigen. Bitte senden Sie uns keine Zahlungsdaten per E-Mail; E-Mail ist keine sichere Methode dafür.',
          ],
        },
        {
          title: 'Ihre Wahlmöglichkeiten und Rechte',
          paragraphs: [
            'Je nach den für Sie geltenden Datenschutzvorschriften können Sie eine Kopie Ihrer Informationen verlangen, deren Berichtigung oder Löschung anfordern oder der Verwendung widersprechen bzw. deren Nutzung einschränken lassen. Schreiben Sie uns dafür eine E-Mail. Sie können sich auch an Ihre örtliche Datenschutzbehörde wenden.',
          ],
        },
        {
          title: 'Änderungen',
          paragraphs: [
            'Wenn sich unsere Website oder die Art und Weise, wie wir Informationen verarbeiten, ändert, aktualisieren wir diese Seite.',
          ],
        },
        {
          title: 'Kontakt',
          paragraphs: ['Fragen oder eine Datenschutzanfrage? Schreiben Sie uns an'],
          email: 'contact@cattycreations.eu',
        },
      ],
    },
    refund: {
      eyebrow: 'Rückgabe & Erstattung',
      title: 'Widerrufs- und Erstattungsrichtlinie',
      date: 'Zuletzt aktualisiert: 8. Dezember 2026',
      intro: 'Möchten Sie eine Bestellung stornieren, einen Artikel zurückgeben oder ein Problem melden? Schreiben Sie uns an',
      email: 'contact@cattycreations.eu',
      introEnd: 'und geben Sie Ihre Bestellnummer an. Diese Seite schränkt Ihre Rechte nach dem Verbraucherrecht nicht ein.',
      sections: [
        {
          title: 'Stornierungen',
          paragraphs: [
            'Wenn Sie eine Bestellung stoppen möchten, schreiben Sie uns so früh wie möglich. Sobald die Bestellung vorbereitet oder versandt wurde, ist ein Stopp möglicherweise nicht mehr möglich. Ihre gesetzlichen Widerrufsrechte bleiben unberührt.',
          ],
        },
        {
          title: 'Sie haben Ihre Meinung geändert?',
          paragraphs: [
            'Bei vielen Onlinekäufen in der EU können Sie innerhalb von 14 Tagen nach Erhalt der Ware widerrufen. Einige Ausnahmen gelten, insbesondere für Artikel nach Ihren Vorgaben oder deutlich personalisierte Produkte. Schreiben Sie uns vor einer Rücksendung, damit wir Ihnen die Rückgabeanweisungen mitteilen können.',
          ],
        },
        {
          title: 'Etwas stimmt mit Ihrer Bestellung nicht?',
          paragraphs: [
            'Wenn ein Artikel fehlerhaft, beschädigt oder falsch ist, schreiben Sie uns mit Ihrer Bestellnummer und schildern Sie den Vorfall. Wir arbeiten mit Ihnen an der gesetzlich vorgeschriebenen Abhilfemaßnahme.',
          ],
        },
        {
          title: 'Erstattungen',
          paragraphs: [
            'Wenn eine Erstattung fällig ist, senden wir sie an Ihre ursprüngliche Zahlungsmethode. Ihre Bank oder Ihr Zahlungsanbieter bestimmt, wie lange es dauert, bis sie sichtbar wird. Rücksendekosten und Lieferkosten werden gemäß den gesetzlichen Vorgaben behandelt.',
          ],
        },
      ],
    },
    imprint: {
      eyebrow: 'Unternehmensinformationen',
      title: 'Impressum',
      businessName: 'Catty Creations',
      details: [
        { label: 'Ort', value: 'Berlin, Deutschland' },
        { label: 'E-Mail', value: 'contact@cattycreations.eu', href: 'mailto:contact@cattycreations.eu' },
        { label: 'Steuer-ID', value: 'Beantragt' },
      ],
    },
  },
}

const categoryLabels = {
  en: {
    Cups: 'Cups',
    Tumblers: 'Tumblers',
    'Tote Bags': 'Tote Bags',
    'Gift Hampers': 'Gift Hampers',
    'Mystery Books': 'Mystery Books',
  },
  de: {
    Cups: 'Tassen',
    Tumblers: 'Trinkbecher',
    'Tote Bags': 'Stofftaschen',
    'Gift Hampers': 'Geschenksets',
    'Mystery Books': 'Überraschungsbücher',
  },
}

const categoryCounts = {
  en: {
    Cups: '4 designs',
    Tumblers: '7 designs',
    'Tote Bags': '6 designs',
    'Gift Hampers': '2 bundles',
    'Mystery Books': '1 title',
  },
  de: {
    Cups: '4 Designs',
    Tumblers: '7 Designs',
    'Tote Bags': '6 Designs',
    'Gift Hampers': '2 Sets',
    'Mystery Books': '1 Titel',
  },
}

const filterLabels = {
  en: {
    All: 'All',
    Cups: 'Cups',
    Tumblers: 'Tumblers',
    'Tote Bags': 'Tote Bags',
    'Gift Hampers': 'Gift Hampers',
    'Mystery Books': 'Mystery Books',
  },
  de: {
    All: 'Alle',
    Cups: 'Tassen',
    Tumblers: 'Trinkbecher',
    'Tote Bags': 'Stofftaschen',
    'Gift Hampers': 'Geschenksets',
    'Mystery Books': 'Überraschungsbücher',
  },
}

const productLabels = {
  8: { en: 'Gift Hamper', de: 'Geschenkset' },
  18: { en: 'Santa Dog Cup', de: 'Weihnachts-Hund-Tasse' },
  19: { en: 'Cute Cat Cup', de: 'Niedliche Katzen-Tasse' },
  20: { en: 'Hello Winter Cup', de: 'Hallo-Winter-Tasse' },
  25: { en: 'Personalised Couple Mug', de: 'Personalisierte Paar-Tasse' },
  17: { en: 'Cute Christmas Dog Tumbler', de: 'Niedlicher Weihnachts-Hund-Trinkbecher' },
  12: { en: 'Christmas Santa Tumbler', de: 'Weihnachtsmann-Trinkbecher' },
  13: { en: 'Cute Christmas Cat Tumbler', de: 'Niedlicher Weihnachtskatzen-Trinkbecher' },
  14: { en: 'Hello Winter Tumbler', de: 'Hallo-Winter-Trinkbecher' },
  15: { en: 'Christmas Cookie Tumbler', de: 'Weihnachtsplätzchen-Trinkbecher' },
  16: { en: 'Christmas Charm Tumbler', de: 'Weihnachtszauber-Trinkbecher' },
  27: { en: 'Personalised Couple Tumbler', de: 'Personalisierter Paar-Trinkbecher' },
  5: { en: 'Wonderful Tote Bag', de: 'Wunderschöne Stofftasche' },
  21: { en: 'Santa Dog Tote Bag', de: 'Weihnachts-Hund-Stofftasche' },
  22: { en: 'Holly Cat Tote Bag', de: 'Stechpalmen-Katzen-Stofftasche' },
  23: { en: 'Hello Winter Tote Bag', de: 'Hallo-Winter-Stofftasche' },
  24: { en: 'Merry Christmas Tote Bag', de: 'Frohe-Weihnachten-Stofftasche' },
  26: { en: 'Personalised Couple Tote Bag', de: 'Personalisierte Paar-Stofftasche' },
  11: { en: 'Christmas Hamper', de: 'Weihnachtsgeschenkset' },
  10: { en: 'Mystery Book Pack', de: 'Überraschungsbuch-Paket' },
}

const sellerBenefitCopy = {
  en: [
    'EU market-entry support for small businesses based outside the EU',
    'Manufacturing, packing, and delivery coordinated for your products',
    'Legal representation for EU packaging EPR requirements',
    'Keep full control of your brand, designs, and product choices',
    'Pre-shipment checks for print quality and order accuracy',
  ],
  de: [
    'Unterstützung beim Markteintritt in die EU für kleine Unternehmen außerhalb der EU',
    'Koordinierung von Herstellung, Verpackung und Lieferung Ihrer Produkte',
    'Rechtliche Vertretung für Anforderungen der EU-Verpackungs-EPR',
    'Volle Kontrolle über Marke, Designs und Produktauswahl',
    'Kontrollen vor dem Versand für Druckqualität und Bestellgenauigkeit',
  ],
}
const checkoutApiUrl = import.meta.env.VITE_CHECKOUT_API_URL?.replace(/\/+$/, '')
const checkoutCartStorageKey = 'catty-creations-checkout-cart'
const promoCodeDiscountPercents = new Map([
  ['CHRISTMAS', 10],
])
const getPriceValue = (price) => Number(price.replace(/[^\d.]/g, ''))
const getPromoDiscountedPriceValue = (price, promoCode) => {
  const discountPercent = promoCodeDiscountPercents.get(promoCode)
  return Math.round(getPriceValue(price) * 100 * (1 - discountPercent / 100)) / 100
}
const formatEuro = (amount) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(amount)
const hasPersonalisation = (product, field) => Array.isArray(product.personalisation)
  ? product.personalisation.includes(field)
  : product.personalisation === field

function App({ initialTab = 'Catalogue' }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [language, setLanguage] = useState(() => (
    typeof window !== 'undefined' && window.localStorage.getItem('catty-language') === 'de'
      ? 'de'
      : 'en'
  ))
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isPromoPopupOpen, setIsPromoPopupOpen] = useState(initialTab === 'Catalogue')
  const [promoCodeInput, setPromoCodeInput] = useState('')
  const [appliedPromoCode, setAppliedPromoCode] = useState('')
  const [promoCodeError, setPromoCodeError] = useState('')
  const [activePolicy, setActivePolicy] = useState(null)
  const [isLogoOpen, setIsLogoOpen] = useState(false)
  const [checkoutComplete, setCheckoutComplete] = useState(false)
  const [checkoutCanceled, setCheckoutCanceled] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false)
  const [isCheckingPayment, setIsCheckingPayment] = useState(false)
  const checkoutRequestStarted = useRef(false)
  const languageScrollPosition = useRef(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [personalisationPhoto, setPersonalisationPhoto] = useState(null)
  const [personalisationPhotoStyle, setPersonalisationPhotoStyle] = useState('')
  const [isUploadingPersonalisationPhoto, setIsUploadingPersonalisationPhoto] = useState(false)
  const [personalisationPhotoError, setPersonalisationPhotoError] = useState('')
  const [mysteryGenre, setMysteryGenre] = useState('')
  const [selectedProductLanguage, setSelectedProductLanguage] = useState('')
  const [selectedProductQuantity, setSelectedProductQuantity] = useState(1)
  const [selectedProductImageIndex, setSelectedProductImageIndex] = useState(0)
  const [showBestsellers, setShowBestsellers] = useState(false)
  const [isTopbarCompact, setIsTopbarCompact] = useState(false)
  const photoUploadRequest = useRef(0)

  const t = (key) => pageCopy[language][key]
  const activePolicyCopy = activePolicy ? policyCopy[language][activePolicy] : null
  const translateProductName = (product) => productLabels[product.id]?.[language] ?? product.name
  const translateCategory = (category) => categoryLabels[language][category] ?? category
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => (
    total + (
      appliedPromoCode
        ? getPromoDiscountedPriceValue(item.price, appliedPromoCode)
        : getPriceValue(item.price)
    ) * item.quantity
  ), 0)
  const selectedProductImages = selectedProduct
    ? [{ src: selectedProduct.image, alt: selectedProduct.name }, ...(selectedProduct.gallery ?? [])]
    : []

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem('catty-language', language)
  }, [language])

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 640px)')
    const updateTopbar = () => {
      setIsTopbarCompact(mobileQuery.matches && window.scrollY > 24)
    }

    updateTopbar()
    window.addEventListener('scroll', updateTopbar, { passive: true })
    mobileQuery.addEventListener('change', updateTopbar)
    return () => {
      window.removeEventListener('scroll', updateTopbar)
      mobileQuery.removeEventListener('change', updateTopbar)
    }
  }, [])

  useLayoutEffect(() => {
    if (languageScrollPosition.current === null) return undefined

    const { x, y } = languageScrollPosition.current
    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo(x, y)

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo(x, y)
      root.style.scrollBehavior = previousScrollBehavior
    })

    languageScrollPosition.current = null
    return () => {
      window.cancelAnimationFrame(frame)
      root.style.scrollBehavior = previousScrollBehavior
    }
  }, [language])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const checkoutResult = params.get('checkout')
    if (!checkoutResult) return undefined

    setIsPromoPopupOpen(false)
    setIsCartOpen(true)
    const clearCheckoutParams = () => {
      params.delete('checkout')
      params.delete('session_id')
      const query = params.toString()
      window.history.replaceState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`)
    }

    if (checkoutResult === 'cancel') {
      try {
        const savedCart = window.sessionStorage.getItem(checkoutCartStorageKey)
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart)
          const savedItems = Array.isArray(parsedCart) ? parsedCart : parsedCart?.items
          if (!Array.isArray(savedItems)) throw new Error('Saved cart is invalid.')
          setCartItems(savedItems.map((item, index) => {
            const product = products.find((candidate) => candidate.id === item.productId)
            const needsPhoto = product && hasPersonalisation(product, 'photo')
            if (
              !product ||
              !Number.isInteger(item.quantity) ||
              item.quantity < 1 ||
              item.quantity > 99 ||
              !Array.isArray(item.options) ||
              item.options.length > 5 ||
              item.options.some((option) => typeof option !== 'string' || option.length > 100) ||
              (needsPhoto && (
                typeof item.photoKey !== 'string' ||
                typeof item.photoToken !== 'string' ||
                !/^personalisation\/[a-f0-9]{32}\.(?:jpg|png|webp)$/.test(item.photoKey) ||
                !/^[a-f0-9]{64}$/.test(item.photoToken)
              )) ||
              (!needsPhoto && (item.photoKey !== undefined || item.photoToken !== undefined))
            ) {
              throw new Error('Saved cart is invalid.')
            }
            if (product.soldOut) return null
            return {
              ...product,
              productId: product.id,
              id: `restored-${index}`,
              quantity: item.quantity,
              options: item.options,
              ...(needsPhoto
                ? { photoUpload: { photoKey: item.photoKey, photoToken: item.photoToken } }
                : {}),
            }
          }).filter(Boolean))
          const restoredPromoCode = !Array.isArray(parsedCart) &&
            promoCodeDiscountPercents.has(parsedCart.promoCode)
            ? parsedCart.promoCode
            : ''
          setPromoCodeInput(restoredPromoCode)
          setAppliedPromoCode(restoredPromoCode)
        }
        window.sessionStorage.removeItem(checkoutCartStorageKey)
        setCheckoutCanceled(true)
      } catch {
        setCheckoutError('We could not restore your cart. Please add your items again or contact us for help.')
      }
      clearCheckoutParams()
      return undefined
    }

    if (checkoutResult !== 'success') {
      clearCheckoutParams()
      return undefined
    }

    const sessionId = params.get('session_id')
    if (!sessionId || !checkoutApiUrl) {
      setCheckoutError('We could not verify your payment. Please contact us before trying to pay again.')
      return undefined
    }

    const controller = new AbortController()
    setIsCheckingPayment(true)
    fetch(`${checkoutApiUrl}/api/checkout-session?session_id=${encodeURIComponent(sessionId)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        let result
        try {
          result = await response.json()
        } catch {
          throw new Error('Checkout service returned an invalid response. Please contact us.')
        }
        if (!response.ok) throw new Error(result?.error || 'We could not verify your payment.')
        return result
      })
      .then((result) => {
        if (result.paymentStatus !== 'paid' || result.status !== 'complete') {
          throw new Error('Payment has not been confirmed. Please contact us before trying to pay again.')
        }
        setCartItems([])
        window.sessionStorage.removeItem(checkoutCartStorageKey)
        setCheckoutComplete(true)
        clearCheckoutParams()
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setCheckoutError(error.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsCheckingPayment(false)
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!isCartOpen && !selectedProduct && !activePolicy && !isLogoOpen && !isPromoPopupOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false)
        setIsPromoPopupOpen(false)
        setActivePolicy(null)
        setIsLogoOpen(false)
        closeProductDetails()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isCartOpen, isPromoPopupOpen, activePolicy, isLogoOpen, selectedProduct])

  const markets = useMemo(
    () => ({
      en: {
        Catalogue: 'Personalised gifts, thoughtful bundles & good books.',
        'Fulfillment Services': 'Your route into the EU market as a business based outside the EU.',
      },
      de: {
        Catalogue: 'Personalisierte Geschenke, durchdachte Sets & gute Bücher.',
        'Fulfillment Services': 'Ihr Weg in den EU-Markt als Unternehmen außerhalb der EU.',
      },
    }),
    []
  )

  const filteredProducts = showBestsellers
    ? products.filter((product) => product.bestseller)
    : selectedCategory === 'All'
      ? []
      : products.filter((product) => product.category === selectedCategory)

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const changeLanguage = (event) => {
    languageScrollPosition.current = { x: window.scrollX, y: window.scrollY }
    setLanguage(event.target.value)
  }

  const scrollToSection = (sectionId) => {
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const scrollToFulfillmentDetails = () => {
    document.getElementById('fulfillment-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const browseCategory = (category) => {
    setActiveTab('Catalogue')
    setSelectedCategory(category)
    setShowBestsellers(false)
    scrollToSection('catalog-products')
  }

  const openProductDetails = (product) => {
    window.history.pushState({}, '', `${window.location.pathname}${window.location.search}#product-${product.id}`)
    photoUploadRequest.current += 1
    setPersonalisationPhoto(null)
    setPersonalisationPhotoStyle('')
    setIsUploadingPersonalisationPhoto(false)
    setPersonalisationPhotoError('')
    setMysteryGenre('')
    setSelectedProductLanguage('')
    setSelectedProductQuantity(1)
    setSelectedProductImageIndex(0)
    setSelectedProduct(product)
  }

  const closeProductDetails = () => {
    if (/^#product-\d+$/.test(window.location.hash)) {
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`)
    }
    photoUploadRequest.current += 1
    setSelectedProduct(null)
    setPersonalisationPhoto(null)
    setPersonalisationPhotoStyle('')
    setIsUploadingPersonalisationPhoto(false)
    setPersonalisationPhotoError('')
    setMysteryGenre('')
    setSelectedProductLanguage('')
    setSelectedProductQuantity(1)
    setSelectedProductImageIndex(0)
  }

  useEffect(() => {
    const syncProductFromLocation = () => {
      const match = window.location.hash.match(/^#product-(\d+)$/)
      const product = match ? products.find((item) => item.id === Number(match[1])) : null
      photoUploadRequest.current += 1
      setSelectedProduct(product ?? null)
      if (!product) return

      setIsPromoPopupOpen(false)
      setActiveTab('Catalogue')
      setSelectedCategory(product.category)
      setShowBestsellers(false)
      setPersonalisationPhoto(null)
      setPersonalisationPhotoStyle('')
      setIsUploadingPersonalisationPhoto(false)
      setPersonalisationPhotoError('')
      setMysteryGenre('')
      setSelectedProductLanguage('')
      setSelectedProductQuantity(1)
      setSelectedProductImageIndex(0)
    }

    syncProductFromLocation()
    window.addEventListener('hashchange', syncProductFromLocation)
    window.addEventListener('popstate', syncProductFromLocation)
    return () => {
      window.removeEventListener('hashchange', syncProductFromLocation)
      window.removeEventListener('popstate', syncProductFromLocation)
    }
  }, [])

  const uploadPersonalisationPhoto = async (file) => {
    photoUploadRequest.current += 1
    const requestId = photoUploadRequest.current
    setPersonalisationPhoto(null)
    setPersonalisationPhotoError('')
    if (!file) return
    if (!checkoutApiUrl) {
      setPersonalisationPhotoError('Photo uploads are not configured. Please contact us.')
      return
    }

    try {
      const bitmap = await createImageBitmap(file)
      const isHighResolution = bitmap.width >= 1500 && bitmap.height >= 1500
      bitmap.close()
      if (!isHighResolution) {
        setPersonalisationPhotoError(
          language === 'de'
            ? 'Bitte laden Sie ein Foto mit mindestens 1500 × 1500 Pixeln hoch.'
            : 'Please upload a high-resolution photo of at least 1500 × 1500 pixels.'
        )
        return
      }
    } catch {
      setPersonalisationPhotoError(
        language === 'de'
          ? 'Dieses Foto konnte nicht geprüft werden. Bitte versuchen Sie eine JPEG-, PNG- oder WebP-Datei.'
          : 'We could not check this photo. Please try a JPEG, PNG, or WebP file.'
      )
      return
    }

    setIsUploadingPersonalisationPhoto(true)
    try {
      const formData = new FormData()
      formData.append('photo', file, file.name)
      const response = await fetch(`${checkoutApiUrl}/api/personalisation-photos`, {
        method: 'POST',
        body: formData,
      })
      let result
      try {
        result = await response.json()
      } catch {
        throw new Error('Photo upload service returned an invalid response. Please try again.')
      }
      if (!response.ok) throw new Error(result?.error || 'We could not upload your photo. Please try again.')
      if (
        typeof result?.photoKey !== 'string' ||
        typeof result?.photoToken !== 'string' ||
        typeof result?.filename !== 'string'
      ) {
        throw new Error('Photo upload service returned an invalid response. Please try again.')
      }
      if (requestId === photoUploadRequest.current) {
        setPersonalisationPhoto({
          name: result.filename,
          photoKey: result.photoKey,
          photoToken: result.photoToken,
        })
      }
    } catch (error) {
      if (requestId === photoUploadRequest.current) {
        setPersonalisationPhotoError(error instanceof Error ? error.message : 'We could not upload your photo. Please try again.')
      }
    } finally {
      if (requestId === photoUploadRequest.current) setIsUploadingPersonalisationPhoto(false)
    }
  }

  const addToCart = (product, options = [], quantityToAdd = 1, photoUpload = null) => {
    setCheckoutComplete(false)
    setCheckoutCanceled(false)
    setCheckoutError('')
    setCartItems((currentItems) => addItemToCart(currentItems, product, options, quantityToAdd, photoUpload))
  }

  const shareProduct = async (product) => {
    const shareUrl = new URL('/', window.location.origin)
    shareUrl.hash = `product-${product.id}`
    const shareData = {
      title: translateProductName(product),
      text: `${translateProductName(product)} - ${formatEuro(getPriceValue(product.price))}`,
      url: shareUrl.href,
    }

    if (navigator.share) {
      await navigator.share(shareData)
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl.href)
    } else {
      window.prompt('Copy this product link', shareUrl.href)
    }
  }

  const updateCartQuantity = (productId, change) => {
    setCartItems((currentItems) => currentItems.flatMap((item) => {
      if (item.id !== productId) return [item]
      const quantity = Math.min(99, item.quantity + change)
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
  }

  const applyPromoCode = () => {
    const normalizedCode = promoCodeInput.trim().toUpperCase()
    setCheckoutError('')
    if (!promoCodeDiscountPercents.has(normalizedCode)) {
      setAppliedPromoCode('')
      setPromoCodeError('This promo code is invalid.')
      return
    }

    setPromoCodeInput(normalizedCode)
    setAppliedPromoCode(normalizedCode)
    setPromoCodeError('')
  }

  const startCheckout = async () => {
    if (checkoutRequestStarted.current) return
    setCheckoutError('')
    setCheckoutCanceled(false)
    if (!checkoutApiUrl) {
      setCheckoutError('Online checkout is not configured yet. Please contact us to place an order.')
      return
    }

    const items = cartItems.map((item) => ({
      productId: item.productId ?? item.id,
      quantity: item.quantity,
      options: item.options ?? [],
      ...(item.photoUpload
        ? { photoKey: item.photoUpload.photoKey, photoToken: item.photoUpload.photoToken }
        : {}),
    }))

    checkoutRequestStarted.current = true
    try {
      window.sessionStorage.setItem(checkoutCartStorageKey, JSON.stringify({ items, promoCode: appliedPromoCode }))
    } catch {
      setCheckoutError('We could not save your cart for checkout. Please enable session storage and try again.')
      checkoutRequestStarted.current = false
      return
    }

    setIsCheckoutLoading(true)
    try {
      const response = await fetch(`${checkoutApiUrl}/api/create-checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, promoCode: appliedPromoCode }),
      })
      let result
      try {
        result = await response.json()
      } catch {
        throw new Error('Checkout service returned an invalid response. Please try again.')
      }
      if (!response.ok) throw new Error(result?.error || 'We could not start checkout. Please try again.')

      let checkoutUrl
      try {
        checkoutUrl = new URL(result.url)
      } catch {
        throw new Error('The checkout provider returned an invalid URL. Please contact us.')
      }
      if (checkoutUrl.origin !== 'https://checkout.stripe.com') {
        throw new Error('The checkout provider returned an invalid URL. Please contact us.')
      }
      window.location.assign(checkoutUrl.href)
    } catch (error) {
      setCheckoutError(error.message)
    } finally {
      checkoutRequestStarted.current = false
      setIsCheckoutLoading(false)
    }
  }

  return (
    <>
      <FallingStars />
      <div className="page-shell">
      <header className={isTopbarCompact ? 'topbar compact' : 'topbar'}>
        <div className="brand-wrap">
          <button
            className="brand-logo-button"
            type="button"
            aria-label="View Catty Creations logo"
            onClick={() => setIsLogoOpen(true)}
          >
            <div className="brand-logo-wrap" aria-hidden="true">
              <img className="brand-logo" src={logoPhoto} alt="" />
            </div>
          </button>
          <a className="brand-title" href="/" aria-label="Catty Creations home">
            <div>
              <h1>Catty Creations</h1>
            </div>
          </a>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          {tabs.map((tab) => {
            const className = activeTab === tab ? 'nav-item active' : 'nav-item'
            if (tab === 'Fulfillment Services') {
              return <a key={tab} className={className} href="/fulfillment-services/">{tabLabels[language][tab]}</a>
            }
            if (initialTab === 'Fulfillment Services') {
              return <a key={tab} className={className} href="/">{tabLabels[language][tab]}</a>
            }
            return (
              <button
                key={tab}
                className={className}
                onClick={() => setActiveTab(tab)}
                type="button"
              >
                {tabLabels[language][tab]}
              </button>
            )
          })}
        </nav>

        <div className="nav-actions">
          <label className="language-switch">
            <span className="visually-hidden">Language</span>
            <select
              value={language}
              onChange={changeLanguage}
              aria-label="Language"
            >
              <option value="en">EN</option>
              <option value="de">DE</option>
            </select>
          </label>
          <button className="link-button" type="button">
            {t('search')}
          </button>
          <button
            className="primary-button cart-button"
            type="button"
            aria-label={`${t('cart')} (${cartCount})`}
            aria-expanded={isCartOpen}
            aria-controls="cart-dialog"
            onClick={() => {
              setCheckoutComplete(false)
              setIsCartOpen(true)
            }}
          >
            <svg className="cart-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L20 8H6.2M9 20h.01M18 20h.01" />
            </svg>
            <span className="cart-label">{t('cart')} </span>
            <span className="cart-count">({cartCount})</span>
          </button>
        </div>
      </header>

      <main>
        <section className={activeTab === 'Fulfillment Services' ? 'hero seller-hero' : 'hero'}>
          <div className="hero-copy">
            <h2>{markets[language][activeTab]}</h2>
            <p className="subtext">
              {activeTab === 'Fulfillment Services'
                ? t('heroFulfillment')
                : t('heroCatalogue')}
            </p>
            <div className="cta-row">
              <button
                className="primary-button large"
                type="button"
                onClick={activeTab === 'Fulfillment Services' ? scrollToFulfillmentDetails : scrollToCatalog}
              >
                {activeTab === 'Fulfillment Services'
                  ? t('heroFulfillmentCta')
                  : t('heroCatalogueCta')}
              </button>
            </div>

          </div>

          {activeTab === 'Catalogue' && (
            <div className="hero-visual" aria-label="Featured products collage">
              <button
                className="product-card large-card hero-product-button"
                type="button"
                aria-label={language === 'de' ? 'Personalisierten Paar-Trinkbecher gestalten' : 'Personalise the couple tumbler'}
                onClick={() => openProductDetails(mainFeaturedProduct)}
              >
                <img src={personalisedCoupleTumblerPhoto} alt="" />
              </button>
              <div className="mini-stack">
                <button
                  className="product-card small-card hero-product-button"
                  type="button"
                  aria-label="Browse mystery books"
                  onClick={() => browseCategory('Mystery Books')}
                >
                  <img src={mysteryBookBundlePhoto} alt="" />
                </button>
                <button
                  className="product-card small-card hero-product-button"
                  type="button"
                  aria-label="Browse tumblers"
                  onClick={() => browseCategory('Tumblers')}
                >
                  <img src={tumblersCategoryPhoto} alt="" />
                </button>
              </div>
            </div>
          )}
        </section>

        {activeTab === 'Fulfillment Services' && (
          <section className="seller-panel" id="seller-panel">
            <div className="seller-copy">
              <h3>{t('sellerTitle')}</h3>
              <p>{t('sellerText')}</p>
              <ul className="seller-benefits">
                {sellerBenefitCopy[language].map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {activeTab === 'Fulfillment Services' && (
          <section className="seller-support" id="fulfillment-details">
            <h3>{t('sellerSupport')}</h3>
            <div className="seller-cards">
              <article className="seller-card">
                <h4>{t('sellerWho')}</h4>
                <p>{t('sellerWhoText')}</p>
              </article>
              <article className="seller-card">
                <h4>{t('sellerIncluded')}</h4>
                <ul className="seller-service-list">
                  <li>{language === 'de' ? 'Herstellung nach Ihren Produktanforderungen' : 'Manufacturing to your product requirements'}</li>
                  <li>{language === 'de' ? 'Verpackung und Lieferung an Ihre EU-Kundinnen und Kunden' : 'Packing and delivery to your EU customers'}</li>
                  <li>{language === 'de' ? 'Rechtliche Vertretung für Anforderungen der EU-Verpackungs-EPR' : 'Legal representation for EU packaging EPR requirements'}</li>
                  <li>{language === 'de' ? 'Ihre Marke und Produktauswahl bleiben unter Ihrer Kontrolle' : 'Your brand and product choices stay under your control'}</li>
                  <li>{language === 'de' ? 'Qualitätskontrollen vor dem Versand' : 'Pre-shipment quality checks'}</li>
                </ul>
              </article>
              <article className="seller-card">
                <h4>{t('sellerMinimum')}</h4>
                <p><strong>{t('sellerNoMinimum')}</strong></p>
                <p>{t('sellerTurnaround')}</p>
                <a
                  className="seller-inquiry-link"
                  href="mailto:contact@cattycreations.eu?subject=Fulfillment%20Services%20Inquiry"
                >
                  {t('sellerAskProject')} <span aria-hidden="true">↗</span>
                </a>
                <p className="seller-inquiry-note">{t('sellerInquiryNote')}</p>
              </article>
            </div>
          </section>
        )}

        {activeTab === 'Fulfillment Services' && (
          <section className="seller-products">
            <h3>{t('sellerProducts')}</h3>
            <div className="seller-product-grid">
              {categories.map((item) => (
                <div key={item.name} className="seller-product-item">
                  <img src={item.image} alt="" />
                  <span>{translateCategory(item.name)}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'Fulfillment Services' && (
          <section className="seller-exclusions">
            <h3>{t('sellerExclusions')}</h3>
            <div className="seller-product-grid">
              <div className="seller-product-item">
                <span className="seller-product-icon" aria-hidden="true">💄</span>
                <span>{t('cosmetic')}</span>
              </div>
              <div className="seller-product-item">
                <span className="seller-product-icon" aria-hidden="true">🥫</span>
                <span>{t('consumables')}</span>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'Catalogue' && <section id="catalog" className="catalog-section">
          <section className="featured-product" id="featured-product">
            <div className="featured-product-gallery">
              <div className="featured-product-main-image">
                <img src={mainFeaturedProduct.image} alt={translateProductName(mainFeaturedProduct)} />
                <span className="featured-product-badge">{translateProductName(mainFeaturedProduct)}</span>
              </div>
            </div>

            <div className="featured-product-details">
              <p className="eyebrow accent">
                {language === 'de' ? '✨ Mit Ihrem Foto personalisieren' : '✨ Personalise with your photo'}
              </p>
              <h3>{translateProductName(mainFeaturedProduct)}</h3>
              <p className="featured-product-intro">{mainFeaturedProduct.description}</p>

              <div className="featured-product-price">
                <strong>{formatEuro(getPriceValue(mainFeaturedProduct.price))}</strong>
                <small>{t('taxes')}</small>
              </div>

              <button
                className="primary-button featured-product-view"
                type="button"
                onClick={() => {
                  openProductDetails(mainFeaturedProduct)
                }}
              >
                {language === 'de' ? 'Jetzt personalisieren' : 'Personalise now'}
              </button>

              <button className="product-share-button" type="button" onClick={() => shareProduct(mainFeaturedProduct)}>
                <span>↗</span> {t('share')}
              </button>
            </div>
          </section>

          <section className="personalised-featured" aria-labelledby="personalised-featured-title">
            <h3 id="personalised-featured-title">
              {language === 'de' ? 'Personalisierte Favoriten' : 'Personalised favourites'}
            </h3>
            <div className="personalised-feature-grid">
              {personalisedFeaturedProducts.map((product) => (
                <article key={product.id} className="personalised-feature-card">
                  <button
                    className="personalised-feature-open"
                    type="button"
                    onClick={() => openProductDetails(product)}
                    aria-label={`${language === 'de' ? 'Optionen öffnen für' : 'Choose options for'} ${translateProductName(product)}`}
                  >
                    <img src={product.image} alt={translateProductName(product)} />
                    <span className="personalised-feature-copy">
                      <strong>{translateProductName(product)}</strong>
                      <span>{language === 'de' ? 'Mit Ihrem Foto personalisieren' : 'Personalise with your photo'}</span>
                      <span className="personalised-feature-price">{product.price}</span>
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </section>

          <div className="section-header" id="catalog-products">
            <div>
              <h3>{showBestsellers ? t('bestsellers') : selectedCategory === 'All' ? t('byCategory') : translateCategory(selectedCategory)}</h3>
            </div>
            <button
              className="secondary-button"
              type="button"
              onClick={() => {
                setActiveTab('Catalogue')
                setSelectedCategory('All')
                setShowBestsellers(true)
                scrollToCatalog()
              }}
            >
              {t('bestsellers')}
            </button>
          </div>

          <div className="filter-row" aria-label="Product filters">
            {productFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={!showBestsellers && selectedCategory === filter ? 'filter-chip active' : 'filter-chip'}
                onClick={() => {
                  setShowBestsellers(false)
                  setSelectedCategory(filter)
                }}
              >
                {filterLabels[language][filter]}
              </button>
            ))}
          </div>

          {!showBestsellers && selectedCategory === 'All' && <section className="categories" id="category-list">
            {categories.map((item) => (
              <button
                key={item.name}
                type="button"
                className="category-card category-button"
                onClick={() => browseCategory(item.name)}
              >
                <img src={item.image} alt={item.name} />
                <div className="category-copy">
                  <h3>{translateCategory(item.name)}</h3>
                  <p>{categoryCounts[language][item.name]}</p>
                </div>
              </button>
            ))}
          </section>}

          {filteredProducts.length > 0 && <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} id={`product-${product.id}`} className="product-item">
                <button className="product-open" type="button" onClick={() => openProductDetails(product)}>
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.name} />
                    {product.tag && <span className="product-tag">{product.tag === 'Christmas Edition'
                      ? t('productTagChristmas')
                      : product.tag === 'Winter Edition'
                        ? t('productTagWinter')
                        : product.tag === 'Limited Edition'
                          ? t('productTagLimited')
                          : t('productTagBestSeller')}</span>}
                    {product.soldOut && <span className="product-tag sold-out">{t('soldOut')}</span>}
                  </div>
                  <div className="product-meta">
                    <div>
                      <h4>{translateProductName(product)}</h4>
                    </div>
                    <span className="product-prices">
                      <strong>{product.price}</strong>
                    </span>
                  </div>
                </button>
                <div className="product-actions">
                  <button
                    className="add-to-cart"
                    type="button"
                    disabled={product.soldOut}
                    onClick={() => openProductDetails(product)}
                  >
                    {product.soldOut ? t('soldOut') : t('addToCart')}
                  </button>
                </div>
              </article>
            ))}
          </div>}
        </section>}

        {activeTab === 'Catalogue' && <section className="feature-band">
          <div className="feature-copy">
            <p className="eyebrow accent">{t('featureEyebrow')}</p>
            <h3>{t('featureTitle')}</h3>
          </div>
          <div className="feature-list">
            {reasons.map((reason, index) => (
              <div key={reason} className="feature-item">
                <span className="checkmark">✓</span>
                <p>{language === 'de'
                  ? [
                      'Premium-Personalisierung für bedeutungsvolle Geschenke',
                      'Kleine Produktionschargen mit europäischen Qualitätsstandards',
                      'Durchdachte Verpackung für Geschenkanlässe das ganze Jahr',
                      'Sorgfältig ausgewählte Bücher',
                    ][index]
                  : reason}</p>
              </div>
            ))}
          </div>
        </section>}

        <section className="contact-section" id="contact-us">
          <h3>{t('contactUs')}</h3>
          <div className="contact-links">
            <a className="contact-email" href="mailto:contact@cattycreations.eu">
              contact@cattycreations.eu
            </a>
            <a
              className="instagram-thumbnail"
              href="https://www.instagram.com/cattycreations.eu/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Catty Creations on Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="instagram-dot" cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
          </div>
        </section>

        {activePolicy && (
          <div
            className="cart-overlay policy-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActivePolicy(null)
            }}
          >
            <section
              className="policy-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${activePolicy}-policy-title`}
            >
              <button
                className="cart-close policy-close"
                type="button"
                aria-label={`Close ${activePolicy} policy`}
                onClick={() => setActivePolicy(null)}
              >
                ×
              </button>
              <header className="policy-header">
                <p className="eyebrow accent">
                  {activePolicyCopy.eyebrow}
                </p>
                <h2 id={`${activePolicy}-policy-title`}>
                  {activePolicyCopy.title}
                </h2>
                {activePolicy !== 'imprint' && <p className="policy-date">{activePolicyCopy.date}</p>}
              </header>

              {activePolicy === 'privacy' ? (
                <>
                  {activePolicyCopy.sections.map((section) => (
                    <div key={section.title}>
                      <h3>{section.title}</h3>
                      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      {section.email && (
                        <p>
                          <a href={`mailto:${section.email}`}>{section.email}</a>.
                        </p>
                      )}
                    </div>
                  ))}
                </>
              ) : activePolicy === 'refund' ? (
                <>
                  <p>
                    {activePolicyCopy.intro}{' '}
                    <a href={`mailto:${activePolicyCopy.email}`}>{activePolicyCopy.email}</a>{' '}
                    {activePolicyCopy.introEnd}
                  </p>

                  {activePolicyCopy.sections.map((section) => (
                    <div key={section.title}>
                      <h3>{section.title}</h3>
                      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  ))}
                </>
              ) : (
                <>
                  <h3>{activePolicyCopy.businessName}</h3>
                  {activePolicyCopy.details.map((detail) => (
                    <p key={detail.label}>
                      {detail.label}: {' '}
                      {detail.href
                        ? <a href={detail.href}>{detail.value}</a>
                        : detail.value}
                    </p>
                  ))}
                </>
              )}
            </section>
          </div>
        )}
      </main>

      <footer className="footer">
        <div>
          <p className="eyebrow">Catty Creations</p>
          <p>© {new Date().getFullYear()} Catty Creations</p>
        </div>
        <div className="footer-links">
          <button type="button" onClick={() => setActivePolicy('privacy')}>{t('privacyPolicy')}</button>
          <button type="button" onClick={() => setActivePolicy('refund')}>{t('refundPolicy')}</button>
          <button type="button" onClick={() => setActivePolicy('imprint')}>{t('imprint')}</button>
          <a href="mailto:contact@cattycreations.eu" aria-label="Email contact@cattycreations.eu">
            {t('contactUs')}: contact@cattycreations.eu
          </a>
        </div>
      </footer>

      {selectedProduct && (
        <div
          className="cart-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeProductDetails()
          }}
        >
          <section className="product-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="product-detail-title">
            <button className="cart-close product-detail-close" type="button" aria-label="Close product details" onClick={closeProductDetails}>
              ×
            </button>
            <div className="product-detail-gallery" role="group" aria-label={`${selectedProduct.name} images`}>
              <img
                className="product-detail-image"
                src={selectedProductImages[selectedProductImageIndex].src}
                alt={selectedProductImages[selectedProductImageIndex].alt}
              />
              {selectedProductImages.length > 1 && (
                <>
                  <button
                    className="product-gallery-arrow previous"
                    type="button"
                    aria-label="Previous image"
                    onClick={() => setSelectedProductImageIndex((index) => (
                      (index - 1 + selectedProductImages.length) % selectedProductImages.length
                    ))}
                  >
                    ‹
                  </button>
                  <button
                    className="product-gallery-arrow next"
                    type="button"
                    aria-label="Next image"
                    onClick={() => setSelectedProductImageIndex((index) => (
                      (index + 1) % selectedProductImages.length
                    ))}
                  >
                    ›
                  </button>
                  <div className="product-gallery-indicators" role="group" aria-label="Choose image">
                    {selectedProductImages.map((image, index) => (
                      <button
                        key={image.src}
                        className={index === selectedProductImageIndex ? 'active' : ''}
                        type="button"
                        aria-label={`Show image ${index + 1}`}
                        aria-pressed={index === selectedProductImageIndex}
                        onClick={() => setSelectedProductImageIndex(index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="product-detail-copy">
              <p className="eyebrow accent">{selectedProduct.category}</p>
              <h2 id="product-detail-title">{selectedProduct.name}</h2>
              {(selectedProduct.description || selectedProduct.material) && (
                <p className="product-detail-description">
                  {selectedProduct.description}
                  {selectedProduct.material && (
                    <>
                      <br />
                      Material: {selectedProduct.material}
                    </>
                  )}
                </p>
              )}

              {hasPersonalisation(selectedProduct, 'photo') && (
                <>
                  <label className="product-option-field">
                    Photo to print
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={isUploadingPersonalisationPhoto}
                      onChange={(event) => {
                        const file = event.target.files?.[0] || null
                        event.target.value = ''
                        void uploadPersonalisationPhoto(file)
                      }}
                      required
                    />
                  </label>
                  <p className="product-option-note">
                    {language === 'de'
                      ? 'Das Foto wird privat gespeichert, mit Ihrer Bestellung verknüpft und nach 30 Tagen gelöscht.'
                      : 'Your photo is stored privately, linked to your order, and deleted after 30 days.'}
                  </p>
                  {isUploadingPersonalisationPhoto && (
                    <p className="product-option-note" role="status">
                      {language === 'de' ? 'Foto wird hochgeladen...' : 'Uploading photo...'}
                    </p>
                  )}
                  {personalisationPhoto && (
                    <p className="product-option-note" role="status">
                      {language === 'de' ? 'Foto hochgeladen:' : 'Photo uploaded:'} {personalisationPhoto.name}
                    </p>
                  )}
                  {personalisationPhotoError && <p className="product-option-error" role="alert">{personalisationPhotoError}</p>}
                </>
              )}

              {hasPersonalisation(selectedProduct, 'photoStyle') && (
                <label className="product-option-field">
                  Photo style
                  <select
                    value={personalisationPhotoStyle}
                    onChange={(event) => setPersonalisationPhotoStyle(event.target.value)}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Animated">Animated</option>
                    <option value="Original cutout">Original cutout</option>
                  </select>
                </label>
              )}

              {selectedProduct.asksGenre && (
                <label className="product-option-field">
                  Choose a genre
                  <select value={mysteryGenre} onChange={(event) => setMysteryGenre(event.target.value)} required>
                    <option value="">Select</option>
                    <option>Romance 💕</option>
                    <option>Suspense 🕵️‍♀️</option>
                    <option>Spicy 🌶️</option>
                    <option>Romantasy 🧚🏼‍♀️</option>
                  </select>
                </label>
              )}

              {selectedProduct.asksLanguage && (
                <label className="product-option-field">
                  Language version
                  <select
                    value={selectedProductLanguage}
                    onChange={(event) => setSelectedProductLanguage(event.target.value)}
                    required
                  >
                    <option value="">Select</option>
                    <option>Spanish</option>
                    <option>English</option>
                    <option>German</option>
                  </select>
                </label>
              )}

              <div className="product-detail-quantity">
                <span>Quantity</span>
                <div className="quantity-control" aria-label={`${selectedProduct.name} quantity`}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={selectedProductQuantity <= 1}
                    onClick={() => setSelectedProductQuantity((quantity) => Math.max(1, quantity - 1))}
                  >
                    −
                  </button>
                  <span>{selectedProductQuantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={selectedProductQuantity >= 99}
                    onClick={() => setSelectedProductQuantity((quantity) => Math.min(99, quantity + 1))}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                className="product-share-button"
                type="button"
                onClick={() => shareProduct(selectedProduct)}
              >
                <span>↗</span> {t('share')}
              </button>

              <div className="product-detail-footer">
                <div className="product-detail-prices">
                  <strong>{formatEuro(getPriceValue(selectedProduct.price) * selectedProductQuantity)}</strong>
                </div>
                <button
                  className="primary-button"
                  type="button"
                  disabled={
                    selectedProduct.soldOut ||
                    (hasPersonalisation(selectedProduct, 'photo') && !personalisationPhoto?.photoKey) ||
                    (hasPersonalisation(selectedProduct, 'photoStyle') && !personalisationPhotoStyle) ||
                    isUploadingPersonalisationPhoto ||
                    (selectedProduct.asksGenre && !mysteryGenre) ||
                    (selectedProduct.asksLanguage && !selectedProductLanguage)
                  }
                  onClick={() => {
                    if (hasPersonalisation(selectedProduct, 'photo') && !personalisationPhoto?.photoKey) return
                    if (hasPersonalisation(selectedProduct, 'photoStyle') && !personalisationPhotoStyle) return
                    if (selectedProduct.asksGenre && !mysteryGenre) return
                    if (selectedProduct.asksLanguage && !selectedProductLanguage) return

                    const options = []
                    if (hasPersonalisation(selectedProduct, 'photo')) options.push(`Photo: ${personalisationPhoto.name}`)
                    if (hasPersonalisation(selectedProduct, 'photoStyle')) options.push(`Photo style: ${personalisationPhotoStyle}`)
                    if (selectedProduct.asksGenre) options.push(`Genre: ${mysteryGenre}`)
                    if (selectedProduct.asksLanguage) options.push(`Language: ${selectedProductLanguage}`)

                    const photoUpload = hasPersonalisation(selectedProduct, 'photo')
                      ? { photoKey: personalisationPhoto.photoKey, photoToken: personalisationPhoto.photoToken }
                      : null
                    addToCart(selectedProduct, options, selectedProductQuantity, photoUpload)
                    closeProductDetails()
                  }}
                >
                  {selectedProduct.soldOut ? 'Sold out' : 'Add to cart'}
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {isLogoOpen && (
        <div
          className="cart-overlay logo-image-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsLogoOpen(false)
          }}
        >
          <section className="logo-image-dialog" role="dialog" aria-modal="true" aria-label="Catty Creations logo">
            <button
              className="cart-close logo-image-close"
              type="button"
              aria-label="Close logo image"
              onClick={() => setIsLogoOpen(false)}
            >
              ×
            </button>
            <img className="logo-image-preview" src={logoPhoto} alt="Catty Creations logo" />
          </section>
        </div>
      )}

      {isCartOpen && (
        <div
          className="cart-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsCartOpen(false)
          }}
        >
          <section className="cart-dialog" id="cart-dialog" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <header className="cart-header">
              <div>
                <p className="eyebrow accent">Your selection</p>
                <h2 id="cart-title">
                  {checkoutComplete ? 'Order confirmed' : checkoutCanceled ? 'Checkout canceled' : 'Shopping cart'}
                </h2>
              </div>
              <button className="cart-close" type="button" aria-label="Close cart" onClick={() => setIsCartOpen(false)}>
                ×
              </button>
            </header>

            {checkoutComplete ? (
              <div className="checkout-success" role="status">
                <span className="success-mark">✓</span>
                <h3>Thank you for your order.</h3>
                <p>Your payment is confirmed. Thank you for supporting Catty Creations.</p>
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => {
                    setCheckoutComplete(false)
                    setIsCartOpen(false)
                  }}
                >
                  Continue shopping
                </button>
              </div>
            ) : isCheckingPayment ? (
              <div className="checkout-status-message" role="status">
                <p>Verifying your payment with Stripe…</p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="cart-empty">
                {checkoutError ? (
                  <>
                    <p className="checkout-error" role="alert">{checkoutError}</p>
                    <a href="mailto:contact@cattycreations.eu">Contact us about your order</a>
                  </>
                ) : (
                  <p>Your cart is empty.</p>
                )}
                <button className="secondary-button" type="button" onClick={() => setIsCartOpen(false)}>
                  Keep browsing
                </button>
              </div>
            ) : (
              <>
                {checkoutCanceled && (
                  <p className="checkout-status-message" role="status">
                    Checkout was canceled. Your items are still in your cart.
                  </p>
                )}
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <img src={item.image} alt="" />
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <div className="cart-item-prices">
                          {appliedPromoCode && <del>{item.price}</del>}
                          <strong>
                            {appliedPromoCode
                              ? formatEuro(getPromoDiscountedPriceValue(item.price, appliedPromoCode))
                              : item.price}
                          </strong>
                        </div>
                        {item.options?.map((option) => (
                          <p className="cart-option" key={option}>{option}</p>
                        ))}
                        <div className="quantity-control" aria-label={`${item.name} quantity`}>
                          <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => updateCartQuantity(item.id, -1)}>
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Add one ${item.name}`}
                            disabled={item.quantity >= 99}
                            onClick={() => updateCartQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="cart-item-total">
                        {appliedPromoCode && (
                          <del>{formatEuro(getPriceValue(item.price) * item.quantity)}</del>
                        )}
                        <strong>
                          {formatEuro(
                            (
                              appliedPromoCode
                                ? getPromoDiscountedPriceValue(item.price, appliedPromoCode)
                                : getPriceValue(item.price)
                            ) *
                            item.quantity
                          )}
                        </strong>
                      </div>
                    </article>
                  ))}
                </div>
                <form
                  className="checkout-form"
                  onSubmit={(event) => {
                    event.preventDefault()
                    startCheckout()
                  }}
                >
                  <div className="promo-code-entry">
                    <label htmlFor="promo-code">Promo code</label>
                    <div className="promo-code-row">
                      <input
                        id="promo-code"
                        type="text"
                        autoComplete="off"
                        autoCapitalize="characters"
                        maxLength={32}
                        placeholder="Enter code"
                        value={promoCodeInput}
                        onChange={(event) => {
                          setPromoCodeInput(event.target.value)
                          setAppliedPromoCode('')
                          setPromoCodeError('')
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            event.preventDefault()
                            applyPromoCode()
                          }
                        }}
                      />
                      <button
                        className="secondary-button"
                        type="button"
                        disabled={!promoCodeInput.trim()}
                        onClick={applyPromoCode}
                      >
                        Apply
                      </button>
                    </div>
                    {appliedPromoCode && (
                      <p className="promo-code-success" role="status">
                        {appliedPromoCode} applied: {promoCodeDiscountPercents.get(appliedPromoCode)}% off.
                      </p>
                    )}
                    {promoCodeError && <p className="checkout-error" role="alert">{promoCodeError}</p>}
                  </div>
                  <div className="cart-summary">
                    <span>{appliedPromoCode ? 'Subtotal (CHRISTMAS - 10%)' : 'Subtotal'}</span>
                    <strong>{formatEuro(cartTotal)}</strong>
                  </div>
                  <p className="checkout-note">Shipping is added at secure checkout. Payment is processed by Stripe.</p>
                  {checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}
                  {!checkoutApiUrl && (
                    <p className="checkout-note">Online checkout is not configured yet. Please contact us to place an order.</p>
                  )}
                  <button
                    className="primary-button checkout-button"
                    type="submit"
                    disabled={!checkoutApiUrl || isCheckoutLoading}
                  >
                    {isCheckoutLoading ? 'Connecting to Stripe…' : 'Continue to secure checkout'}
                  </button>
                </form>
              </>
            )}
          </section>
        </div>
      )}

      {isPromoPopupOpen && (
        <div
          className="cart-overlay christmas-promo-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsPromoPopupOpen(false)
          }}
        >
          <section
            className="christmas-promo-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="christmas-promo-title"
          >
            <button
              className="cart-close product-detail-close"
              type="button"
              aria-label="Close promotion"
              onClick={() => setIsPromoPopupOpen(false)}
            >
              ×
            </button>
            <p className="eyebrow accent">Christmas special</p>
            <h2 id="christmas-promo-title">10% off with code CHRISTMAS</h2>
            <p>Enter code CHRISTMAS in your cart for 10% off.</p>
            <button className="primary-button" type="button" onClick={() => setIsPromoPopupOpen(false)}>
              Shop now
            </button>
          </section>
        </div>
      )}

      </div>
    </>
  )
}

export default App
