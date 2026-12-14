import { fileURLToPath } from "node:url";
import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ command, isPreview }) => ({
  plugins: [
    tailwindcss(),
    sveltekit({ compilerOptions: { runes: true }, adapter: adapter() }),
  ],
  resolve: {
    alias:
      command === "serve" && !isPreview
        ? [
            // `vite dev` runs server code in Node, but the adapter resolves
            // `postgres` to its Workers build, which imports `cloudflare:sockets`.
            // Use the Node build in dev only; builds keep the Workers build.
            // See https://github.com/sveltejs/kit/issues/17528
            {
              find: /^postgres$/,
              replacement: fileURLToPath(import.meta.resolve("postgres")),
            },
          ]
        : [],
  },
  server: {
    // Sets `host: true` if inside GitHub Codespaces to listen on all addresses,
    // see https://vitejs.dev/config/server-options.html#server-host
    host: !!process.env.CODESPACES,
  },
}));
