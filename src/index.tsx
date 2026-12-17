import { Hono } from "hono";
import PasswordList from "@/PasswordList";
import PasswordView from "@/PasswordView";
import login from "@/login";
import auth, { needauth } from "@/middleware/auth";
import checkenv from "@/middleware/checkenv";
import renderer from "@/middleware/renderer";
import { Environment } from "@/types";

const app = new Hono<Environment>();
app.use(checkenv);
app.use(auth);
app.use(renderer);

app.get("/", needauth, (c) => c.redirect("/password-list"));

app
  .get("/login", (c) => {
    return c.render(<login.Form />);
  })
  .post(login.Submit);

app.get("/password-list", needauth, (c) => c.render(<PasswordList />));

app.get("/password-view/:password_name", needauth, (c) => {
  const { password_name } = c.req.param();
  return c.render(<PasswordView password_name={password_name} />);
});

export default app;
