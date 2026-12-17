import { Next } from "hono";
import { Context } from "@/types";

export default async (c: Context, next: Next) => {
  const { password, db } = c.env;
  if (!password) return c.text("need password", 500);
  if (!db) return c.text("need db", 500);
  return await next();
};
