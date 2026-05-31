const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// ===================== ENV LOAD (ONLY ONCE) =====================
dotenv.config();

const sequelize = require("./config/db");

// ===================== MODELS =====================
const User = require("./models/User");
const SOSAlert = require("./models/SOSAlert");
const Contact = require("./models/Contact");

// ===================== ROUTES =====================
const sosRoutes = require("./routes/sosRoutes");
const contactRoutes = require("./routes/contactRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

// ===================== APP =====================
const app = express();

// ===================== MIDDLEWARE =====================
app.use(cors());
app.use(express.json());

// DEBUG MIDDLEWARE
app.use((req, res, next) => {
  console.log("🔥 HIT:", req.method, req.url);
  next();
});

// ===================== ROUTES =====================
app.use("/api/auth", authRoutes);
app.use("/api/sos", sosRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

// ===================== TEST ROUTES =====================
app.get("/ping", (req, res) => {
  res.send("PING OK");
});

app.get("/", (req, res) => {
  res.send("Women Safety Backend Running");
});

// ===================== DB CONNECTION =====================
sequelize.authenticate()
  .then(() => {
    console.log("✅ MySQL Connected Successfully");
  })
  .catch((err) => {
    console.log("❌ MySQL Connection Failed");
    console.log(err.message);
  });

// ===================== SYNC DB =====================
sequelize.sync({ alter: true })
  .then(() => {
    console.log("✅ Database Synced with ALTER");
  })
  .catch((err) => {
    console.log("❌ Sync Error:", err.message);
  });

// ===================== START SERVER =====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});