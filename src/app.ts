import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import config from "./config/config";
import nunjucks from "./config/nunjucks";
import authenticator from "./middlewares/authenticator";
import supabase from "./middlewares/supabase";
import * as authController from "./controllers/authController";
import { errorHandler } from "./middlewares/errorHandler";
import errorCatcher from "./middlewares/errorCatcher";

const app = express();

app.use(cors({ origin: config.cors }));
app.use(cookieParser(config.cookieSecret));
app.use(supabase);
app.use(express.json());
app.use(express.static("public"));
app.use(
  morgan(
    ":method :url :status :response-time ms - :res[content-length] :user-agent",
  ),
);

app.set("view engine", "njk");
nunjucks.express(app);

// Routes
app.post("/signup", errorCatcher(authController.signUp));
app.post("/signin", errorCatcher(authController.signIn));
app.post("/signout", errorCatcher(authController.signOut));

app.get("/signin", (req, res) => res.render("signin"));
app.get("/signout", (req, res) => res.render("signout"));

// @ts-expect-error
app.get("/", authenticator, (req, res) => res.json(req.user));

app.use(errorHandler);

export default app;
