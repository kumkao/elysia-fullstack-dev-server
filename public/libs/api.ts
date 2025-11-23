import { treaty } from "@elysiajs/eden";
import type { App } from "@server";

export const api = treaty<App>(process.env.SITE_URL || "http://127.0.0.1:3000");
