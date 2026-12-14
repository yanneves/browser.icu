import { DATABASE_URL } from "$app/env/private";

// `postgres` is imported lazily because its `workerd` build statically imports
// `cloudflare:sockets`, which Node can't load when SvelteKit analyses routes
// during `vite build`. See https://github.com/sveltejs/kit/issues/17979
export default async () => {
  const { default: postgres } = await import("postgres");
  return postgres(DATABASE_URL, { max: 5, fetch_types: false });
};
