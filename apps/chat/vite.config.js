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
            // `postgres` to its Workers build. In Node, the adapter's stand-in
            // for `cloudflare:sockets` throws as soon as a connection opens.
            // Use the Node build in dev only; builds keep the Workers build.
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
