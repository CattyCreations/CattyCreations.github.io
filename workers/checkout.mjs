const products = new Map([
  [18, { name: 'Santa Dog Cup', amount: 1690, description: 'Material: Premium Porcelain' }],
  [19, { name: 'Cute Cat Cup', amount: 1690, description: 'Material: Premium Porcelain' }],
  [20, { name: 'Hello Winter Cup', amount: 1690, description: 'Material: Premium Porcelain' }],
  [12, { name: 'Christmas Santa Tumbler', amount: 1990, description: 'Material: Glass' }],
  [13, { name: 'Cute Christmas Cat Tumbler', amount: 2190, description: 'Material: Glass' }],
  [14, { name: 'Hello Winter Tumbler', amount: 1990, description: 'Material: Glass' }],
  [15, { name: 'Christmas Cookie Tumbler', amount: 1990, description: 'Material: Glass' }],
  [16, { name: 'Christmas Charm Tumbler', amount: 1990, description: 'Material: Glass' }],
  [17, { name: 'Cute Christmas Dog Tumbler', amount: 2190, description: 'Material: Glass' }],
  [5, { name: 'Tote Bag', amount: 1200 }],
  [8, { name: 'Gift Hamper', amount: 4990, soldOut: true }],
  [10, { name: 'Mystery Book Pack', amount: 1850 }],
  [11, { name: 'Christmas Hamper', amount: 4990, soldOut: true }],
])

const promoCodeDiscountPercents = new Map([
  ['CHRISTMAS', 10],
  ['RVERNWAL', 99],
])

const euCountries = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE',
]

class CheckoutError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function jsonResponse(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
      Vary: 'Origin',
    },
  })
}

function validateOrigin(env) {
  if (!env.ALLOWED_ORIGIN) {
    throw new CheckoutError(503, 'Checkout is not configured. Please contact us.')
  }

  let allowedOrigin
  try {
    allowedOrigin = new URL(env.ALLOWED_ORIGIN)
  } catch {
    throw new CheckoutError(503, 'Checkout is not configured. Please contact us.')
  }

  if (
    allowedOrigin.origin !== env.ALLOWED_ORIGIN ||
    (allowedOrigin.protocol !== 'https:' && allowedOrigin.hostname !== 'localhost')
  ) {
    throw new CheckoutError(503, 'Checkout is not configured. Please contact us.')
  }
  return allowedOrigin.origin
}

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
    throw new CheckoutError(400, 'Your cart is invalid. Please review it and try again.')
  }

  return items.map((item) => {
    const product = products.get(item?.productId)
    if (
      !item ||
      !product ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 99 ||
      !Array.isArray(item.options) ||
      item.options.length > 5 ||
      item.options.some((option) => (
        typeof option !== 'string' ||
        option.length > 100 ||
        /[\u0000-\u001f\u007f]/.test(option)
      ))
    ) {
      throw new CheckoutError(400, 'Your cart contains an invalid item. Please review it and try again.')
    }
    if (product.soldOut) {
      throw new CheckoutError(400, 'This item is sold out.')
    }

    return { product, quantity: item.quantity, options: item.options }
  })
}

function validatePromoCode(code) {
  if (code === undefined || code === null || code === '') return null
  if (typeof code !== 'string' || code.length > 32) {
    throw new CheckoutError(400, 'This promo code is invalid.')
  }

  const normalizedCode = code.trim().toUpperCase()
  if (!normalizedCode) return null
  if (!promoCodeDiscountPercents.has(normalizedCode)) {
    throw new CheckoutError(400, 'This promo code is invalid.')
  }
  return {
    code: normalizedCode,
    discountPercent: promoCodeDiscountPercents.get(normalizedCode),
  }
}

async function stripeRequest(path, env, init = {}) {
  let response
  try {
    response = await fetch(`https://api.stripe.com/v1/${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
        ...init.headers,
      },
    })
  } catch (error) {
    console.error('Stripe request failed to reach the provider.', error)
    throw new CheckoutError(502, 'The payment provider is unavailable. Please try again.')
  }

  let result
  try {
    result = await response.json()
  } catch (error) {
    console.error('Stripe returned an invalid response.', error)
    throw new CheckoutError(502, 'The payment provider returned an invalid response. Please try again.')
  }

  if (!response.ok) {
    console.error('Stripe request failed.', response.status, result?.error?.code)
    throw new CheckoutError(502, 'The payment provider could not process checkout. Please try again.')
  }
  return result
}

async function createCheckoutSession(request, env, origin) {
  if (!env.STRIPE_SECRET_KEY || !env.STRIPE_SHIPPING_RATE_ID) {
    throw new CheckoutError(503, 'Checkout is not configured. Please contact us.')
  }

  if (Number(request.headers.get('Content-Length') || 0) > 16_384) {
    throw new CheckoutError(413, 'Your cart is too large to check out.')
  }

  let body
  try {
    body = await request.json()
  } catch {
    throw new CheckoutError(400, 'Your cart could not be read. Please try again.')
  }

  const items = validateItems(body?.items)
  const promoCode = validatePromoCode(body?.promoCode)
  const params = new URLSearchParams()
  params.set('mode', 'payment')
  params.set('allowed_payment_method_types[0]', 'card')
  params.set('success_url', `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`)
  params.set('cancel_url', `${origin}/?checkout=cancel`)
  params.set('billing_address_collection', 'required')
  params.set('metadata[storefront]', 'catty-creations')
  params.set('shipping_address_collection[allowed_countries][0]', euCountries[0])
  euCountries.slice(1).forEach((country, index) => {
    params.set(`shipping_address_collection[allowed_countries][${index + 1}]`, country)
  })
  params.set('phone_number_collection[enabled]', 'true')
  if (promoCode?.code === 'RVERNWAL') {
    params.set('shipping_options[0][shipping_rate_data][type]', 'fixed_amount')
    params.set('shipping_options[0][shipping_rate_data][display_name]', 'Free shipping')
    params.set('shipping_options[0][shipping_rate_data][fixed_amount][amount]', '0')
    params.set('shipping_options[0][shipping_rate_data][fixed_amount][currency]', 'eur')
  } else {
    params.set('shipping_options[0][shipping_rate]', env.STRIPE_SHIPPING_RATE_ID)
  }
  if (promoCode) {
    params.set('metadata[promo_code]', promoCode.code)
    params.set('metadata[promo_discount_percent]', String(promoCode.discountPercent))
    params.set(
      'custom_text[submit][message]',
      `${promoCode.code} applied: ${promoCode.discountPercent}% off.`
    )
  }

  items.forEach(({ product, quantity, options }, index) => {
    params.set(`line_items[${index}][price_data][currency]`, 'eur')
    const discountedUnitAmount = promoCode
      ? Math.round(product.amount * (100 - promoCode.discountPercent) / 100)
      : product.amount
    const unitAmount = promoCode?.code === 'RVERNWAL'
      ? Math.max(50, discountedUnitAmount)
      : discountedUnitAmount
    params.set(`line_items[${index}][price_data][unit_amount]`, String(unitAmount))
    params.set(`line_items[${index}][price_data][product_data][name]`, product.name)
    const description = [product.description, ...options].filter(Boolean).join('\n')
    if (description) {
      params.set(`line_items[${index}][price_data][product_data][description]`, description)
    }
    params.set(`line_items[${index}][quantity]`, String(quantity))
  })

  const session = await stripeRequest('checkout/sessions', env, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params,
  })
  let checkoutUrl
  try {
    checkoutUrl = new URL(session.url)
  } catch {
    checkoutUrl = null
  }
  if (checkoutUrl?.origin !== 'https://checkout.stripe.com') {
    console.error('Stripe did not return a hosted Checkout URL.')
    throw new CheckoutError(502, 'The payment provider returned an invalid checkout link.')
  }
  return jsonResponse({ url: checkoutUrl.href }, 200, origin)
}

async function getCheckoutSession(request, env, origin) {
  if (!env.STRIPE_SECRET_KEY) {
    throw new CheckoutError(503, 'Checkout is not configured. Please contact us.')
  }

  const sessionId = new URL(request.url).searchParams.get('session_id')
  if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    throw new CheckoutError(400, 'The checkout session is invalid.')
  }

  const session = await stripeRequest(`checkout/sessions/${encodeURIComponent(sessionId)}`, env)
  if (
    session.mode !== 'payment' ||
    session.currency !== 'eur' ||
    session.metadata?.storefront !== 'catty-creations'
  ) {
    throw new CheckoutError(400, 'The checkout session is invalid.')
  }
  return jsonResponse({
    status: session.status,
    paymentStatus: session.payment_status,
  }, 200, origin)
}

export default {
  async fetch(request, env) {
    let origin
    try {
      origin = validateOrigin(env)
      if (request.headers.get('Origin') !== origin) {
        throw new CheckoutError(403, 'This checkout request is not allowed.')
      }

      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': origin,
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400',
            Vary: 'Origin',
          },
        })
      }

      const { pathname } = new URL(request.url)
      if (pathname === '/api/create-checkout-session' && request.method === 'POST') {
        return await createCheckoutSession(request, env, origin)
      }
      if (pathname === '/api/checkout-session' && request.method === 'GET') {
        return await getCheckoutSession(request, env, origin)
      }
      throw new CheckoutError(404, 'Checkout endpoint not found.')
    } catch (error) {
      const status = error instanceof CheckoutError ? error.status : 500
      const message = error instanceof CheckoutError
        ? error.message
        : 'Checkout could not be completed. Please try again.'
      if (!(error instanceof CheckoutError)) console.error('Checkout request failed.', error)
      return jsonResponse({ error: message }, status, origin || '*')
    }
  },
}
