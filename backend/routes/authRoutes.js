const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const authController = require("../controllers/authController");

console.log("AUTH CONTROLLER:", authController);

// REGISTER
router.post("/register", authController.register);

// LOGIN
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgotPassword);
router.get("/profile", auth, async (req, res) => {

    res.json({
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        phone: req.user.phone
    });

});
module.exports = router;