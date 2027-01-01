# CattyCreationsUI

Website for Catty Creations.

## GitHub Pages

See [DEPLOYMENT.md](DEPLOYMENT.md) for the complete deployment procedure and the
repository rule to deploy every completed change automatically.

The site is deployed from the `main` branch using GitHub Actions:

1. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
2. Push a commit to `main`, or run the **Deploy to GitHub Pages** workflow manually.

The published site is available at <https://cattycreations.github.io/>.

The production build prerenders the storefront and `/studio/` to readable HTML
before deployment, then hydrates those pages in the browser for interactive use.

Storefront image sources are organized under `public/images/brand/` and
`public/images/products/`; the build copies them into generated output.

## Payments and checkout

The storefront uses Stripe-hosted Checkout. Card details are entered on Stripe
and are never handled by this website. The Cloudflare Worker in
`workers/checkout.mjs` creates Checkout sessions from a server-side product
price list, collects contact and EU shipping details, and verifies payment
status when a customer returns. Orders and receipts are available in the
Stripe dashboard; automated fulfilment is not configured.

To set up and test checkout:

1. Create a Stripe account and use **test mode**. In the Stripe dashboard, add
   a fixed EUR shipping rate if you want a saved Stripe shipping template.
2. Create a Cloudflare API token with Account Workers Scripts:Edit and R2
   Storage:Edit permissions. Set it as the Codespace secret
   `CLOUDFLARE_API_TOKEN`; do not commit the token.
3. Deploy the Worker with Wrangler:

   ```sh
   npx wrangler r2 bucket create catty-creations-order-photos
   npx wrangler deploy
   npx wrangler secret put STRIPE_SECRET_KEY
   ```

   Enter the Stripe test secret key only in Wrangler's secure prompt. In the
   Cloudflare Worker settings, configure `ALLOWED_ORIGIN` in `wrangler.toml` to
   match the storefront's exact origin. The checkout uses a fixed €3.99 shipping
   amount and does not require a Stripe shipping rate ID.
4. Add a GitHub Actions repository variable named `VITE_CHECKOUT_API_URL` with
   the deployed Worker URL (for example,
   `https://catty-creations-checkout.<your-account>.workers.dev`), then run the
   **Deploy to GitHub Pages** workflow. Without this variable, checkout stays
   disabled and the site displays a contact message.
5. Test a complete checkout using Stripe's test card details. Use a test-mode
   shipping rate and test secret key; never put a Stripe secret in the website
   or GitHub Actions variables.

The Worker validates product IDs and quantities, determines prices on the
server, verifies photo uploads against private storage, and restricts shipping
to Germany, Italy, and the Netherlands. Keep its product list in sync with the
storefront when product prices change.
`npm test` runs the focused checkout Worker tests.

Personalisation photos are uploaded to the private
`catty-creations-order-photos` R2 bucket. A private, expiring download link is
attached to the corresponding Stripe line item. Photos are automatically
deleted 30 days after upload; the Worker runs a daily cleanup task.

Stripe test mode does not charge transaction fees. Cloudflare Workers has a
free plan with usage limits. Live Stripe payments incur transaction fees at
the rate applicable to the merchant's country and payment method. Before
accepting live orders, switch the Worker to live Stripe credentials and a
live-mode shipping rate, and review applicable tax, shipping, and privacy
requirements. Stripe does not automatically email receipts for test payments.
For live payments, enable successful-payment receipts in the Stripe dashboard
if you want Stripe to email customers.

## Visitor analytics and Meta retargeting

The site includes a consent banner and a consent-first analytics module. It
does not load Google Analytics or the Meta Pixel until the visitor accepts
analytics and advertising cookies.

When IDs are available, add these repository Actions variables:

| Variable | Example |
| --- | --- |
| `VITE_GTM_CONTAINER_ID` | `GTM-XXXXXXX` |
| `VITE_GA4_MEASUREMENT_ID` | `G-XXXXXXXXXX` (optional direct-GA4 fallback) |
| `VITE_META_PIXEL_ID` | Numeric Pixel ID from Meta Events Manager |

The deployment workflow passes both variables into the browser build. Before
values are configured, tracking remains disabled. The tracked storefront
events are `PageView`, `ViewContent`, `AddToCart`, `InitiateCheckout`, and
`Purchase`. Create Meta custom audiences and retargeting campaigns in Meta Ads
Manager after the Pixel begins reporting events.

## Design studio

Visit `/studio/` to create a mug-wrap or tumbler design with stickers, uploaded
SVG or PNG artwork and text, then download it as a transparent 300 DPI PNG.
PNG artwork is embedded in an SVG for the editor. Designs are created in your
browser and are not uploaded.


## Custom domain

The site is configured for <https://cattycreations.eu/>.

In the domain registrar's DNS settings, configure both the apex domain and `www`
subdomain:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `cattycreations.github.io` |

Then, in the GitHub repository, open **Settings > Pages** and verify
`cattycreations.eu` as the custom domain. Enable **Enforce HTTPS** after DNS
verification succeeds.
