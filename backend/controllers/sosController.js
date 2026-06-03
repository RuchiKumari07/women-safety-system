const SOSAlert = require("../models/SOSAlert");
const Contact = require("../models/Contact");
const sendEmergencyEmail = require("../utils/email");

console.log("🚨 NEW SOS CONTROLLER LOADED");

exports.triggerSOS = async (req, res) => {
  try {

    console.log("========== SOS START ==========");

    const user = req.user?.dataValues || req.user;
    const userId = Number(user.id);

    console.log("🔥 USER OBJECT:", user);
    console.log("🔥 FINAL USER ID:", userId);

    const { latitude, longitude } = req.body;

    console.log("LATITUDE:", latitude);
    console.log("LONGITUDE:", longitude);

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: "Location is required"
      });
    }

    const locationLink =
      `https://www.google.com/maps?q=${latitude},${longitude}`;

    // =========================
    // SAVE SOS ALERT
    // =========================

    console.log("🚀 BEFORE SOS CREATE");

    let alert;

    try {

      alert = await SOSAlert.create({
        userId: userId,
        latitude,
        longitude,
        status: "ACTIVE"
      });

      console.log("🚀 AFTER SOS CREATE");
      console.log("🚨 ALERT SAVED:", alert);

    } catch (err) {

      console.log("❌ SOSAlert.create FAILED");
      console.log(err);

      return res.status(500).json({
        success: false,
        message: err.message
      });
    }

    // =========================
    // GET CONTACTS
    // =========================

    console.log("🚀 BEFORE CONTACT QUERY");

    let contacts;

    try {

      contacts = await Contact.findAll({
        where: {
          userId: userId
        },
        raw: true
      });

      console.log("🚀 AFTER CONTACT QUERY");

    } catch (err) {

      console.log("❌ CONTACT QUERY FAILED");
      console.log(err);

      return res.status(500).json({
        success: false,
        message: err.message
      });
    }

    console.log("📞 CONTACTS:", contacts);
    console.log("📞 TOTAL CONTACTS:", contacts.length);

    if (contacts.length === 0) {
      console.log("⚠️ NO CONTACTS FOUND");
    }

    // =========================
    // SEND EMAILS
    // =========================

    for (const contact of contacts) {

      console.log("👤 CONTACT:", contact);

      if (!contact.email) {
        console.log("⚠️ EMAIL NOT FOUND");
        continue;
      }

      try {

        console.log("📨 SENDING EMAIL TO:", contact.email);

        sendEmergencyEmail(
          {
            name: user.name,
            email: contact.email,
            phone: user.phone || "N/A"
          },
          locationLink
        ).catch(err => console.log("Email Error:",err));

        console.log("✅ EMAIL SENT:", contact.email);

      } catch (err) {

        console.log("❌ EMAIL FAILED:", contact.email);
        console.log(err.message);
      }
    }

    console.log("========== SOS END ==========");

    return res.status(201).json({
      success: true,
      message: "🚨 SOS Triggered Successfully",
      alert,
      contactsNotified: contacts.length
    });

  } catch (error) {

    console.log("❌ MAIN SOS ERROR");
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};