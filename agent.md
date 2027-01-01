# Agent Instructions

- After every code or content change, deploy the completed change without
  asking the user for confirmation.
- Commit and push the change to `main`.
- Pushing to `main` runs `.github/workflows/deploy.yml`, which deploys the
  Cloudflare Worker and GitHub Pages site.
- Monitor the workflow until all jobs complete successfully.
- Verify `https://cattycreations.eu/` returns HTTP `200`.
- Treat `CLOUDFLARE_API_TOKEN` as a repository Actions secret and never expose
  or commit its value.
- Follow the full deployment procedure in [DEPLOYMENT.md](DEPLOYMENT.md).
