import express from "express";
import { pingHostBad } from "./cmd.js";
import { findUserByEmailBad } from "./sql.js";
import { encryptSensitiveData, hashPasswordBad } from "./crypto.js";
import { insecureHttpsAgent } from "./url.js";

const app = express();
app.use(express.json());

app.get("/sql", async (req, res) => {
  const email = req.query.email || "";
  const rows = await findUserByEmailBad(email);
  res.json({ rows });
});

app.get("/cmd", async (req, res) => {
  const host = req.query.host || "127.0.0.1";
  const out = await pingHostBad(host);
  res.type("text/plain").send(out);
});

app.get("/crypto", (req, res) => {
  const secret = req.query.secret || "demo";
  res.json({
    encrypted: encryptSensitiveData(secret),
    hash: hashPasswordBad(secret),
    agent: !!insecureHttpsAgent()
  });
});

app.listen(3000, () => console.log("vuln-lab running on http://localhost:3000"));