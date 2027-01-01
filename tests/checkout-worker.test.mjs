import assert from 'node:assert/strict'
import { File } from 'node:buffer'
import { afterEach, test } from 'node:test'
import checkoutWorker from '../workers/checkout.mjs'

const originalFetch = globalThis.fetch
const env = {
  ALLOWED_ORIGIN: 'https://cattycreations.eu',
  STRIPE_SECRET_KEY: 'sk_test_example',
}

afterEach(() => {
  globalThis.fetch = originalFetch
})

function createPhotoBucket() {
  const objects = new Map()
  return {
    objects,
    async put(key, value, options) {
      objects.set(key, {
        body: await new Response(value).arrayBuffer(),
        uploaded: new Date(),
        httpMetadata: options.httpMetadata,
        customMetadata: options.customMetadata,
      })
    },
    async head(key) {
      const object = objects.get(key)
      return object ? { key, uploaded: object.uploaded, customMetadata: object.customMetadata } : null
    },
    async get(key) {
      const object = objects.get(key)
      return object
        ? {
            ...object,
            body: new Blob([object.body]).stream(),
          }
        : null
    },
    async list() {
      return {
        objects: [...objects].map(([key, object]) => ({ key, uploaded: object.uploaded })),
        truncated: false,
      }
    },
    async delete(keys) {
      for (const key of Array.isArray(keys) ? keys : [keys]) objects.delete(key)
    },
  }
}

test('checkout uses server-side prices and returns Stripe hosted checkout URL', async () => {
  let stripeRequest
  globalThis.fetch = async (url, options) => {
    stripeRequest = { url, options }
    return Response.json({ url: 'https://checkout.stripe.com/c/pay/cs_test_session' })
  }

  const request = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: {
      Origin: env.ALLOWED_ORIGIN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: [
        { productId: 18, quantity: 2, options: ['Personalisation: Ada'] },
        { productId: 19, quantity: 1, options: [] },
        { productId: 20, quantity: 1, options: [] },
        { productId: 14, quantity: 1, options: [] },
        { productId: 5, quantity: 1, options: [] },
        { productId: 10, quantity: 1, options: [] },
        { productId: 26, quantity: 1, options: [] },
      ],
    }),
  })
  const response = await checkoutWorker.fetch(request, env)
  const result = await response.json()
  const params = new URLSearchParams(stripeRequest.options.body)

  assert.equal(response.status, 200)
  assert.equal(result.url, 'https://checkout.stripe.com/c/pay/cs_test_session')
  assert.equal(stripeRequest.url, 'https://api.stripe.com/v1/checkout/sessions')
  assert.equal(stripeRequest.options.headers.Authorization, 'Bearer sk_test_example')
  assert.equal(params.get('allow_promotion_codes'), 'true')
  assert.equal(params.get('custom_text[submit][message]'), null)
  assert.equal(params.get('allowed_payment_method_types[0]'), 'card')
  assert.equal(params.get('line_items[0][price_data][unit_amount]'), '1690')
  assert.equal(params.get('line_items[0][quantity]'), '2')
  assert.equal(params.get('line_items[0][price_data][product_data][name]'), 'Santa Dog Cup')
  assert.equal(
    params.get('line_items[0][price_data][product_data][description]'),
    'Material: Premium Porcelain\nPersonalisation: Ada'
  )
  assert.equal(params.get('shipping_options[0][shipping_rate_data][type]'), 'fixed_amount')
  assert.equal(params.get('shipping_options[0][shipping_rate_data][display_name]'), 'Standard shipping')
  assert.equal(params.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]'), '399')
  assert.equal(params.get('shipping_options[0][shipping_rate_data][fixed_amount][currency]'), 'eur')
  assert.deepEqual(
    [...params.entries()]
      .filter(([key]) => key.startsWith('shipping_address_collection[allowed_countries]['))
      .map(([, country]) => country),
    ['DE', 'IT', 'NL']
  )
  assert.equal(params.get('metadata[storefront]'), 'catty-creations')
  const expectedProducts = [
    ['Cute Cat Cup', '1690', 'Material: Premium Porcelain'],
    ['Hello Winter Cup', '1690', 'Material: Premium Porcelain'],
    ['Hello Winter Tumbler', '2190', 'Material: Glass'],
    ['Tote Bag', '1200', null],
    ['Mystery Book Pack', '2890', null],
    ['Personalised Couple Tote Bag', '1200', null],
  ]
  expectedProducts.forEach(([name, amount, description], index) => {
    const lineItemIndex = index + 1
    assert.equal(params.get(`line_items[${lineItemIndex}][price_data][unit_amount]`), amount)
    assert.equal(params.get(`line_items[${lineItemIndex}][price_data][product_data][name]`), name)
    if (description) {
      assert.equal(params.get(`line_items[${lineItemIndex}][price_data][product_data][description]`), description)
    } else {
      assert.equal(params.get(`line_items[${lineItemIndex}][price_data][product_data][description]`), null)
    }
  })

})

test('personalisation photos are stored privately and linked to the paid order', async () => {
  const photoBucket = createPhotoBucket()
  const workerEnv = { ...env, PERSONALISATION_PHOTOS: photoBucket }
  const imageBytes = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
    0x00, 0x00, 0x05, 0xdc, 0x00, 0x00, 0x05, 0xdc,
  ])
  const form = new FormData()
  form.append('photo', new File([imageBytes], 'my photo.png', { type: 'image/png' }))
  const uploadResponse = await checkoutWorker.fetch(new Request(
    'https://checkout-api.example/api/personalisation-photos',
    { method: 'POST', headers: { Origin: env.ALLOWED_ORIGIN }, body: form }
  ), workerEnv)
  const uploadedPhoto = await uploadResponse.json()

  assert.equal(uploadResponse.status, 201)
  assert.match(uploadedPhoto.photoKey, /^personalisation\/[a-f0-9]{32}\.png$/)
  assert.match(uploadedPhoto.photoToken, /^[a-f0-9]{64}$/)
  assert.equal(uploadedPhoto.filename, 'my_photo.png')
  assert.equal(photoBucket.objects.get(uploadedPhoto.photoKey).httpMetadata.contentType, 'image/png')
  assert.notEqual(photoBucket.objects.get(uploadedPhoto.photoKey).customMetadata.tokenHash, uploadedPhoto.photoToken)

  const privatePhotoUrl = new URL('https://checkout-api.example/api/personalisation-photo')
  privatePhotoUrl.searchParams.set('key', uploadedPhoto.photoKey)
  privatePhotoUrl.searchParams.set('token', '0'.repeat(64))
  assert.equal((await checkoutWorker.fetch(new Request(privatePhotoUrl), workerEnv)).status, 404)

  privatePhotoUrl.searchParams.set('token', uploadedPhoto.photoToken)
  const downloadResponse = await checkoutWorker.fetch(new Request(privatePhotoUrl), workerEnv)
  assert.equal(downloadResponse.status, 200)
  assert.equal(downloadResponse.headers.get('Cache-Control'), 'private, no-store')
  assert.deepEqual(new Uint8Array(await downloadResponse.arrayBuffer()), imageBytes)

  let stripeRequest
  globalThis.fetch = async (url, options) => {
    stripeRequest = { url, options }
    return Response.json({ url: 'https://checkout.stripe.com/c/pay/cs_test_session' })
  }
  const checkoutResponse = await checkoutWorker.fetch(new Request(
    'https://checkout-api.example/api/create-checkout-session',
    {
      method: 'POST',
      headers: { Origin: env.ALLOWED_ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [25, 27].map((productId) => ({
          productId,
          quantity: 1,
          options: ['Name: Alex', `Photo: ${uploadedPhoto.filename}`],
          photoKey: uploadedPhoto.photoKey,
          photoToken: uploadedPhoto.photoToken,
        })),
      }),
    }
  ), workerEnv)
  const checkoutParams = new URLSearchParams(stripeRequest.options.body)
  const orderPhotoUrl = new URL(
    checkoutParams.get('line_items[0][price_data][product_data][metadata][personalisation_photo_url]')
  )

  assert.equal(checkoutResponse.status, 200)
  assert.equal(checkoutParams.get('line_items[0][price_data][unit_amount]'), '2190')
  assert.equal(checkoutParams.get('line_items[1][price_data][unit_amount]'), '2190')
  assert.equal(orderPhotoUrl.pathname, '/api/personalisation-photo')
  assert.equal(orderPhotoUrl.searchParams.get('key'), uploadedPhoto.photoKey)
  assert.equal(orderPhotoUrl.searchParams.get('token'), uploadedPhoto.photoToken)
})

test('personalisation photo upload rejects files without a supported image signature', async () => {
  const photoBucket = createPhotoBucket()
  const form = new FormData()
  form.append('photo', new File([new Uint8Array([0, 1, 2])], 'photo.png', { type: 'image/png' }))
  const response = await checkoutWorker.fetch(new Request(
    'https://checkout-api.example/api/personalisation-photos',
    { method: 'POST', headers: { Origin: env.ALLOWED_ORIGIN }, body: form }
  ), { ...env, PERSONALISATION_PHOTOS: photoBucket })
  const result = await response.json()

  assert.equal(response.status, 415)
  assert.equal(result.error, 'Use a JPEG, PNG, or WebP image.')
})

test('personalisation photo upload rejects images below 1500 by 1500 pixels', async () => {
  const photoBucket = createPhotoBucket()
  const imageBytes = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
    0x00, 0x00, 0x05, 0x9f, 0x00, 0x00, 0x05, 0x9f,
  ])
  const form = new FormData()
  form.append('photo', new File([imageBytes], 'small.png', { type: 'image/png' }))
  const response = await checkoutWorker.fetch(new Request(
    'https://checkout-api.example/api/personalisation-photos',
    { method: 'POST', headers: { Origin: env.ALLOWED_ORIGIN }, body: form }
  ), { ...env, PERSONALISATION_PHOTOS: photoBucket })
  const result = await response.json()

  assert.equal(response.status, 422)
  assert.equal(result.error, 'Please upload a high-resolution photo of at least 1500 × 1500 pixels.')
  assert.equal(photoBucket.objects.size, 0)
})

test('scheduled cleanup deletes uploaded photos after their retention period', async () => {
  const photoBucket = createPhotoBucket()
  await photoBucket.put('personalisation/11111111111111111111111111111111.png', new Blob(['old']).stream(), {
    httpMetadata: { contentType: 'image/png' },
    customMetadata: {},
  })
  await photoBucket.put('personalisation/22222222222222222222222222222222.png', new Blob(['new']).stream(), {
    httpMetadata: { contentType: 'image/png' },
    customMetadata: {},
  })
  photoBucket.objects.get('personalisation/11111111111111111111111111111111.png').uploaded =
    new Date(Date.now() - 31 * 24 * 60 * 60 * 1000)

  let cleanup
  await checkoutWorker.scheduled(
    {},
    { PERSONALISATION_PHOTOS: photoBucket },
    { waitUntil: (promise) => { cleanup = promise } }
  )
  await cleanup

  assert.equal(photoBucket.objects.has('personalisation/11111111111111111111111111111111.png'), false)
  assert.equal(photoBucket.objects.has('personalisation/22222222222222222222222222222222.png'), true)
})

test('checkout rejects personalised products without a valid uploaded photo', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  const request = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: { Origin: env.ALLOWED_ORIGIN, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: [{ productId: 27, quantity: 1, options: ['Name: Alex', 'Photo: image.png'] }],
    }),
  })
  const response = await checkoutWorker.fetch(request, {
    ...env,
    PERSONALISATION_PHOTOS: createPhotoBucket(),
  })

  assert.equal(response.status, 400)
  assert.equal(stripeCalled, false)
})

test('checkout rejects sold-out hampers and Christmas tumblers before contacting Stripe', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  for (const productId of [8, 11, 12, 13, 15, 16, 17]) {
    const request = new Request('https://checkout-api.example/api/create-checkout-session', {
      method: 'POST',
      headers: {
        Origin: env.ALLOWED_ORIGIN,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: [{ productId, quantity: 1, options: [] }],
      }),
    })
    const response = await checkoutWorker.fetch(request, env)
    const result = await response.json()

    assert.equal(response.status, 400)
    assert.equal(result.error, 'This item is sold out.')
  }

  assert.equal(stripeCalled, false)
})

test('checkout supports Manifestation 2027 and Happy Birthday tumblers', async () => {
  let stripeRequest
  globalThis.fetch = async (url, options) => {
    stripeRequest = { url, options }
    return Response.json({ url: 'https://checkout.stripe.com/c/pay/cs_test_session' })
  }

  const request = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: {
      Origin: env.ALLOWED_ORIGIN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: [
        { productId: 28, quantity: 1, options: [] },
        {
          productId: 29,
          quantity: 1,
          options: ['Name: Alex', 'Date of birth: 1990-05-20'],
        },
      ],
    }),
  })
  const response = await checkoutWorker.fetch(request, env)
  const params = new URLSearchParams(stripeRequest.options.body)

  assert.equal(response.status, 200)
  assert.equal(params.get('line_items[0][price_data][unit_amount]'), '2190')
  assert.equal(params.get('line_items[0][price_data][product_data][name]'), 'Manifestation 2027 Tumbler')
  assert.equal(params.get('line_items[1][price_data][unit_amount]'), '2190')
  assert.equal(params.get('line_items[1][price_data][product_data][name]'), 'Happy Birthday Tumbler')
})

test('checkout applies a valid €10 gift code for a €30+ subtotal', async () => {
  let stripeRequest
  globalThis.fetch = async (url, options) => {
    if (url === 'https://api.stripe.com/v1/coupons/CATTY_GIFT_10_EUR') {
      return Response.json({
        id: 'CATTY_GIFT_10_EUR',
        amount_off: 1000,
        currency: 'eur',
        duration: 'once',
      })
    }
    stripeRequest = { url, options }
    return Response.json({ url: 'https://checkout.stripe.com/c/pay/cs_test_session' })
  }

  const request = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: { Origin: env.ALLOWED_ORIGIN, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      giftCode: 'gift-k8p42',
      items: [{ productId: 18, quantity: 2, options: [] }],
    }),
  })
  const response = await checkoutWorker.fetch(request, env)
  const result = await response.json()
  const params = new URLSearchParams(stripeRequest.options.body)

  assert.equal(response.status, 200)
  assert.equal(result.url, 'https://checkout.stripe.com/c/pay/cs_test_session')
  assert.equal(params.get('discounts[0][coupon]'), 'CATTY_GIFT_10_EUR')
})

test('checkout rejects invalid gift codes and gift codes below €30', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  const invalidCodeRequest = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: { Origin: env.ALLOWED_ORIGIN, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      giftCode: 'NOT-A-CODE',
      items: [{ productId: 18, quantity: 2, options: [] }],
    }),
  })
  const invalidCodeResponse = await checkoutWorker.fetch(invalidCodeRequest, env)
  assert.equal(invalidCodeResponse.status, 400)

  const belowMinimumRequest = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: { Origin: env.ALLOWED_ORIGIN, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      giftCode: 'GIFT-M7X91',
      items: [{ productId: 5, quantity: 2, options: [] }],
    }),
  })
  const belowMinimumResponse = await checkoutWorker.fetch(belowMinimumRequest, env)
  const belowMinimumResult = await belowMinimumResponse.json()
  assert.equal(belowMinimumResponse.status, 400)
  assert.equal(
    belowMinimumResult.error,
    'Gift codes require a subtotal of €30 or more.'
  )
  assert.equal(stripeCalled, false)
})

test('checkout supports every tote bag design with the same server-side price', async () => {
  let stripeRequest
  globalThis.fetch = async (url, options) => {
    stripeRequest = { url, options }
    return Response.json({ url: 'https://checkout.stripe.com/c/pay/cs_test_session' })
  }

  const request = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: {
      Origin: env.ALLOWED_ORIGIN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: [21, 22, 23, 24].map((productId) => ({ productId, quantity: 1, options: [] })),
    }),
  })
  const response = await checkoutWorker.fetch(request, env)
  const params = new URLSearchParams(stripeRequest.options.body)

  assert.equal(response.status, 200)
  const expectedNames = [
    'Santa Dog Tote Bag',
    'Holly Cat Tote Bag',
    'Hello Winter Tote Bag',
    'Merry Christmas Tote Bag',
  ]
  expectedNames.forEach((name, index) => {
    assert.equal(params.get(`line_items[${index}][price_data][unit_amount]`), '1200')
    assert.equal(params.get(`line_items[${index}][price_data][product_data][name]`), name)
  })
})

test('checkout rejects category names and invalid quantities before contacting Stripe', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  for (const item of [
    { productId: 'Tumblers', quantity: 1, options: [] },
    { productId: 1, quantity: 1, options: [] },
    { productId: 3, quantity: 1, options: [] },
    { productId: 18, quantity: 1_000_000, options: [] },
  ]) {
    const request = new Request('https://checkout-api.example/api/create-checkout-session', {
      method: 'POST',
      headers: {
        Origin: env.ALLOWED_ORIGIN,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ items: [item] }),
    })
    const response = await checkoutWorker.fetch(request, env)
    assert.equal(response.status, 400)
  }

  assert.equal(stripeCalled, false)
})

test('checkout rejects requests from an unapproved origin', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  const request = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: {
      Origin: 'https://malicious.example',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ items: [{ productId: 1, quantity: 1, options: [] }] }),
  })
  const response = await checkoutWorker.fetch(request, env)

  assert.equal(response.status, 403)
  assert.equal(stripeCalled, false)
})

test('checkout session status is retrieved from Stripe, not trusted from the browser', async () => {
  let stripeRequest
  globalThis.fetch = async (url, options) => {
    stripeRequest = { url, options }
    return Response.json({
      mode: 'payment',
      currency: 'eur',
      status: 'complete',
      payment_status: 'paid',
      metadata: { storefront: 'catty-creations' },
      customer_email: 'buyer@example.com',
    })
  }

  const request = new Request(
    'https://checkout-api.example/api/checkout-session?session_id=cs_test_session',
    { headers: { Origin: env.ALLOWED_ORIGIN } }
  )
  const response = await checkoutWorker.fetch(request, env)
  const result = await response.json()

  assert.equal(stripeRequest.url, 'https://api.stripe.com/v1/checkout/sessions/cs_test_session')
  assert.equal(result.status, 'complete')
  assert.equal(result.paymentStatus, 'paid')
  assert.equal('customer_email' in result, false)
})
