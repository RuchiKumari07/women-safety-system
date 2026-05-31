const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { triggerSOS } = require("../controllers/sosController");

// 🚨 SOS SEND ROUTE
router.post("/send", auth, triggerSOS);

module.exports = router;