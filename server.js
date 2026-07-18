const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.get("/", (req, res) => res.send("My Week 2 API"));

app.post("/user", (req, res) => {
  const { name, email } = req.body;
  res.status(201).json.send({ message: ` User ${name}`})
});

app.get("/user/:id", (req, res) => {
  const { name, email } = req.body;
  res.status(201).json.send({ message: ` User ${name}`})
});
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
