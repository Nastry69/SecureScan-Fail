import express from "express";
const app = express();

/**
 * XSS: renvoie tel quel une entrée utilisateur dans du HTML
 */
app.get("/greet", (req, res) => {
  const name = req.query.name || "anonymous";
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send(`<h1>Hello ${name}</h1>`); // pas d'échappement
});

app.listen(3010);