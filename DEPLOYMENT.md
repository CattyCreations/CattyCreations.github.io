# Deployment

## Rule

After every code or content change, deploy it to production without asking the
user for confirmation. Do not stop after a local build or test: commit the
completed change, push it to `main`, and verify the GitHub Actions deployment.

## Production targets

- Website: GitHub Pages at <https://cattycreations.eu/>
- Cloudflare Worker: `catty-creations-checkout`
- Worker configuration: `wrangler.toml`
- Deployment workflow: `.github/workflows/deploy.yml`

## Required GitHub Actions configuration

The repository must contain a GitHub Actions secret named
`CLOUDFLARE_API_TOKEN`. The workflow passes it to Wrangler as
`CLOUDFLARE_API_TOKEN`.

The Cloudflare token needs permission to deploy the
`catty-creations-checkout` Worker and manage its required bindings, including
R2 Storage for `catty-creations-order-photos`.

The website build can use these optional repository variables:

- `VITE_CHECKOUT_API_URL`
- `VITE_GTM_CONTAINER_ID`
- `VITE_GA4_MEASUREMENT_ID`
- `VITE_META_PIXEL_ID`

## Automated deployment

Pushing any commit to `main` triggers the `Deploy to GitHub Pages` workflow.
The workflow performs these steps:

1. Checks out `main`.
2. Installs Node.js dependencies.
3. Deploys the Cloudflare Worker with `npx wrangler deploy`.
4. Builds the storefront and prerendered `/studio/` page with `npm run build`.
5. Uploads `dist` as the GitHub Pages artifact.
6. Deploys the artifact to GitHub Pages.

The workflow can also be started manually with the `workflow_dispatch` trigger.

## Deployment procedure

For every completed change:

```sh
npm ci
npm test
npm run build
git add -A
git diff --cached --stat
git commit -m "Describe the change"
git push origin main
```

After pushing, monitor the deployment:

```sh
gh run list --workflow deploy.yml --limit 3
gh run watch <run-id> --exit-status
```

Replace `<run-id>` with the ID for the new push.

## Verification

After the workflow succeeds, verify the production site:

```sh
curl -I https://cattycreations.eu/
```

The expected response is HTTP `200`. For Cloudflare-specific failures, inspect
the `Deploy Cloudflare Worker` job in the workflow run.

## Troubleshooting

- If the Worker job reports that `CLOUDFLARE_API_TOKEN` is unset, add the
  repository Actions secret with that exact name.
- If Cloudflare reports `Invalid access token` or code `9109`, replace the
  secret with a valid token that has the required permissions.
- If the build passes but Pages does not update, inspect the `deploy` job and
  confirm GitHub Pages is configured to use GitHub Actions.
