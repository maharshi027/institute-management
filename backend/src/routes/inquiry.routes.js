import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};

router.post("/send-admission-inquiry", async (req, res) => {
  try {
    const { name, email, phone, batch, message } = req.body || {};

    if (!name || !email || !phone || !batch || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const transporter = createTransporter();
    if (!transporter) {
      return res.status(503).json({
        success: false,
        message:
          "Email service is not configured yet. Please call or WhatsApp us directly.",
      });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeBatch = escapeHtml(batch);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    const fromAddress = process.env.EMAIL_FROM || process.env.EMAIL_USER;
    const toAddress = process.env.EMAIL_TO || process.env.EMAIL_USER;

    const adminMailOptions = {
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject: `New Admission Inquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #4f46e5;">New Admission Inquiry</h2>
          <hr style="border: none; border-top: 2px solid #4f46e5;">
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Batch Interested:</strong> ${safeBatch}</p>
          <h3 style="color: #1e2440;">Message:</h3>
          <p style="background-color: #f5f5ff; padding: 12px; border-left: 4px solid #4f46e5;">
            ${safeMessage}
          </p>
        </div>
      `,
    };

    const studentMailOptions = {
      from: fromAddress,
      to: email,
      subject: "Your Admission Inquiry - Dinesh Chemistry Classes",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #4f46e5;">Thank You for Your Inquiry</h2>
          <hr style="border: none; border-top: 2px solid #4f46e5;">
          <p>Dear ${safeName},</p>
          <p>Thank you for registering your admission inquiry with <strong>Dinesh Chemistry Classes</strong>. We have received your request for <strong>${safeBatch}</strong>.</p>
          <ul style="background-color: #f5f5ff; padding: 15px 25px; border-radius: 6px;">
            <li><strong>Name:</strong> ${safeName}</li>
            <li><strong>Email:</strong> ${safeEmail}</li>
            <li><strong>Phone:</strong> ${safePhone}</li>
            <li><strong>Batch:</strong> ${safeBatch}</li>
          </ul>
          <p>Our team will review your inquiry and reach out shortly.</p>
          <p>
            Address: New Market, Ramkatha Marg, Mahoba, 210427<br>
            Phone: +91 88878 63958<br>
            Email: admissions@dineshchemistry.in
          </p>
          <p>Best regards,<br>Dinesh Chemistry Classes</p>
        </div>
      `,
    };

    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(studentMailOptions);

    return res.status(200).json({
      success: true,
      message:
        "Admission inquiry sent successfully! Check your email for confirmation.",
    });
  } catch (error) {
    console.error("Email sending error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send inquiry. Please try again later.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "Server is running" });
});

export default router;
