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
        { productId: 1, quantity: 2, options: ['Personalisation: Ada'] },
        { productId: 12, quantity: 1, options: [] },
        { productId: 13, quantity: 1, options: [] },
        { productId: 14, quantity: 1, options: [] },
        { productId: 15, quantity: 1, options: [] },
        { productId: 16, quantity: 1, options: [] },
        { productId: 17, quantity: 1, options: [] },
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
  assert.equal(params.get('line_items[0][price_data][unit_amount]'), '1900')
  assert.equal(params.get('line_items[0][quantity]'), '2')
  assert.equal(params.get('line_items[0][price_data][product_data][name]'), 'Mug')
  assert.equal(params.get('line_items[0][price_data][product_data][description]'), 'Personalisation: Ada')
  assert.equal(params.get('shipping_options[0][shipping_rate]'), 'shr_test_example')
  assert.equal(params.get('shipping_address_collection[allowed_countries][0]'), 'AT')
  assert.equal(params.get('metadata[storefront]'), 'catty-creations')
  assert.equal(params.get('line_items[1][price_data][unit_amount]'), '1990')
  assert.equal(params.get('line_items[1][price_data][product_data][name]'), 'Christmas Santa')
  assert.equal(params.get('line_items[2][price_data][unit_amount]'), '1990')
  assert.equal(params.get('line_items[2][price_data][product_data][name]'), 'Cute Christmas Cat')
  assert.equal(params.get('line_items[3][price_data][unit_amount]'), '2190')
  assert.equal(params.get('line_items[3][price_data][product_data][name]'), 'Hello Winter')
  assert.equal(params.get('line_items[4][price_data][unit_amount]'), '1990')
  assert.equal(params.get('line_items[4][price_data][product_data][name]'), 'Christmas Cookie')
  assert.equal(params.get('line_items[5][price_data][unit_amount]'), '2190')
  assert.equal(params.get('line_items[5][price_data][product_data][name]'), 'Christmas Charm')
  assert.equal(params.get('line_items[6][price_data][unit_amount]'), '1990')
  assert.equal(params.get('line_items[6][price_data][product_data][name]'), 'Cute Christmas Dog')
})

test('checkout rejects category names and invalid quantities before contacting Stripe', async () => {
  let stripeCalled = false
  globalThis.fetch = async () => {
    stripeCalled = true
    return Response.json({})
  }

  for (const item of [
    { productId: 'Tumblers', quantity: 1, options: [] },
    { productId: 3, quantity: 1, options: [] },
    { productId: 1, quantity: 1_000_000, options: [] },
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
