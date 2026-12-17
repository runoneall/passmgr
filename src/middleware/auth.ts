import { Next } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import { Context } from "@/types";
import { aes256gcmkey, decrypt, encrypt } from "@/util/aes256gcm";
import { password_eq_hash, password_to_hash } from "@/util/password";

export const needauth = async (c: Context, next: Next) =>
  c.var.authed ? await next() : c.redirect("/login");

export const set_auth = (c: Context) => {
  const { password } = c.env;
  const password_hash = password_to_hash(password);
  const key = aes256gcmkey(password_hash);

  setCookie(c, "auth", encrypt(password_hash, key), {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 24 * 60 * 60,
  });
};

export default async (c: Context, next: Next) => {
  const { password } = c.env;
  const key = aes256gcmkey(password_to_hash(password));

  const authed = (() => {
    const password_hash_encrypted = getCookie(c, "auth");
    if (!password_hash_encrypted) return false;

    let password_hash: string;
    try {
      password_hash = decrypt(password_hash_encrypted, key);
    } catch {
      return false;
    }

    return password_eq_hash(password, password_hash);
  })();

  c.set("authed", authed);
  if (authed) set_auth(c);

  return await next();
};
