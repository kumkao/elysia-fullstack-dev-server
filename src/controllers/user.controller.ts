import Elysia, { t } from "elysia";

export const UserController = new Elysia()

  .get("/", "Hello Elysia")
  .get("/user/:id", ({ params: { id } }) => id)
  .post("/form", ({ body }) => body, {
    body: t.Object(
      {
        username: t.String(),
        password: t.String(),
      },
      {
        description: "Expected a username and password",
      },
    ),
  });
