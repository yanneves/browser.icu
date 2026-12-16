import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "browser-chat",
    // 2026-08-04 and later enable `nodejs_compat` by default
    compatibilityDate: "2026-12-01",
    domains: ["chat.browser.icu"],
    observability: {
      enabled: true,
    },
  },
});
