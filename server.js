const express = require("express");
const dotenv = require("dotenv");
const sequelize = require("./config/db");

dotenv.config();

console.log("SERVER FILE LOADED");
console.log("Testing MySQL connection...");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Women Safety Backend Running");
});

sequelize.authenticate()
  .then(() => {
    console.log("✅ MySQL Connected Successfully");
  })
  .catch((err) => {
    console.log("❌ MySQL Connection Failed");
    console.log(err.message);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});