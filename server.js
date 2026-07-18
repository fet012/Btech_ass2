const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));

app.use((req, res, next) => {
  console.log(`${req.method}  ${req.url}`);
  next();
});

// app.get("/", (req, res) => res.send("My Week 2 API"));

app.post("/user", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    res.status(400).json({ error: "Name or email is missing" });
  }
  res.status(201).json({ message: ` User ${name}` });
});

app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  res.status(200).json({ message: ` User ${id} profile` });
});
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
