// routes/otpRoutes.js

const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

// In-memory store: { email: { code, expiresAt } }
const otpStore = {};

// Gmail Transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS
    }
});

// POST /api/otp/send
router.post("/send", async (req, res) => {
    const { email } = req.body;
    if (!email) return res.json({ success: false, message: "Email is required" });

    const code = String(Math.floor(100000 + Math.random() * 900000));
    otpStore[email] = { code, expiresAt: Date.now() + 5 * 60 * 1000 };

    try {
        await transporter.sendMail({
            from: `"AgriFresh 🌱" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: "Your AgriFresh OTP Code",
            html: `
                <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;
                            padding:32px;border:1px solid #d4e8d4;border-radius:16px;">
                    <div style="text-align:center;margin-bottom:24px;">
                        <h2 style="color:#2e7d32;margin:0;">🌱 AgriFresh</h2>
                        <p style="color:#666;font-size:0.9rem;margin-top:4px;">Farm Fresh to Your Doorstep</p>
                    </div>
                    <p style="font-size:15px;color:#333;">Your One-Time Password (OTP) is:</p>
                    <div style="text-align:center;margin:28px 0;">
                        <span style="font-size:40px;font-weight:900;letter-spacing:14px;
                                     color:#2e7d32;background:#e8f5e9;
                                     padding:14px 28px;border-radius:12px;
                                     border:2px dashed #a5d6a7;">
                            ${code}
                        </span>
                    </div>
                    <p style="font-size:13px;color:#888;text-align:center;">
                        This OTP is valid for <strong>5 minutes</strong> only.
                    </p>
                    <p style="font-size:13px;color:#e53e3e;text-align:center;">
                        Do not share this OTP with anyone.
                    </p>
                    <hr style="border:none;border-top:1px solid #d4e8d4;margin:24px 0;">
                    <p style="font-size:12px;color:#aaa;text-align:center;">
                        If you did not request this, please ignore this email.
                    </p>
                </div>
            `
        });
        console.log(`OTP sent to ${email}: ${code}`);
        res.json({ success: true, message: "OTP sent to " + email });
    } catch (err) {
        console.error("Email error:", err.message);
        res.json({ success: false, message: "Failed to send OTP. Check Gmail credentials." });
    }
});

// POST /api/otp/verify
router.post("/verify", (req, res) => {
    const { email, otp } = req.body;
    if (!email || !otp) return res.json({ success: false, message: "Email and OTP are required" });

    const record = otpStore[email];
    if (!record) return res.json({ success: false, message: "No OTP found. Request a new one." });
    if (Date.now() > record.expiresAt) {
        delete otpStore[email];
        return res.json({ success: false, message: "OTP expired. Request a new one." });
    }
    if (record.code !== String(otp)) {
        return res.json({ success: false, message: "Incorrect OTP. Try again." });
    }

    delete otpStore[email];
    res.json({ success: true, message: "OTP verified successfully" });
});

module.exports = router;