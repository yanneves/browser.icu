import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  PUBLIC_FATHOM_KEY: { public: true, static: true },
  PUBLIC_DISCORD_INVITE_KEY: { public: true, static: true },
});
