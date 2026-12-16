import { Hono } from "hono";
import renderer from "@/middleware/renderer";
import { Environment } from "@/types";

const app = new Hono<Environment>();
app.use(renderer);

export default app;
