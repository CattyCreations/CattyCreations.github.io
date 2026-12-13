import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import checkoutWorker from '../workers/checkout.mjs'

const originalFetch = globalThis.fetch
const env = {
  ALLOWED_ORIGIN: 'https://cattycreations.eu',
  STRIPE_SECRET_KEY: 'sk_test_example',
  STRIPE_SHIPPING_RATE_ID: 'shr_test_example',
}

afterEach(() => {
  globalThis.fetch = originalFetch
})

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
        { productId: 12, quantity: 1, options: [] },
        { productId: 13, quantity: 1, options: [] },
        { productId: 14, quantity: 1, options: [] },
        { productId: 15, quantity: 1, options: [] },
        { productId: 16, quantity: 1, options: [] },
        { productId: 17, quantity: 1, options: [] },
        { productId: 5, quantity: 1, options: [] },
        { productId: 10, quantity: 1, options: [] },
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
  assert.equal(params.get('allow_promotion_codes'), null)
  assert.equal(params.get('custom_text[submit][message]'), null)
  assert.equal(params.get('allowed_payment_method_types[0]'), 'card')
  assert.equal(params.get('line_items[0][price_data][unit_amount]'), '1690')
  assert.equal(params.get('line_items[0][quantity]'), '2')
  assert.equal(params.get('line_items[0][price_data][product_data][name]'), 'Santa Dog Cup')
  assert.equal(
    params.get('line_items[0][price_data][product_data][description]'),
    'Material: Premium Porcelain\nPersonalisation: Ada'
  )
  assert.equal(params.get('shipping_options[0][shipping_rate]'), 'shr_test_example')
  assert.equal(params.get('shipping_address_collection[allowed_countries][0]'), 'AT')
  assert.equal(params.get('metadata[storefront]'), 'catty-creations')
  const expectedProducts = [
    ['Cute Cat Cup', '1690', 'Material: Premium Porcelain'],
    ['Hello Winter Cup', '1690', 'Material: Premium Porcelain'],
    ['Christmas Santa Tumbler', '1990', 'Material: Glass'],
    ['Cute Christmas Cat Tumbler', '2190', 'Material: Glass'],
    ['Hello Winter Tumbler', '1990', 'Material: Glass'],
    ['Christmas Cookie Tumbler', '1990', 'Material: Glass'],
    ['Christmas Charm Tumbler', '1990', 'Material: Glass'],
    ['Cute Christmas Dog Tumbler', '2190', 'Material: Glass'],
    ['Tote Bag', '1200', null],
    ['Mystery Book Pack', '1850', null],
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

test('checkout rejects sold-out hampers before contacting Stripe', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  for (const productId of [8, 11]) {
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

test('CHRISTMAS promo code applies a 10% discount to server-side prices', async () => {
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
      promoCode: ' christmas ',
      items: [
        { productId: 18, quantity: 2, options: [] },
        { productId: 5, quantity: 1, options: [] },
      ],
    }),
  })
  const response = await checkoutWorker.fetch(request, env)
  const params = new URLSearchParams(stripeRequest.options.body)

  assert.equal(response.status, 200)
  assert.equal(params.get('line_items[0][price_data][unit_amount]'), '1521')
  assert.equal(params.get('line_items[0][quantity]'), '2')
  assert.equal(params.get('line_items[1][price_data][unit_amount]'), '1080')
  assert.equal(params.get('metadata[promo_code]'), 'CHRISTMAS')
  assert.equal(params.get('metadata[promo_discount_percent]'), '10')
  assert.equal(params.get('custom_text[submit][message]'), 'CHRISTMAS applied: 10% off.')
})

test('RVERNWAL promo code applies a 99% discount to server-side prices', async () => {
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
      promoCode: ' rvernwal ',
      items: [
        { productId: 18, quantity: 2, options: [] },
        { productId: 5, quantity: 1, options: [] },
      ],
    }),
  })
  const response = await checkoutWorker.fetch(request, env)
  const params = new URLSearchParams(stripeRequest.options.body)

  assert.equal(response.status, 200)
  assert.equal(params.get('line_items[0][price_data][unit_amount]'), '17')
  assert.equal(params.get('line_items[0][quantity]'), '2')
  assert.equal(params.get('line_items[1][price_data][unit_amount]'), '12')
  assert.equal(params.get('metadata[promo_code]'), 'RVERNWAL')
  assert.equal(params.get('metadata[promo_discount_percent]'), '99')
  assert.equal(params.get('custom_text[submit][message]'), 'RVERNWAL applied: 99% off.')
  assert.equal(params.get('shipping_options[0][shipping_rate]'), 'shr_test_example')
  assert.equal(params.get('shipping_options[1][shipping_rate_data][type]'), 'fixed_amount')
  assert.equal(params.get('shipping_options[1][shipping_rate_data][display_name]'), 'Free shipping')
  assert.equal(params.get('shipping_options[1][shipping_rate_data][fixed_amount][amount]'), '0')
  assert.equal(params.get('shipping_options[1][shipping_rate_data][fixed_amount][currency]'), 'eur')
})

test('checkout rejects unsupported promo codes before contacting Stripe', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  const request = new Request('https://checkout-api.example/api/create-checkout-session', {
    method: 'POST',
    headers: {
      Origin: env.ALLOWED_ORIGIN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      promoCode: 'NOT-CHRISTMAS',
      items: [{ productId: 18, quantity: 1, options: [] }],
    }),
  })
  const response = await checkoutWorker.fetch(request, env)
  const result = await response.json()

  assert.equal(response.status, 400)
  assert.equal(result.error, 'This promo code is invalid.')
  assert.equal(stripeCalled, false)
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
