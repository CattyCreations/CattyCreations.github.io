const products = new Map([
  [18, { name: 'Santa Dog Cup', amount: 1690, description: 'Material: Premium Porcelain' }],
  [19, { name: 'Cute Cat Cup', amount: 1690, description: 'Material: Premium Porcelain' }],
  [20, { name: 'Hello Winter Cup', amount: 1690, description: 'Material: Premium Porcelain' }],
  [25, {
    name: 'Personalised Couple Mug',
    amount: 2190,
    description: 'Material: Premium Porcelain',
    requiresPhoto: true,
  }],
  [12, { name: 'Christmas Santa Tumbler', amount: 1990, description: 'Material: Glass' }],
  [13, { name: 'Cute Christmas Cat Tumbler', amount: 2190, description: 'Material: Glass' }],
  [14, { name: 'Hello Winter Tumbler', amount: 1990, description: 'Material: Glass' }],
  [15, { name: 'Christmas Cookie Tumbler', amount: 1990, description: 'Material: Glass' }],
  [16, { name: 'Christmas Charm Tumbler', amount: 1990, description: 'Material: Glass' }],
  [17, { name: 'Cute Christmas Dog Tumbler', amount: 2190, description: 'Material: Glass' }],
  [27, {
    name: 'Personalised Couple Tumbler',
    amount: 2490,
    description: 'Material: Glass',
    requiresPhoto: true,
  }],
  [5, { name: 'Tote Bag', amount: 1200 }],
  [21, { name: 'Santa Dog Tote Bag', amount: 1200 }],
  [22, { name: 'Holly Cat Tote Bag', amount: 1200 }],
  [23, { name: 'Hello Winter Tote Bag', amount: 1200 }],
  [24, { name: 'Merry Christmas Tote Bag', amount: 1200 }],
  [26, { name: 'Personalised Couple Tote Bag', amount: 1200 }],
  [8, { name: 'Gift Hamper', amount: 4990, soldOut: true }],
  [10, { name: 'Mystery Book Pack', amount: 1850 }],
  [11, { name: 'Christmas Hamper', amount: 4990, soldOut: true }],
])

const promoCodeDiscountPercents = new Map([
  ['CHRISTMAS', 10],
])

const euCountries = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE',
]
const maximumPhotoSize = 5 * 1024 * 1024
const photoRetentionMilliseconds = 30 * 24 * 60 * 60 * 1000
const photoKeyPattern = /^personalisation\/[a-f0-9]{32}\.(?:jpg|png|webp)$/
const photoTokenPattern = /^[a-f0-9]{64}$/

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
    const hasPhotoCredentials = item?.photoKey !== undefined || item?.photoToken !== undefined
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
      )) ||
      (product?.requiresPhoto && (
        !photoKeyPattern.test(item.photoKey || '') ||
        !photoTokenPattern.test(item.photoToken || '') ||
        !item.options.some((option) => option.startsWith('Name: ') && option.slice(6).trim()) ||
        !item.options.some((option) => option.startsWith('Photo: ') && option.slice(7).trim())
      )) ||
      (!product?.requiresPhoto && hasPhotoCredentials)
    ) {
      throw new CheckoutError(400, 'Your cart contains an invalid item. Please review it and try again.')
    }
    if (product.soldOut) {
      throw new CheckoutError(400, 'This item is sold out.')
    }

    return {
      product,
      quantity: item.quantity,
      options: item.options,
      photoKey: item.photoKey,
      photoToken: item.photoToken,
    }
  })
}

function randomHex(byteLength) {
  return Array.from(crypto.getRandomValues(new Uint8Array(byteLength)), (byte) => (
    byte.toString(16).padStart(2, '0')
  )).join('')
}

async function hashPhotoToken(token) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function hashesMatch(expected, actual) {
  if (typeof expected !== 'string' || typeof actual !== 'string' || expected.length !== actual.length) {
    return false
  }
  let difference = 0
  for (let index = 0; index < expected.length; index += 1) {
    difference |= expected.charCodeAt(index) ^ actual.charCodeAt(index)
  }
  return difference === 0
}

function requirePhotoBucket(env) {
  if (!env.PERSONALISATION_PHOTOS) {
    throw new CheckoutError(503, 'Photo uploads are temporarily unavailable. Please try again later.')
  }
  return env.PERSONALISATION_PHOTOS
}

async function getUploadedPhoto(env, photoKey, photoToken) {
  const bucket = requirePhotoBucket(env)
  const photo = await bucket.head(photoKey)
  if (
    !photo ||
    !photo.uploaded ||
    photo.uploaded.getTime() < Date.now() - photoRetentionMilliseconds ||
    !hashesMatch(photo.customMetadata?.tokenHash, await hashPhotoToken(photoToken))
  ) {
    throw new CheckoutError(400, 'Your photo upload is no longer available. Please upload it again.')
  }
  return photo
}

function getPhotoContentType(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { type: 'image/jpeg', extension: 'jpg' }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { type: 'image/png', extension: 'png' }
  }
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
    String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
  ) {
    return { type: 'image/webp', extension: 'webp' }
  }
  return null
}

async function uploadPersonalisationPhoto(request, env, origin) {
  const bucket = requirePhotoBucket(env)
  const contentLength = Number(request.headers.get('Content-Length'))
  if (Number.isFinite(contentLength) && contentLength > maximumPhotoSize + 65_536) {
    throw new CheckoutError(413, 'Choose an image smaller than 5 MB.')
  }

  let form
  try {
    form = await request.formData()
  } catch {
    throw new CheckoutError(400, 'Choose a valid image file and try again.')
  }

  const file = form.get('photo')
  if (!file || typeof file.stream !== 'function' || !Number.isInteger(file.size) || file.size < 1) {
    throw new CheckoutError(400, 'Choose a valid image file and try again.')
  }
  if (file.size > maximumPhotoSize) {
    throw new CheckoutError(413, 'Choose an image smaller than 5 MB.')
  }

  const signature = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const contentType = getPhotoContentType(signature)
  if (!contentType) {
    throw new CheckoutError(415, 'Use a JPEG, PNG, or WebP image.')
  }

  const photoKey = `personalisation/${randomHex(16)}.${contentType.extension}`
  const photoToken = randomHex(32)
  const filename = file.name.replace(/[^A-Za-z0-9._-]/g, '_').slice(-80) || `photo.${contentType.extension}`
  await bucket.put(photoKey, file.stream(), {
    httpMetadata: {
      contentType: contentType.type,
      cacheControl: 'private, no-store',
    },
    customMetadata: {
      tokenHash: await hashPhotoToken(photoToken),
    },
  })

  return jsonResponse({ photoKey, photoToken, filename }, 201, origin)
}

async function getPersonalisationPhoto(request, env) {
  const url = new URL(request.url)
  const photoKey = url.searchParams.get('key')
  const photoToken = url.searchParams.get('token')
  if (!photoKeyPattern.test(photoKey || '') || !photoTokenPattern.test(photoToken || '')) {
    throw new CheckoutError(404, 'Photo not found.')
  }

  const bucket = requirePhotoBucket(env)
  const photo = await bucket.get(photoKey)
  if (
    !photo ||
    !photo.uploaded ||
    photo.uploaded.getTime() < Date.now() - photoRetentionMilliseconds ||
    !hashesMatch(photo.customMetadata?.tokenHash, await hashPhotoToken(photoToken))
  ) {
    throw new CheckoutError(404, 'Photo not found.')
  }

  return new Response(photo.body, {
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Disposition': 'attachment; filename="personalisation-photo"',
      'Content-Type': photo.httpMetadata?.contentType || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

async function deleteExpiredPhotos(env) {
  const bucket = requirePhotoBucket(env)
  const cutoff = Date.now() - photoRetentionMilliseconds
  let cursor
  do {
    const page = await bucket.list({
      prefix: 'personalisation/',
      ...(cursor ? { cursor } : {}),
      limit: 1000,
    })
    const expiredKeys = page.objects
      .filter((object) => object.uploaded.getTime() < cutoff)
      .map((object) => object.key)
    if (expiredKeys.length > 0) await bucket.delete(expiredKeys)
    if (page.truncated && !page.cursor) throw new Error('Photo cleanup pagination did not return a cursor.')
    cursor = page.truncated ? page.cursor : undefined
  } while (cursor)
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
  for (const item of items) {
    if (!item.product.requiresPhoto) continue
    await getUploadedPhoto(env, item.photoKey, item.photoToken)
    const photoDownloadUrl = new URL('/api/personalisation-photo', request.url)
    photoDownloadUrl.searchParams.set('key', item.photoKey)
    photoDownloadUrl.searchParams.set('token', item.photoToken)
    item.photoDownloadUrl = photoDownloadUrl.href
  }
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
  params.set('shipping_options[0][shipping_rate]', env.STRIPE_SHIPPING_RATE_ID)
  if (promoCode) {
    params.set('metadata[promo_code]', promoCode.code)
    params.set('metadata[promo_discount_percent]', String(promoCode.discountPercent))
    params.set(
      'custom_text[submit][message]',
      `${promoCode.code} applied: ${promoCode.discountPercent}% off.`
    )
  }

  items.forEach(({ product, quantity, options, photoDownloadUrl }, index) => {
    params.set(`line_items[${index}][price_data][currency]`, 'eur')
    const discountedUnitAmount = promoCode
      ? Math.round(product.amount * (100 - promoCode.discountPercent) / 100)
      : product.amount
    const unitAmount = discountedUnitAmount
    params.set(`line_items[${index}][price_data][unit_amount]`, String(unitAmount))
    params.set(`line_items[${index}][price_data][product_data][name]`, product.name)
    const description = [product.description, ...options].filter(Boolean).join('\n')
    if (description) {
      params.set(`line_items[${index}][price_data][product_data][description]`, description)
    }
    if (photoDownloadUrl) {
      params.set(
        `line_items[${index}][price_data][product_data][metadata][personalisation_photo_url]`,
        photoDownloadUrl
      )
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
      const { pathname } = new URL(request.url)

      if (pathname === '/api/personalisation-photo' && request.method === 'GET') {
        return await getPersonalisationPhoto(request, env)
      }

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

      if (pathname === '/api/personalisation-photos' && request.method === 'POST') {
        return await uploadPersonalisationPhoto(request, env, origin)
      }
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

  async scheduled(_event, env, context) {
    context.waitUntil(deleteExpiredPhotos(env))
  },
}
