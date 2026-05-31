const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { addContact, getContacts, deleteContact } = require("../controllers/contactController");

router.post("/add", auth, addContact);
router.get("/all", auth, getContacts);
router.delete("/delete/:id", auth, deleteContact);

module.exports = router;