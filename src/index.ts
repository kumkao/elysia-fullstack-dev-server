import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";
import { staticPlugin } from "@elysiajs/static";

import { UserController } from "@/controllers/user.controller";

const apiControllers = new Elysia({
  prefix: "/api",
}).use(UserController);

const app = new Elysia({
  aot: true,
})
  .use(
    staticPlugin({
      prefix: "/",
    }),
  )
  .use(
    openapi({
      // enabled: process.env.NODE_ENV !== "production",
    }),
  )
  .use(apiControllers)
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
