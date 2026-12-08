import { useEffect, useMemo, useRef, useState } from 'react'
import { addCartItem as addItemToCart } from './cart.mjs'

const mugPhoto = 'https://i.etsystatic.com/9936032/r/il/a4f002/1663338967/il_570xN.1663338967_fhmr.jpg'
const coffeeMugPhoto = 'https://live.staticflickr.com/65535/33766651878_638c5c9699_b.jpg'
const totePhoto = 'https://live.staticflickr.com/7363/13240078724_7d5a4b49ae_b.jpg'
const hamperPhoto = 'https://live.staticflickr.com/65535/51616744162_979e6b8be9_b.jpg'
const giftBoxPhoto = 'https://live.staticflickr.com/5300/5473213508_350de4664c.jpg'
const teaHamperPhoto = 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg4ODg0MTktaW1hZ2Uta3d5bzk5Z3guanBn.jpg'
const bookCoffeePhoto = 'https://live.staticflickr.com/8543/29183443693_b793d66aa8_b.jpg'
const bookTeaPhoto = 'https://live.staticflickr.com/1727/41528789245_0b1030f12a_b.jpg'
const logoPhoto = '/images/brand/catty-creations-logo.jpeg'
const christmasHamperPhoto = '/images/products/christmas-hamper.jpeg'
const newChristmasHamperPhoto = '/images/products/christmas-hamper-new.jpeg'
const giftHamperPhoto = '/images/products/gift-hamper.jpeg'
const mysteryBookBundlePhoto = '/images/products/mystery-book-pack.jpeg'
const tumblersCategoryPhoto = '/images/products/classic-tumbler.jpeg'
const mugsCategoryPhoto = '/images/products/mug.jpeg'
const toteCategoryPhoto = '/images/products/tote-bag.jpeg'
const christmasEditionTumblerPhoto = '/images/products/christmas-edition-tumbler.jpeg'
const christmasEditionTumblerDesignPhoto = '/images/products/christmas-edition-tumbler-design.jpeg'
const cuteChristmasCatTumblerPhoto = '/images/products/cute-christmas-cat-tumbler.jpeg'
const cuteChristmasCatTumblerDesignPhoto = '/images/products/cute-christmas-cat-tumbler-design.jpeg'
const helloWinterTumblerPhoto = '/images/products/hello-winter-tumbler.jpeg'
const helloWinterTumblerDesignPhoto = '/images/products/hello-winter-tumbler-design.jpeg'
const christmasCookieTumblerPhoto = '/images/products/christmas-cookie-tumbler.jpeg'
const christmasCookieTumblerDesignPhoto = '/images/products/christmas-cookie-tumbler-design.jpeg'
const christmasCharmTumblerPhoto = '/images/products/christmas-charm-tumbler.jpeg'
const christmasCharmTumblerDesignPhoto = '/images/products/christmas-charm-tumbler-design.jpeg'

const categories = [
  { name: 'Mugs', count: '1 design', image: mugsCategoryPhoto },
  { name: 'Tumblers', count: '6 designs', image: tumblersCategoryPhoto },
  { name: 'Tote Bags', count: '1 design', image: toteCategoryPhoto },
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
    asksGenre: true,
    asksLanguage: true,
    bestseller: true,
  },
  {
    id: 1,
    name: 'Mug',
    price: '€19.00',
    category: 'Mugs',
    image: mugsCategoryPhoto,
    description: 'A classic mug for coffee, tea and other everyday drinks.',
    bestseller: true,
  },
  {
    id: 3,
    name: 'Classic Tumbler',
    price: '€22.00',
    category: 'Tumblers',
    image: tumblersCategoryPhoto,
    description: 'A classic tumbler for enjoying your favorite drinks.',
    bestseller: true,
  },
  {
    id: 12,
    name: 'Christmas Santa',
    price: '€22.00',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: christmasEditionTumblerPhoto,
    gallery: [{
      src: christmasEditionTumblerDesignPhoto,
      alt: 'Close-up of the Christmas Santa tumbler design sheet',
    }],
    description: 'A festive glass tumbler decorated with cheerful Santa and Christmas details.',
  },
  {
    id: 13,
    name: 'Cute Christmas Cat',
    price: '€22.00',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: cuteChristmasCatTumblerPhoto,
    gallery: [{
      src: cuteChristmasCatTumblerDesignPhoto,
      alt: 'Cute Christmas cat tumbler design sheet',
    }],
    description: 'A cheerful glass tumbler featuring adorable black cats in festive Christmas outfits.',
  },
  {
    id: 14,
    name: 'Hello Winter',
    price: '€22.00',
    tag: 'Winter Edition',
    category: 'Tumblers',
    image: helloWinterTumblerPhoto,
    gallery: [{
      src: helloWinterTumblerDesignPhoto,
      alt: 'Hello Winter tumbler design sheet',
    }],
    description: 'A cozy glass tumbler decorated with snowy blue winter accessories and Hello Winter lettering.',
  },
  {
    id: 15,
    name: 'Christmas Cookie',
    price: '€22.00',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: christmasCookieTumblerPhoto,
    gallery: [{
      src: christmasCookieTumblerDesignPhoto,
      alt: 'Christmas cookie tumbler design sheet',
    }],
    description: 'A festive glass tumbler decorated with Christmas cookies, trees, stars and Merry Christmas lettering.',
  },
  {
    id: 16,
    name: 'Christmas Charm',
    price: '€22.00',
    tag: 'Christmas Edition',
    category: 'Tumblers',
    image: christmasCharmTumblerPhoto,
    gallery: [{
      src: christmasCharmTumblerDesignPhoto,
      alt: 'Christmas charm tumbler design sheet',
    }],
    description: 'A festive glass tumbler decorated with Santa, gingerbread, stockings, gifts and Merry Christmas lettering.',
  },
  {
    id: 5,
    name: 'Tote Bag',
    price: '€24.00',
    category: 'Tote Bags',
    image: toteCategoryPhoto,
    description: 'A practical tote bag for carrying everyday essentials.',
    bestseller: true,
  },
  {
    id: 11,
    name: 'Christmas Hamper',
    price: '€49.90',
    tag: 'Limited Edition',
    category: 'Gift Hampers',
    image: newChristmasHamperPhoto,
    description: 'A festive Secret Book gift set with reading accessories, a glass tumbler and straw, straw cleaner, coaster, tote bag and candle.',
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

const reasons = [
  'Premium personalisation for meaningful gifting',
  'Small-batch production with European quality standards',
  'Thoughtful packaging for gifting occasions all year round',
  'Curated book selections',
]

const reviews = [
  {
    text: 'A lovely little box full of cozy surprises and thoughtful extras. Everything inside made me smile!',
    name: 'Roshan',
    image: 'https://cdn.shopify.com/s/files/1/0909/4067/0300/files/93B409FF-67C5-4B9E-A98C-A6C165AAA924_140x140.jpg?v=1776159703',
    imageAlt: 'Mystery reader box',
  },
  {
    text: 'Such a charming package with excellent quality, and it arrived really quickly. I adored the book and its thoughtful extras - it’s a wonderful gift for yourself or someone special.',
    name: 'Elina',
    image: mysteryBookBundlePhoto,
    imageAlt: 'Mystery book bundle',
  },
  {
    text: 'I love it and can’t wait to dive into the book!',
    name: 'Christian',
  },
]

const sellerBenefits = [
  'EU market-entry support for small businesses based outside the EU',
  'Manufacturing, packing, and delivery coordinated for your products',
  'Legal representation for EU packaging EPR requirements',
  'Keep full control of your brand, designs, and product choices',
  'Pre-shipment checks for print quality and order accuracy',
]

const tabs = ['Catalogue', 'Fulfillment Services']
const productFilters = ['All', 'Mugs', 'Tumblers', 'Tote Bags', 'Gift Hampers', 'Mystery Books']
const checkoutApiUrl = import.meta.env.VITE_CHECKOUT_API_URL?.replace(/\/+$/, '')
const checkoutCartStorageKey = 'catty-creations-checkout-cart'
const getPriceValue = (price) => Number(price.replace(/[^\d.]/g, ''))
const formatEuro = (amount) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(amount)

function App({ initialTab = 'Catalogue' }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [activePolicy, setActivePolicy] = useState(null)
  const [isLogoOpen, setIsLogoOpen] = useState(false)
  const [checkoutComplete, setCheckoutComplete] = useState(false)
  const [checkoutCanceled, setCheckoutCanceled] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false)
  const [isCheckingPayment, setIsCheckingPayment] = useState(false)
  const checkoutRequestStarted = useRef(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [personalisationName, setPersonalisationName] = useState('')
  const [personalisationPhoto, setPersonalisationPhoto] = useState(null)
  const [mysteryGenre, setMysteryGenre] = useState('')
  const [selectedProductLanguage, setSelectedProductLanguage] = useState('')
  const [selectedProductQuantity, setSelectedProductQuantity] = useState(1)
  const [selectedProductImageIndex, setSelectedProductImageIndex] = useState(0)
  const [showBestsellers, setShowBestsellers] = useState(false)

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => total + getPriceValue(item.price) * item.quantity, 0)
  const selectedProductImages = selectedProduct
    ? [{ src: selectedProduct.image, alt: selectedProduct.name }, ...(selectedProduct.gallery ?? [])]
    : []

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const checkoutResult = params.get('checkout')
    if (!checkoutResult) return undefined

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
          if (!Array.isArray(parsedCart)) throw new Error('Saved cart is invalid.')
          setCartItems(parsedCart.map((item, index) => {
            const product = products.find((candidate) => candidate.id === item.productId)
            if (
              !product ||
              !Number.isInteger(item.quantity) ||
              item.quantity < 1 ||
              item.quantity > 99 ||
              !Array.isArray(item.options) ||
              item.options.length > 5 ||
              item.options.some((option) => typeof option !== 'string' || option.length > 100)
            ) {
              throw new Error('Saved cart is invalid.')
            }
            return { ...product, productId: product.id, id: `restored-${index}`, quantity: item.quantity, options: item.options }
          }))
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
    if (!isCartOpen && !selectedProduct && !activePolicy && !isLogoOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false)
        setActivePolicy(null)
        setIsLogoOpen(false)
        closeProductDetails()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isCartOpen, activePolicy, isLogoOpen, selectedProduct])

  const markets = useMemo(
    () => ({
      Catalogue: 'Personalised gifts, thoughtful bundles & good books.',
      'Fulfillment Services': 'Your route into the EU market as a business based outside the EU.',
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
    setPersonalisationName('')
    setPersonalisationPhoto(null)
    setMysteryGenre('')
    setSelectedProductLanguage('')
    setSelectedProductQuantity(1)
    setSelectedProductImageIndex(0)
    setSelectedProduct(product)
  }

  const closeProductDetails = () => {
    setSelectedProduct(null)
    setPersonalisationName('')
    setPersonalisationPhoto(null)
    setMysteryGenre('')
    setSelectedProductLanguage('')
    setSelectedProductQuantity(1)
    setSelectedProductImageIndex(0)
  }

  const addToCart = (product, options = [], quantityToAdd = 1) => {
    setCheckoutComplete(false)
    setCheckoutCanceled(false)
    setCheckoutError('')
    setCartItems((currentItems) => addItemToCart(currentItems, product, options, quantityToAdd))
  }

  const shareChristmasHamper = async () => {
    const shareData = {
      title: 'Christmas Hamper',
      text: 'Christmas Hamper - €49.90',
      url: window.location.href,
    }

    if (navigator.share) {
      await navigator.share(shareData)
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href)
    }
  }

  const updateCartQuantity = (productId, change) => {
    setCartItems((currentItems) => currentItems.flatMap((item) => {
      if (item.id !== productId) return [item]
      const quantity = Math.min(99, item.quantity + change)
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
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
    }))

    checkoutRequestStarted.current = true
    try {
      window.sessionStorage.setItem(checkoutCartStorageKey, JSON.stringify(items))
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
        body: JSON.stringify({ items }),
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
    <div className="page-shell">
      <header className="topbar">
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
              return <a key={tab} className={className} href="/fulfillment-services/">{tab}</a>
            }
            if (initialTab === 'Fulfillment Services') {
              return <a key={tab} className={className} href="/">{tab}</a>
            }
            return (
              <button
                key={tab}
                className={className}
                onClick={() => setActiveTab(tab)}
                type="button"
              >
                {tab}
              </button>
            )
          })}
        </nav>

        <div className="nav-actions">
          <button className="link-button" type="button">Search</button>
          <button
            className="primary-button"
            type="button"
            aria-expanded={isCartOpen}
            aria-controls="cart-dialog"
            onClick={() => {
              setCheckoutComplete(false)
              setIsCartOpen(true)
            }}
          >
            Cart ({cartCount})
          </button>
        </div>
      </header>

      <main>
        <section className={activeTab === 'Fulfillment Services' ? 'hero seller-hero' : 'hero'}>
          <div className="hero-copy">
            <h2>{markets[activeTab]}</h2>
            <p className="subtext">
              {activeTab === 'Fulfillment Services'
                ? 'We handle manufacturing, packing, delivery, and EU packaging EPR representation—while you keep full control of your brand and products.'
                : 'Personalised mugs, custom tote bags, curated hampers and literary treasures — all built to feel premium, intentional and gift-worthy.'}
            </p>
            <div className="cta-row">
              <button
                className="primary-button large"
                type="button"
                onClick={activeTab === 'Fulfillment Services' ? scrollToFulfillmentDetails : scrollToCatalog}
              >
                {activeTab === 'Fulfillment Services' ? 'See service details' : 'Shop the collection'}
              </button>
            </div>

          </div>

          {activeTab === 'Catalogue' && (
            <div className="hero-visual" aria-label="Featured products collage">
              <button
                className="product-card large-card hero-product-button"
                type="button"
                aria-label="Browse Christmas hamper"
                onClick={() => browseCategory('Gift Hampers')}
              >
                <img src={newChristmasHamperPhoto} alt="" />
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
              <h3>Bring your non-EU business to EU customers</h3>
              <p>
                We help businesses based outside the EU sell to customers across the EU. We coordinate manufacturing, packing, and delivery, and act as your legal representative for EU packaging EPR requirements. You keep control of your brand and the products sold to your customers.
              </p>
              <ul className="seller-benefits">
                {sellerBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {activeTab === 'Fulfillment Services' && (
          <section className="seller-support" id="fulfillment-details">
            <h3>Fulfillment, clearly</h3>
            <div className="seller-cards">
              <article className="seller-card">
                <h4>Who it’s for</h4>
                <p>Businesses based outside the EU that want to reach EU customers while selling under their own brand.</p>
              </article>
              <article className="seller-card">
                <h4>What’s included</h4>
                <ul className="seller-service-list">
                  <li>Manufacturing to your product requirements</li>
                  <li>Packing and delivery to your EU customers</li>
                  <li>Legal representation for EU packaging EPR requirements</li>
                  <li>Your brand and product choices stay under your control</li>
                  <li>Pre-shipment quality checks</li>
                </ul>
              </article>
              <article className="seller-card">
                <h4>Minimums &amp; turnaround</h4>
                <p><strong>No minimum order.</strong></p>
                <p>Typical turnaround is <strong>3–4 days</strong>. We’ll confirm the schedule and delivery timing for your project.</p>
                <a
                  className="seller-inquiry-link"
                  href="mailto:contact@cattycreations.eu?subject=Fulfillment%20Services%20Inquiry"
                >
                  Ask about your project <span aria-hidden="true">↗</span>
                </a>
                <p className="seller-inquiry-note">Tell us about your products, brand, target EU countries, and ideal launch date.</p>
              </article>
            </div>
          </section>
        )}

        {activeTab === 'Fulfillment Services' && (
          <section className="seller-products">
            <h3>Products We Cover</h3>
            <div className="seller-product-grid">
              {categories.map((item) => (
                <div key={item.name} className="seller-product-item">
                  <img src={item.image} alt="" />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'Fulfillment Services' && (
          <section className="seller-exclusions">
            <h3>Products Not Included in Fulfillment Services</h3>
            <div className="seller-product-grid">
              <div className="seller-product-item">
                <span className="seller-product-icon" aria-hidden="true">💄</span>
                <span>Cosmetic items</span>
              </div>
              <div className="seller-product-item">
                <span className="seller-product-icon" aria-hidden="true">🥫</span>
                <span>Consumable goods</span>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'Catalogue' && <section id="catalog" className="catalog-section">
          <section className="christmas-hamper" id="christmas-hamper">
            <div className="hamper-gallery">
              <div className="hamper-main-image">
                <img src={newChristmasHamperPhoto} alt="Christmas hamper" />
                <span className="hamper-badge">Christmas Hamper</span>
              </div>
            </div>

            <div className="hamper-details">
              <p className="eyebrow accent">🎄 Limited holiday edition</p>
              <h3>Christmas Hamper</h3>
              <p className="hamper-intro">
                The most special hamper of the year! A festive Christmas edition, perfect for giving to someone you love or enjoying yourself.
              </p>

              <div className="hamper-price">
                <span>Regular price</span>
                <strong>€49.90</strong>
                <small>Taxes included. Shipping calculated at checkout.</small>
              </div>

              <div className="hamper-includes">
                <h4>What's included</h4>
                <ul>
                  <li>Secret Book with reading accessories</li>
                  <li>Glass tumbler with glass straw</li>
                  <li>Straw cleaner and coaster</li>
                  <li>Tote bag</li>
                  <li>Candle</li>
                </ul>
              </div>

              <button
                className="primary-button hamper-add"
                type="button"
                onClick={() => openProductDetails(products.find((product) => product.id === 11))}
              >
                Customize and add to cart
              </button>

              <button className="hamper-share" type="button" onClick={shareChristmasHamper}>
                <span>↗</span> Share
              </button>
            </div>
          </section>

          <div className="section-header" id="catalog-products">
            <div>
              <h3>{showBestsellers ? 'Bestsellers' : selectedCategory === 'All' ? 'By Category' : selectedCategory}</h3>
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
              Bestsellers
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
                {filter}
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
                  <h3>{item.name}</h3>
                  <p>{item.count}</p>
                </div>
              </button>
            ))}
          </section>}

          {filteredProducts.length > 0 && <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-item">
                <button className="product-open" type="button" onClick={() => openProductDetails(product)}>
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.name} />
                    {product.tag && <span className="product-tag">{product.tag}</span>}
                  </div>
                  <div className="product-meta">
                    <div>
                      <h4>{product.name}</h4>
                    </div>
                    <strong>{product.price}</strong>
                  </div>
                </button>
                <div className="product-actions">
                  <button className="add-to-cart" type="button" onClick={() => openProductDetails(product)}>
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>}
        </section>}

        {activeTab === 'Catalogue' && <section className="feature-band">
          <div className="feature-copy">
            <p className="eyebrow accent">Why customers choose us</p>
            <h3>Beautiful design meets thoughtful fulfilment</h3>
          </div>
          <div className="feature-list">
            {reasons.map((reason) => (
              <div key={reason} className="feature-item">
                <span className="checkmark">✓</span>
                <p>{reason}</p>
              </div>
            ))}
          </div>
        </section>}

        <section className="reviews-section" aria-labelledby="reviews-title">
          <h3 id="reviews-title">Reviews</h3>
          <div className="review-grid">
            {reviews.map((review) => (
              <article className={review.image ? 'review-card has-image' : 'review-card'} key={review.name}>
                <div>
                  <p className="review-stars" role="img" aria-label="5 out of 5 stars">★★★★★</p>
                  <p>{review.text}</p>
                  <p className="review-author">{review.name}</p>
                </div>
                {review.image && <img src={review.image} alt={review.imageAlt} />}
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact-us">
          <h3>Contact Us</h3>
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
                  {activePolicy === 'privacy'
                    ? 'Your information'
                    : activePolicy === 'refund'
                      ? 'Returns & refunds'
                      : 'Business information'}
                </p>
                <h2 id={`${activePolicy}-policy-title`}>
                  {activePolicy === 'privacy'
                    ? 'Privacy Policy'
                    : activePolicy === 'refund'
                      ? 'Refund Policy'
                      : 'Imprint'}
                </h2>
                {activePolicy !== 'imprint' && <p className="policy-date">Last updated: December 5, 2026</p>}
              </header>

              {activePolicy === 'privacy' ? (
                <>
                  <p>
                    This policy explains how Catty Creations handles information when you visit this website or contact us.
                    It reflects the features currently available on this site.
                  </p>

                  <h3>Information you provide</h3>
                  <p>
                    When you check out, Stripe collects the contact, delivery and payment information needed to process your order. Your
                    payment details are entered on Stripe's hosted checkout and are not stored by this website. Catty Creations receives
                    order and delivery details through Stripe so we can manage and fulfil your purchase. Stripe processes this information
                    under its own privacy policy.
                  </p>
                  <p>
                    If you contact us by email, we receive the information and message you choose to include so we can respond.
                  </p>

                  <h3>Technical information and third parties</h3>
                  <p>
                    This site is hosted on GitHub Pages. The site also loads some fonts and images from third-party providers, including
                    Google Fonts and image hosts. Those providers may receive technical information, such as your IP address, when your
                    browser requests their content. Their own privacy policies apply to that information.
                  </p>
                  <p>
                    Payments are processed by Stripe. This site does not use customer accounts, analytics, or advertising tools.
                  </p>

                  <h3>Cookies</h3>
                  <p>
                    The site does not intentionally set analytics or advertising cookies. Your browser and hosting or content providers
                    may use technical storage or processes to deliver their services. Stripe may use cookies or similar technologies on
                    its hosted checkout. You can manage cookies through your browser settings.
                  </p>

                  <h3>Use, retention and security</h3>
                  <p>
                    Stripe processes checkout information and payment details. Catty Creations uses order and delivery information received
                    through Stripe to manage and fulfil orders and meet applicable obligations. Information you send to us by email is used
                    to reply and is kept only as needed for that communication or to meet applicable obligations. We take reasonable care
                    with messages we receive, but email and internet communications cannot be guaranteed to be completely secure.
                  </p>

                  <h3>Your choices and rights</h3>
                  <p>
                    Depending on where you live, you may have rights to access, correct or delete personal information, restrict or object
                    to certain processing, or request a copy of your information. Contact us to make a request; we may need to verify your
                    identity. You may also contact your local data protection authority.
                  </p>

                  <h3>Changes to this policy</h3>
                  <p>
                    We may update this policy when the site or our practices change. Any revision will be posted here with a new update date.
                  </p>

                  <h3>Contact us</h3>
                  <p>
                    Questions or privacy requests? Email us at{' '}
                    <a href="mailto:contact@cattycreations.eu">contact@cattycreations.eu</a>.
                  </p>
                </>
              ) : activePolicy === 'refund' ? (
                <>
                  <p>
                    This policy explains how to request a cancellation, return, or refund. It does not reduce any rights you have under
                    applicable consumer law.
                  </p>

                  <h3>Cancellations</h3>
                  <p>
                    If you need to cancel an order, email us as soon as possible with your order details. We may be unable to stop an order
                    that has already been prepared or dispatched. This does not affect any statutory cancellation or withdrawal rights.
                  </p>

                  <h3>Returns and withdrawal rights</h3>
                  <p>
                    Where applicable law gives you a right to withdraw from an online purchase, you may exercise it within the period
                    provided by that law. For many EU distance purchases, this period is 14 days after receiving the goods. Exceptions may
                    apply, including to goods made to your specifications or clearly personalised. Please contact us before returning an
                    item so we can provide return instructions.
                  </p>

                  <h3>Faulty, damaged, or incorrect items</h3>
                  <p>
                    If your order arrives faulty, damaged, or incorrect, email us with your order details and a description of the issue.
                    We will review the matter and provide any remedy required by applicable law.
                  </p>

                  <h3>Refunds</h3>
                  <p>
                    Where a refund is due, it will be issued to the original payment method. The time it takes to appear may depend on
                    your payment provider or bank. Any return costs and delivery charges will be handled in accordance with applicable law.
                  </p>

                  <h3>Contact us</h3>
                  <p>
                    To request a cancellation, return, or refund, email{' '}
                    <a href="mailto:contact@cattycreations.eu">contact@cattycreations.eu</a> and include your order details.
                  </p>
                </>
              ) : (
                <>
                  <h3>Catty Creations</h3>
                  <p>Location: Berlin, Germany</p>
                  <p>
                    Email: <a href="mailto:contact@cattycreations.eu">contact@cattycreations.eu</a>
                  </p>
                  <p>
                    VAT status: Small-business scheme (Kleinunternehmerregelung); no VAT is charged. VAT ID application pending.
                  </p>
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
          <button type="button" onClick={() => setActivePolicy('privacy')}>Privacy Policy</button>
          <button type="button" onClick={() => setActivePolicy('refund')}>Refund Policy</button>
          <button type="button" onClick={() => setActivePolicy('imprint')}>Imprint</button>
          <a href="mailto:contact@cattycreations.eu" aria-label="Email contact@cattycreations.eu">
            Contact Us: contact@cattycreations.eu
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
              {selectedProduct.description && (
                <p className="product-detail-description">{selectedProduct.description}</p>
              )}

              {selectedProduct.personalisation === 'name' && (
                <label className="product-option-field">
                  Name to print
                  <input
                    type="text"
                    value={personalisationName}
                    onChange={(event) => setPersonalisationName(event.target.value)}
                    placeholder="Enter the name"
                    required
                  />
                </label>
              )}

              {selectedProduct.personalisation === 'photo' && (
                <label className="product-option-field">
                  Photo to print
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => setPersonalisationPhoto(event.target.files?.[0] || null)}
                    required
                  />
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

              <div className="product-detail-footer">
                <strong>{formatEuro(getPriceValue(selectedProduct.price) * selectedProductQuantity)}</strong>
                <button
                  className="primary-button"
                  type="button"
                  disabled={
                    (selectedProduct.personalisation === 'name' && !personalisationName.trim()) ||
                    (selectedProduct.personalisation === 'photo' && !personalisationPhoto) ||
                    (selectedProduct.asksGenre && !mysteryGenre) ||
                    (selectedProduct.asksLanguage && !selectedProductLanguage)
                  }
                  onClick={() => {
                    if (selectedProduct.personalisation === 'name' && !personalisationName.trim()) return
                    if (selectedProduct.personalisation === 'photo' && !personalisationPhoto) return
                    if (selectedProduct.asksGenre && !mysteryGenre) return
                    if (selectedProduct.asksLanguage && !selectedProductLanguage) return

                    const options = []
                    if (selectedProduct.personalisation === 'name') options.push(`Name: ${personalisationName.trim()}`)
                    if (selectedProduct.personalisation === 'photo') options.push(`Photo: ${personalisationPhoto.name}`)
                    if (selectedProduct.asksGenre) options.push(`Genre: ${mysteryGenre}`)
                    if (selectedProduct.asksLanguage) options.push(`Language: ${selectedProductLanguage}`)

                    addToCart(selectedProduct, options, selectedProductQuantity)
                    closeProductDetails()
                  }}
                >
                  Add to cart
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
                        <p>{item.price}</p>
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
                      <strong>{formatEuro(getPriceValue(item.price) * item.quantity)}</strong>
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
                  <div className="cart-summary">
                    <span>Subtotal</span>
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
    </div>
  )
}

export default App
