import { useEffect, useMemo, useState } from 'react'

const mugPhoto = 'https://i.etsystatic.com/9936032/r/il/a4f002/1663338967/il_570xN.1663338967_fhmr.jpg'
const photoMugPhoto = 'https://static-assets-prod.fnp.com/images/pr/l/v20250523104322/personalised-warm-nostalgia-mug_3.jpg'
const coffeeMugPhoto = 'https://live.staticflickr.com/65535/33766651878_638c5c9699_b.jpg'
const totePhoto = 'https://live.staticflickr.com/7363/13240078724_7d5a4b49ae_b.jpg'
const cameraTotePhoto = 'https://live.staticflickr.com/915/28554102647_aa4da54657_b.jpg'
const hamperPhoto = 'https://live.staticflickr.com/65535/51616744162_979e6b8be9_b.jpg'
const giftBoxPhoto = 'https://live.staticflickr.com/5300/5473213508_350de4664c.jpg'
const teaHamperPhoto = 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg4ODg0MTktaW1hZ2Uta3d5bzk5Z3guanBn.jpg'
const bookPhoto = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200&q=85'
const bookCoffeePhoto = 'https://live.staticflickr.com/8543/29183443693_b793d66aa8_b.jpg'
const bookTeaPhoto = 'https://live.staticflickr.com/1727/41528789245_0b1030f12a_b.jpg'
const christmasHamperPhoto = 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1400&q=85'
const tumblerPhoto = 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1200&q=85'
const clearTumblerPhoto = 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=85'

const categories = [
  { name: 'Mugs', count: '2 designs', image: mugPhoto },
  { name: 'Tumblers', count: '2 designs', image: tumblerPhoto },
  { name: 'Tote Bags', count: '2 designs', image: totePhoto },
  { name: 'Gift Hampers', count: '1 bundle', image: christmasHamperPhoto },
  { name: 'Mystery Books', count: '2 titles', image: bookPhoto },
]

const products = [
  {
    id: 1,
    name: 'Personalised Name Mug',
    price: '€19.00',
    tag: 'Best seller',
    tone: 'Stoneware',
    category: 'Mugs',
    image: mugPhoto,
    description: 'A smooth stoneware mug personalised with the name of your choice, finished in a warm neutral glaze.',
    personalisation: 'name',
  },
  {
    id: 2,
    name: 'Personalised Photo Mug',
    price: '€19.50',
    tag: 'Personalised',
    tone: 'Ceramic',
    category: 'Mugs',
    image: photoMugPhoto,
    description: 'A personalised ceramic mug with your chosen photo, making it a thoughtful everyday gift.',
    personalisation: 'photo',
  },
  {
    id: 3,
    name: 'Classic Insulated Tumbler',
    price: '€22.00',
    tag: 'Everyday essential',
    tone: 'Stainless steel',
    category: 'Tumblers',
    image: tumblerPhoto,
    description: 'A reusable insulated tumbler that keeps drinks at the right temperature while you travel, work or read.',
  },
  {
    id: 4,
    name: 'Crystal Glass Tumbler',
    price: '€18.50',
    tag: 'Hand finished',
    tone: 'Glass',
    category: 'Tumblers',
    image: clearTumblerPhoto,
    description: 'A clear glass tumbler with a clean silhouette, ideal for cold drinks and beautifully styled coffee tables.',
  },
  {
    id: 5,
    name: 'Floral Print Tote',
    price: '€24.00',
    tag: 'Limited drop',
    tone: 'Cotton canvas',
    category: 'Tote Bags',
    image: totePhoto,
    description: 'A sturdy cotton-canvas tote with a floral print, offering plenty of room for books, errands and weekend essentials.',
  },
  {
    id: 6,
    name: 'Camera Print Tote',
    price: '€22.00',
    tag: 'Reader favourite',
    tone: 'Canvas',
    category: 'Tote Bags',
    image: cameraTotePhoto,
    description: 'A practical canvas tote decorated with a nostalgic camera print for days spent exploring or browsing bookshops.',
  },
  {
    id: 8,
    name: 'Christmas Special Edition Hamper',
    price: '€49.90',
    tag: 'Limited Christmas edition',
    tone: 'Curated gift hamper',
    category: 'Gift Hampers',
    image: christmasHamperPhoto,
    description: 'A festive reading hamper with a Secret Book, hand-decorated accessories, a mini tote and a handmade Christmas candle.',
  },
  {
    id: 9,
    name: 'Mystery Poetry Book',
    price: '€12.50',
    tag: 'Pre-loved',
    tone: 'Paperback',
    category: 'Mystery Books',
    image: bookPhoto,
    description: 'A thoughtfully selected pre-loved poetry book for quiet reading moments and reflective gifting.',
    asksGenre: true,
  },
  {
    id: 10,
    name: 'Mystery Book Pack',
    price: '€18.50',
    tag: 'Curated',
    tone: 'Book bundle',
    category: 'Mystery Books',
    image: bookCoffeePhoto,
    description: 'A paired collection of pre-loved poetry and classic literature, curated for a thoughtful reading gift.',
    asksGenre: true,
  },
]

const reasons = [
  'Premium personalisation for meaningful gifting',
  'Small-batch production with European quality standards',
  'Thoughtful packaging for gifting occasions all year round',
  'Curated finds and sustainable pre-loved book selections',
]

const sellers = [
  { title: 'EU market access', text: 'Unlock a fast path into Germany and the wider EU through a compliant, Germany-based fulfilment partner.' },
  { title: 'Full design control', text: 'Keep ownership of your artwork, print setup and product variations while we handle production and packaging.' },
  { title: 'Pre-shipment quality checks', text: 'Every item can be checked before dispatch to confirm print quality, pack accuracy and order completeness.' },
]

const sellerBenefits = [
  'Launch into the EU market with Germany-based fulfilment support',
  'Retain full creative control over design, artwork, and product variations',
  'Build custom print-on-demand collections without handling local logistics',
  'Review quality and pack accuracy before each order ships',
  'Offer premium gift bundles, personalisation and branded packaging',
  'Scale with a marketplace model that can later include non-EU sellers and local EU partners',
]

const tabs = ['Shop', 'For sellers']
const productFilters = ['All', 'Mugs', 'Tumblers', 'Tote Bags', 'Gift Hampers', 'Mystery Books']
const getPriceValue = (price) => Number(price.replace(/[^\d.]/g, ''))
const formatEuro = (amount) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(amount)

function App() {
  const [activeTab, setActiveTab] = useState('Shop')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [checkoutComplete, setCheckoutComplete] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [personalisationName, setPersonalisationName] = useState('')
  const [personalisationPhoto, setPersonalisationPhoto] = useState(null)
  const [mysteryGenre, setMysteryGenre] = useState('')
  const [hamperQuantity, setHamperQuantity] = useState(1)
  const [hamperGenre, setHamperGenre] = useState('')
  const [hamperLanguage, setHamperLanguage] = useState('')
  const [hamperAge, setHamperAge] = useState('')
  const [hamperGift, setHamperGift] = useState('')
  const [hamperExcludedBooks, setHamperExcludedBooks] = useState('')
  const [hamperDedication, setHamperDedication] = useState('')

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => total + getPriceValue(item.price) * item.quantity, 0)

  useEffect(() => {
    if (!isCartOpen && !selectedProduct) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false)
        closeProductDetails()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isCartOpen, selectedProduct])

  const markets = useMemo(
    () => ({
      Shop: 'The best in personalised gifts, thoughtful bundles and heritage book finds.',
      'For sellers': 'Built for non-EU businesses that want fulfilment, packaging and EU market readiness in Germany.',
    }),
    []
  )

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory)

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const openProductDetails = (product) => {
    setPersonalisationName('')
    setPersonalisationPhoto(null)
    setMysteryGenre('')
    setSelectedProduct(product)
  }

  const closeProductDetails = () => {
    setSelectedProduct(null)
    setPersonalisationName('')
    setPersonalisationPhoto(null)
    setMysteryGenre('')
  }

  const addToCart = (product, options = []) => {
    setCheckoutComplete(false)
    setCartItems((currentItems) => {
      if (options.length > 0) {
        return [...currentItems, {
          ...product,
          id: `${product.id}-${Date.now()}`,
          quantity: 1,
          options,
        }]
      }

      const existingItem = currentItems.find((item) => item.id === product.id)
      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...currentItems, { ...product, quantity: 1 }]
    })
  }

  const addChristmasHamperToCart = () => {
    const hamper = products.find((product) => product.id === 8)
    const options = [
      hamperGenre && `Genre: ${hamperGenre}`,
      hamperLanguage && `Language: ${hamperLanguage}`,
      hamperAge && `Reader's age: ${hamperAge}`,
      hamperGift && `Gift: ${hamperGift}`,
      hamperExcludedBooks && `Books not to receive: ${hamperExcludedBooks}`,
      hamperDedication && `Card dedication: ${hamperDedication}`,
    ].filter(Boolean)

    setCheckoutComplete(false)
    setCartItems((currentItems) => [
      ...currentItems,
      {
        ...hamper,
        id: `christmas-hamper-${Date.now()}`,
        quantity: hamperQuantity,
        options,
      },
    ])
  }

  const shareChristmasHamper = async () => {
    const shareData = {
      title: 'Christmas Special Edition Hamper',
      text: 'Christmas Special Edition Hamper - €49.90',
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
      const quantity = item.quantity + change
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
  }

  const completeCheckout = () => {
    setCartItems([])
    setCheckoutComplete(true)
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-mark">C</div>
          <div>
            <p className="eyebrow">Gifted finds</p>
            <h1>Catty Creations</h1>
          </div>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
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
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow accent">Thoughtful gifts, beautifully made</p>
            <h2>{markets[activeTab]}</h2>
            <p className="subtext">
              Personalised mugs, custom tote bags, curated hampers and literary treasures — all built to feel premium, intentional and gift-worthy.
            </p>
            <div className="cta-row">
              <button className="primary-button large" type="button" onClick={scrollToCatalog}>
                Shop the collection
              </button>
              <button className="secondary-button large" type="button">
                Meet our sellers
              </button>
            </div>

            <div className="stats-row">
              <div>
                <strong>12k+</strong>
                <span>happy gift shoppers</span>
              </div>
              <div>
                <strong>4.9/5</strong>
                <span>average rating</span>
              </div>
              <div>
                <strong>48h</strong>
                <span>dispatch window</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Featured products collage">
            <div className="product-card large-card">
              <img src={hamperPhoto} alt="Gift hamper" />
            </div>
            <div className="mini-stack">
              <div className="product-card small-card">
                <img src={mugPhoto} alt="Personalised mug" />
              </div>
              <div className="pill-card">
                <span>Gift ready</span>
                <strong>Curated bundles</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="categories">
          {categories.map((item) => (
            <button
              key={item.name}
              type="button"
              className="category-card category-button"
              onClick={() => {
                setActiveTab('Shop')
                setSelectedCategory(item.name)
                scrollToCatalog()
              }}
            >
              <img src={item.image} alt={item.name} />
              <div className="category-copy">
                <h3>{item.name}</h3>
                <p>{item.count}</p>
              </div>
            </button>
          ))}
        </section>

        <section className="christmas-hamper" id="christmas-hamper">
          <div className="hamper-gallery">
            <div className="hamper-main-image">
              <img src={christmasHamperPhoto} alt="Christmas special edition gift hamper" />
              <span className="hamper-badge">Christmas Special Edition</span>
            </div>
          </div>

          <div className="hamper-details">
            <p className="eyebrow accent">🎄 Limited holiday edition</p>
            <h3>Christmas Special Edition Hamper</h3>
            <p className="hamper-intro">
              The most special hamper of the year! A festive Christmas edition, perfect for treating yourself or someone you love.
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
                <li>Hand-decorated Christmas glass tumbler with glass straw</li>
                <li>Random straw stopper and coaster</li>
                <li>Hand-decorated mini Christmas tote bag</li>
                <li>Handmade candle with a Christmas cookie scent</li>
              </ul>
            </div>

            <div className="hamper-form">
              <label>
                Choose the genre
                <select value={hamperGenre} onChange={(event) => setHamperGenre(event.target.value)}>
                  <option value="">Select</option>
                  <option>Romance 💕</option>
                  <option>Suspense 🕵️‍♀️</option>
                  <option>Spicy 🌶️</option>
                  <option>Romantasy 🧚🏼‍♀️</option>
                </select>
              </label>

              <label>
                Language version
                <select value={hamperLanguage} onChange={(event) => setHamperLanguage(event.target.value)}>
                  <option value="">Select</option>
                  <option>Spanish</option>
                  <option>English</option>
                </select>
              </label>

              <label>
                Reader's age
                <select value={hamperAge} onChange={(event) => setHamperAge(event.target.value)}>
                  <option value="">Select</option>
                  <option>12-14 years</option>
                  <option>15-17 years</option>
                  <option>18-21 years</option>
                  <option>22-35 years</option>
                  <option>36-50 years</option>
                  <option>50+ years</option>
                </select>
              </label>

              <label>
                Is it a gift for you or someone else?
                <select value={hamperGift} onChange={(event) => setHamperGift(event.target.value)}>
                  <option value="">Select</option>
                  <option>It's a gift for me</option>
                  <option>It's a gift for someone else</option>
                </select>
              </label>

              <label className="hamper-full-field">
                Books you would NOT like to receive
                <textarea
                  value={hamperExcludedBooks}
                  onChange={(event) => setHamperExcludedBooks(event.target.value)}
                  placeholder="Tell us the titles or authors to avoid..."
                  rows="3"
                />
              </label>

              <label className="hamper-full-field">
                Dedication for the card
                <textarea
                  value={hamperDedication}
                  onChange={(event) => setHamperDedication(event.target.value)}
                  placeholder="Write your message here..."
                  rows="3"
                />
              </label>
            </div>

            <div className="hamper-purchase-row">
              <div className="quantity-control hamper-quantity" aria-label="Hamper quantity">
                <button type="button" aria-label="Decrease quantity" onClick={() => setHamperQuantity((quantity) => Math.max(1, quantity - 1))}>−</button>
                <span>{hamperQuantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setHamperQuantity((quantity) => quantity + 1)}>+</button>
              </div>
              <button className="primary-button hamper-add" type="button" onClick={addChristmasHamperToCart}>
                Add to cart
              </button>
            </div>

            <button className="hamper-share" type="button" onClick={shareChristmasHamper}>
              <span>↗</span> Share
            </button>
          </div>
        </section>

        <section id="catalog" className="catalog-section">
          <div className="section-header">
            <div>
              <p className="eyebrow accent">Shop by category</p>
              <h3>Browse our bestsellers</h3>
            </div>
            <button className="secondary-button" type="button">
              View all
            </button>
          </div>

          <div className="filter-row" aria-label="Product filters">
            {productFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={selectedCategory === filter ? 'filter-chip active' : 'filter-chip'}
                onClick={() => setSelectedCategory(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-item">
                <button className="product-open" type="button" onClick={() => openProductDetails(product)}>
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.name} />
                    <span className="product-tag">{product.tag}</span>
                  </div>
                  <div className="product-meta">
                    <div>
                      <p>{product.tone}</p>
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
          </div>
        </section>

        <section className="feature-band">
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
        </section>

        <section className="seller-panel">
          <div className="seller-copy">
            <p className="eyebrow accent">For sellers</p>
            <h3>Sell into Germany and the EU with confidence</h3>
            <p>
              We are building a unified marketplace for premium print-on-demand products, pre-loved book finds, and curated seller brands — with Germany as the home base for EU-ready fulfilment, customer confidence and operational support.
            </p>
            <ul className="seller-benefits">
              {sellerBenefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>

          <div className="seller-cards">
            {sellers.map((seller) => (
              <article key={seller.title} className="seller-card">
                <h4>{seller.title}</h4>
                <p>{seller.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p className="eyebrow">Catty Creations</p>
          <p>Made for thoughtful gifting across Europe.</p>
        </div>
        <div className="footer-links">
          <span>Shipping</span>
          <span>For sellers</span>
          <a href="https://www.flickr.com/photos/147592390@N06/33766651878" target="_blank" rel="noreferrer">
            Mug photo: John Beans, CC BY 2.0
          </a>
          <a href="https://www.flickr.com/photos/147592390@N06/33722983548" target="_blank" rel="noreferrer">
            Botanical mug photo: John Beans, CC BY 2.0
          </a>
          <a href="https://www.flickr.com/photos/194291384@N08/51616744162" target="_blank" rel="noreferrer">
            Food hamper photo: britishhamper, CC BY 2.0
          </a>
          <a href="https://www.flickr.com/photos/57985295@N07/5473213508" target="_blank" rel="noreferrer">
            Gift box photo: PrityaBooks, CC BY 2.0
          </a>
          <a href="https://www.flickr.com/photos/75625814@N04/13240078724" target="_blank" rel="noreferrer">
            Floral tote photo: Olga Kuba, CC BY 2.0
          </a>
          <a href="https://www.flickr.com/photos/7940758@N07/28554102647" target="_blank" rel="noreferrer">
            Camera tote photo: MIKI Yoshihito, CC BY 2.0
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
            <img className="product-detail-image" src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="product-detail-copy">
              <p className="eyebrow accent">{selectedProduct.category}</p>
              <h2 id="product-detail-title">{selectedProduct.name}</h2>
              <p className="product-detail-description">{selectedProduct.description}</p>
              <p className="product-detail-tone">{selectedProduct.tone}</p>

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

              <div className="product-detail-footer">
                <strong>{selectedProduct.price}</strong>
                <button
                  className="primary-button"
                  type="button"
                  disabled={
                    (selectedProduct.personalisation === 'name' && !personalisationName.trim()) ||
                    (selectedProduct.personalisation === 'photo' && !personalisationPhoto) ||
                    (selectedProduct.asksGenre && !mysteryGenre)
                  }
                  onClick={() => {
                    if (selectedProduct.personalisation === 'name' && !personalisationName.trim()) return
                    if (selectedProduct.personalisation === 'photo' && !personalisationPhoto) return
                    if (selectedProduct.asksGenre && !mysteryGenre) return

                    const options = []
                    if (selectedProduct.personalisation === 'name') options.push(`Name: ${personalisationName.trim()}`)
                    if (selectedProduct.personalisation === 'photo') options.push(`Photo: ${personalisationPhoto.name}`)
                    if (selectedProduct.asksGenre) options.push(`Genre: ${mysteryGenre}`)

                    addToCart(selectedProduct, options)
                    closeProductDetails()
                    setIsCartOpen(true)
                  }}
                >
                  Add to cart
                </button>
              </div>
            </div>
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
                <h2 id="cart-title">{checkoutComplete ? 'Order confirmed' : 'Shopping cart'}</h2>
              </div>
              <button className="cart-close" type="button" aria-label="Close cart" onClick={() => setIsCartOpen(false)}>
                ×
              </button>
            </header>

            {checkoutComplete ? (
              <div className="checkout-success" role="status">
                <span className="success-mark">✓</span>
                <h3>Thank you for your order.</h3>
                <p>This is a demo checkout. No payment was taken.</p>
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
            ) : cartItems.length === 0 ? (
              <div className="cart-empty">
                <p>Your cart is empty.</p>
                <button className="secondary-button" type="button" onClick={() => setIsCartOpen(false)}>
                  Keep browsing
                </button>
              </div>
            ) : (
              <>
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
                          <button type="button" aria-label={`Add one ${item.name}`} onClick={() => updateCartQuantity(item.id, 1)}>
                            +
                          </button>
                        </div>
                      </div>
                      <strong>{formatEuro(getPriceValue(item.price) * item.quantity)}</strong>
                    </article>
                  ))}
                </div>
                <div className="cart-summary">
                  <span>Subtotal</span>
                  <strong>{formatEuro(cartTotal)}</strong>
                </div>
                <p className="checkout-note">Shipping is calculated at checkout.</p>
                <button className="primary-button checkout-button" type="button" onClick={completeCheckout}>
                  Complete demo checkout
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
