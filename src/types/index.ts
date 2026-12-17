import { KVNamespace } from "@cloudflare/workers-types";
import { Context as HonoContext } from "hono";
import { UseAuth } from "@/types/auth";

export type Environment = {
  Bindings: {
    password: string;
    db: KVNamespace;
  };
  Variables: UseAuth;
};

export type Context = HonoContext<Environment>;
