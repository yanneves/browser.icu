import { redirect } from "@sveltejs/kit";
import { PUBLIC_DISCORD_INVITE_KEY } from "$app/env/public";

export const load = () => {
  redirect(307, `https://discord.gg/${PUBLIC_DISCORD_INVITE_KEY}`, {
    external: true,
  });
};
