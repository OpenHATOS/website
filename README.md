<img src="public/hat.svg" alt="The HATOS logo: a baseball cap with a terminal prompt" width="120">

# openhatos.org website

The website for [HATOS](https://github.com/openhatos), served at
<https://www.openhatos.org>.

**Status:** a "coming soon" placeholder page with the HATOS hat logo and a
404 page. The plan for the full site (docs from the OS repository, a blog
drawn from the archived engineering worklog and newer docs, commits, PRs and
issues, downloads) is in
[proposal 0001](https://github.com/openhatos/.github/blob/main/proposals/0001-org-structure.md).

## How it works

- [Astro](https://astro.build) builds a fully static site into `dist/`. There
  is no Astro adapter and no server code.
- A Cloudflare Worker with [static assets](https://developers.cloudflare.com/workers/static-assets/)
  serves `dist/` (`wrangler.jsonc`). It has no script, so every request is a
  static file. Unknown paths get `404.html`.
- The Worker is bound to the custom domain `www.openhatos.org`. Wrangler
  creates its DNS record and certificate. The `workers.dev` URL and preview
  URLs are off.

## Commands

You need Node.js 24 or later.

```sh
npm install       # install Astro and Wrangler
npm run dev       # local dev server at http://localhost:4321
npm run check     # type-check the Astro files
npm run build     # build dist/
npm run preview   # build, then serve dist/ with the Workers runtime
npm run deploy    # build and deploy to www.openhatos.org
```

`npm run deploy` needs Cloudflare access to the account that holds the
`openhatos.org` zone: either `npx wrangler login`, or a
`CLOUDFLARE_API_TOKEN` environment variable.

## Continuous deployment

`.github/workflows/ci.yml` checks and builds every pull request and push, and
does a Wrangler dry run. On a push to `main` its `deploy` job runs
`npm run deploy` in the `production` environment, but only when the
repository secret `CLOUDFLARE_API_TOKEN` exists. Until then the job skips
the deploy and deploys are manual.

To turn on automatic deploys, create a Cloudflare API token with the
"Edit Cloudflare Workers" template, limited to the `openhatos.org` account and
zone, and save it as the `CLOUDFLARE_API_TOKEN` secret of the `production`
environment.

## Limits

- The site is served only on `www.openhatos.org`. The bare `openhatos.org`
  sends a permanent (301) redirect to `https://www.openhatos.org`, keeping
  the path and query string. That redirect is set in the Cloudflare zone, not
  in this repository: a proxied placeholder `AAAA 100::` record for the apex,
  plus a Single Redirect rule ("Redirect openhatos.org to
  www.openhatos.org"). It is planned to move into the `infra` repository.
- The page has no analytics, cookies or external fonts.
- The repository has no licence file yet.
