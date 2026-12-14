import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "browser-persona",
    compatibilityDate: "2025-01-01",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["persona.browser.icu"],
    observability: {
      enabled: true,
    },
  },
});
