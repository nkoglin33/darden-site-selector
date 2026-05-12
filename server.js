// Darden Site Selector — minimal Railway deploy.
// Serves the single-file app from public/ behind HTTP Basic Auth.
// Healthcheck (/healthz) is intentionally before the auth middleware so Railway can probe it.

import express from "express";
import basicAuth from "express-basic-auth";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

const app = express();
app.set("trust proxy", 1);

app.get("/healthz", (_req, res) => res.send("ok"));

const user = process.env.AUTH_USER;
const pass = process.env.AUTH_PASS;
if (!user || !pass) {
  console.error("AUTH_USER and AUTH_PASS env vars are required.");
  process.exit(1);
}

app.use(basicAuth({
  users: { [user]: pass },
  challenge: true,
  realm: "Darden Site Selector",
}));

app.use(express.static(path.join(__dirname, "public"), { maxAge: "1h" }));

app.listen(PORT, () => console.log(`Darden Site Selector on :${PORT}`));
