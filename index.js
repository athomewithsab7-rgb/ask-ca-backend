const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend working 🚀");
});

app.post("/signup", (req, res) => {
  res.json({ message: "Signup success" });
});

app.listen(3000, () => console.log("Server running"));