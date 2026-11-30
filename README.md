# CattyCreationsUI

Website for Catty Creations.

## GitHub Pages

The site is deployed from the `main` branch using GitHub Actions:

1. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
2. Push a commit to `main`, or run the **Deploy to GitHub Pages** workflow manually.

The published site is available at <https://cattycreations.github.io/>.

The production build prerenders the storefront, `/studio/`, and
`/fulfillment-services/` to readable HTML before deployment, then hydrates those
pages in the browser for interactive use.

## Design studio

Visit `/studio/` to create a mug-wrap or tumbler design with stickers, uploaded
SVG or PNG artwork and text, then download it as a transparent 300 DPI PNG.
PNG artwork is embedded in an SVG for the editor. Designs are created in your
browser and are not uploaded.

## Fulfillment services

Visit `/fulfillment-services/` for help entering the EU market as a small
business based outside the EU. Services cover manufacturing, packing, delivery,
and legal representation for EU packaging EPR requirements, while you retain
full control of your brand and products. There is no minimum order; typical
turnaround is 3–4 days. Inquiries go to <mailto:contact@cattycreations.eu>.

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
