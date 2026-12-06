// @ts-check
import { defineConfig } from "astro/config";

// A fully static build. Cloudflare Workers serves dist/ as static assets
// (see wrangler.jsonc), so no Astro adapter is needed.
export default defineConfig({
  site: "https://www.openhatos.org",
  output: "static",
});
