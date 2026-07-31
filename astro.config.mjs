import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://cocktailliebe.pages.dev",
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
});
