import { FC } from "hono/jsx";
import { useRequestContext } from "hono/jsx-renderer";
import { Context } from "@/types";

export default (async () => {
  const c: Context = useRequestContext();
  const { db } = c.env;
  const keys = (await db.list<string>()).keys;
  const password_names = keys.map((key) => key["name"]);

  return (
    <>
      <title>password list</title>

      <div class="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8">
        {password_names.map((password_name) => (
          <a href={`/password-view/${password_name}`}>
            <div class="card bg-base-100 shadow-sm">
              <div class="card-body">
                <h2 class="card-title block text-center">{password_name}</h2>
              </div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}) as FC<{}>;
