// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

// Canonical URL for RSS / sitemap / og:url. When deploying:
// - Cloudflare Pages: set PUBLIC_SITE_URL (Production) to your custom domain, or rely on CF_PAGES_URL for *.pages.dev.
const site = process.env.PUBLIC_SITE_URL || process.env.CF_PAGES_URL || "https://mittaniblog.com";

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [mdx(), sitemap()],
  adapter: cloudflare(),
});