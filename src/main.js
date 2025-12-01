const express = require("express");

const app = express();

app.get("/status", (req, res) => {
  res.status(200).json({ status: "API is running" });
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
