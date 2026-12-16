import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "browser-persona",
    // 2026-08-04 and later enable `nodejs_compat` by default
    compatibilityDate: "2026-12-01",
    domains: ["persona.browser.icu"],
    observability: {
      enabled: true,
    },
  },
});
