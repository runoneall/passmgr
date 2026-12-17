import { Hono } from "hono";
import auth from "@/middleware/auth";
import checkenv from "@/middleware/checkenv";
import renderer from "@/middleware/renderer";
import { Environment } from "@/types";

const app = new Hono<Environment>();
app.use(checkenv);
app.use(auth);
app.use(renderer);

export default app;
