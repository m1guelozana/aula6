import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import routes from "./routes.js";
import middlewareExample from "./src/middlewares/middleware.js";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT;
const connectionString = process.env.DB_URL;

mongoose
  .connect(connectionString)
  .then(() => {
    app.emit("ready");
  })
  .catch((e) => console.log(e));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve(__dirname, "public")));

app.use("/assets", express.static(path.join(__dirname, "frontend", "assets")));

app.use(middlewareExample);
app.use(routes);

app.set("views", path.resolve(__dirname, "src", "views"));
app.set("view engine", "ejs");

app.on("ready", () => {
  app.listen(port, () =>
    console.log(`Server is running at http://localhost:${port}`)
  );
});
