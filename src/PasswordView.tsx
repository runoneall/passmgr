import { FC } from "hono/jsx";
import { useRequestContext } from "hono/jsx-renderer";
import { Script } from "vite-ssr-components/hono";
import PasswordList from "@/PasswordList";
import { Context } from "@/types";
import { Password } from "@/types/password";

export default (async ({ password_name }) => {
  const c: Context = useRequestContext();
  const { db } = c.env;
  const password_data_raw = await db.get(password_name);
  if (!password_data_raw) return <PasswordList />;
  const password_data: Password = JSON.parse(password_data_raw);

  return (
    <>
      <title>password view</title>

      <div class="screen-center">
        <div class="card bg-base-100 w-96 shadow-sm">
          <div class="card-body">
            <h2 class="card-title">{password_name}</h2>
          </div>

          <div class="flex flex-col gap-y-2 overflow-x-hidden px-4 pb-4">
            <div class="flex items-center justify-between">
              <label class="label">username</label>
              <pre class="text-nowrap">{password_data.username}</pre>
            </div>

            <div class="flex items-center justify-between">
              <label class="label">password</label>
              <pre class="text-nowrap">{password_data.password}</pre>
            </div>

            <div class="flex items-center justify-between">
              <label class="label">totp</label>
              <pre
                class="text-nowrap"
                data-totp
                data-secret={password_data.totp}
              />
            </div>

            <div class="flex items-center justify-between">
              <label class="label">note</label>
              <pre class="pl-2 break-all whitespace-pre-wrap">
                {password_data.note}
              </pre>
            </div>

            <Script src="/src/totp.ts" />
          </div>

          <div class="card-actions justify-end">
            <a class="btn btn-primary" href="/password-list">
              OK
            </a>
          </div>
        </div>
      </div>
    </>
  );
}) as FC<{ password_name: string }>;
