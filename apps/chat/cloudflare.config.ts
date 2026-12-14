import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "browser-chat",
    compatibilityDate: "2025-01-01",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["chat.browser.icu"],
    observability: {
      enabled: true,
    },
  },
});
