import { FC } from "hono/jsx";
import { set_auth } from "@/middleware/auth";
import { Context } from "@/types";
import form from "@/util/form";
import { password_eq_hash, password_to_hash } from "@/util/password";

export default {
  Form: (() => {
    return (
      <>
        <title>login</title>

        <div class="flex-center h-dvh w-dvw items-center">
          <form action="/login" method="post">
            <fieldset>
              <legend>input password</legend>

              <label class="input">
                <svg
                  class="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
                  </g>
                </svg>

                <input type="password" name="password" required />
              </label>

              <button type="submit">login</button>
            </fieldset>
          </form>
        </div>
      </>
    );
  }) as FC<{}>,

  Submit: async (c: Context) => {
    const body = form(await c.req.formData());
    const password = body.text("password");
    const password_hash = password_to_hash(c.env.password);

    if (!password || !password_eq_hash(password, password_hash))
      return c.redirect("/login");

    set_auth(c);
    return c.redirect("/");
  },
};
