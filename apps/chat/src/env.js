import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  PUBLIC_WS_ENDPOINT: { public: true, static: true },
  DATABASE_URL: { static: true },
});
