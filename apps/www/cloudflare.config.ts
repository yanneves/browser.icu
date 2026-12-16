import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "browser",
    // 2026-08-04 and later enable `nodejs_compat` by default
    compatibilityDate: "2026-12-01",
    domains: ["browser.icu"],
    observability: {
      enabled: true,
    },
  },
});
