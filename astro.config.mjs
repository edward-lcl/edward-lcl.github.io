// @ts-check
import { defineConfig } from "astro/config";
import { links } from "./src/data/links.ts";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  output: "static",
  site: links.website,
  base: "/",
  integrations: [sitemap()],
});
