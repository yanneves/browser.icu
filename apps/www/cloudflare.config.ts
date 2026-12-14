import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "browser",
    compatibilityDate: "2025-01-01",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["browser.icu"],
    observability: {
      enabled: true,
    },
  },
});
