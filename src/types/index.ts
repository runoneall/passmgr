import { KVNamespace } from "@cloudflare/workers-types";
import { Context as HonoContext } from "hono";

export type Environment = {
  Bindings: {
    db: KVNamespace;
  };
  Variables: {};
};

export type Context = HonoContext<Environment>;
