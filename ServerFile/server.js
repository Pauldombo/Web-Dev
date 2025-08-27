const express = require("express");
const bodyparser = require("body-parser");

const app = express();
app.use(bodyparser.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.post("/greet", (req, res) => {
  const { name } = req.body;

  res.send(`Hello ${name}`);
});

app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});
