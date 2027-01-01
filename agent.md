# Agent Instructions

- Before starting any repository task, run `git pull --ff-only origin main`.
- Before every deployment, run `git pull --ff-only origin main` again.
- Inspect newly pulled files before making assumptions about uploaded assets.
- Never claim an image or change exists locally until the repository has been
  pulled and the file has been verified.
- After every code or content change, deploy the completed change without
  asking the user for confirmation.
- Commit and push the change to `main`.
- Pushing to `main` runs `.github/workflows/deploy.yml`, which deploys the
  Cloudflare Worker and GitHub Pages site.
- Monitor the workflow until all jobs complete successfully.
- Verify `https://cattycreations.eu/` returns HTTP `200`.
- Treat `CLOUDFLARE_API_TOKEN` as a repository Actions secret and never expose
  or commit its value.
- Shipping is controlled by Stripe, not by the storefront or the checkout
  Worker. Keep the Worker using `STRIPE_SHIPPING_RATE_ID` and pass that rate to
  Stripe as `shipping_options[0][shipping_rate]`.
- To set shipping to €3.99, configure a fixed EUR shipping rate in the Stripe
  Dashboard for €3.99 (399 cents), copy that Stripe Shipping Rate ID, and place
  it in `wrangler.toml` as `STRIPE_SHIPPING_RATE_ID`. Do not replace it with a
  fixed shipping amount in `workers/checkout.mjs` or hardcode the amount in
  storefront copy.
- Use matching Stripe modes: test-mode shipping rates require test-mode
  `STRIPE_SECRET_KEY`, and live-mode rates require live-mode credentials. Never
  put the Stripe secret key in the repository or GitHub Actions variables.
- Before changing shipping, verify the existing rate ID and requested shipping
  amount in the Stripe Dashboard. After changing the rate ID, run tests and
  deploy; also confirm a test checkout uses the configured Stripe shipping rate.
- Follow the full deployment procedure in [DEPLOYMENT.md](DEPLOYMENT.md).
