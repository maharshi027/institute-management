import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // Using Gmail service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Verify transporter connection
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Email service error:", error.message);
  } else {
    console.log("✅ Email service is ready");
  }
});

// Route to handle contact form submissions
app.post("/api/send-admission-inquiry", async (req, res) => {
  try {
    const { name, email, phone, batch, message } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !batch || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Email template for admin
    const adminMailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `New Admission Inquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #2c3e50;">New Admission Inquiry</h2>
          <hr style="border: none; border-top: 2px solid #3498db;">
          
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Batch Interested:</strong> ${batch}</p>
          
          <h3 style="color: #2c3e50;">Message:</h3>
          <p style="background-color: #f5f5f5; padding: 10px; border-left: 4px solid #3498db;">
            ${message}
          </p>
          
          <hr style="border: none; border-top: 1px solid #bbb; margin-top: 20px;">
          <p style="font-size: 12px; color: #888;">
            This is an automated email. Please respond directly to the student's email address.
          </p>
        </div>
      `,
    };

    // Email template for student confirmation
    const studentMailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Your Admission Inquiry - Dinesh Chemistry Academy",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #2c3e50;">Thank You for Your Inquiry</h2>
          <hr style="border: none; border-top: 2px solid #3498db;">
          
          <p>Dear ${name},</p>
          
          <p>Thank you for registering your admission inquiry with <strong>Dinesh Chemistry Academy</strong>. We have received your request for admission to <strong>${batch}</strong>.</p>
          
          <h3 style="color: #2c3e50;">Your Details:</h3>
          <ul style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">
            <li>Name: ${name}</li>
            <li>Email: ${email}</li>
            <li>Phone: ${phone}</li>
            <li>Batch: ${batch}</li>
          </ul>
          
          <p>Our admission team will review your inquiry and contact you shortly at the provided contact details.</p>
          
          <h3 style="color: #2c3e50;">Contact Information:</h3>
          <p>
            📍 Address: New Market, Ramkatha Marg, Mahoba, 210427<br>
            📞 Phone: +91 88878 63958<br>
            📧 Email: admissions@dineshchemistry.in
          </p>
          
          <hr style="border: none; border-top: 1px solid #bbb; margin-top: 20px;">
          <p style="font-size: 12px; color: #888;">
            Best regards,<br>
            Dinesh Chemistry Academy Team
          </p>
        </div>
      `,
    };

    // Send emails
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(studentMailOptions);

    res.status(200).json({
      success: true,
      message:
        "Admission inquiry sent successfully! Check your email for confirmation.",
    });
  } catch (error) {
    console.error("Email sending error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send inquiry. Please try again later.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "Server is running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(
    `📧 Email endpoint: POST http://localhost:${PORT}/api/send-admission-inquiry`,
  );
});
