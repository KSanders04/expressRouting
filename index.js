import { names, hello } from "./routes.js";
import express from "express";

const app = express();
const port = 3000;

app.get("/hello", hello());
app.get("/api/names", names());

app.listen(port, () => {
  console.log("listening on port " + port);
});
