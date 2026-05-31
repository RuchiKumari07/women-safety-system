const nodemailer = require("nodemailer");

async function sendEmergencyEmail(user, locationLink) {
    try {

        console.log("🔥 EMAIL FUNCTION ENTERED");

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.verify();
        console.log("✅ SMTP VERIFIED");

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: "🚨 SOS ALERT",
            text: `Emergency Alert!\n\n${user.name} needs help\n\nLocation:\n${locationLink}`
        };

        const info = await transporter.sendMail(mailOptions);

        console.log("✅ EMAIL SENT:", info.messageId);

        return info;

    } catch (error) {
        console.log("❌ EMAIL ERROR:", error.message);
        throw error;
    }
}

module.exports = sendEmergencyEmail;