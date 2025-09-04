import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import nodemailer from "nodemailer";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertContactMessageSchema.parse(req.body);

      // Store the message
      const message = await storage.createContactMessage(validatedData);

      // Send email notification
      await sendContactEmail(validatedData);

      res.json({ success: true, message: "Message sent successfully" });
    } catch (error) {
      console.error("Contact form error:", error);

      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Failed to send message",
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function sendContactEmail(data: {
  name: string;
  email: string;
  message: string;
}) {
  try {
    // Create transporter using environment variables or Gmail defaults
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user:
          process.env.EMAIL_USER ||
          process.env.GMAIL_USER ||
          "your.email@gmail.com",
        pass:
          process.env.EMAIL_PASS ||
          process.env.GMAIL_PASS ||
          "your-app-password",
      },
    });

    // Email to Archit
    const mailOptions = {
      from:
        process.env.EMAIL_USER ||
        process.env.GMAIL_USER ||
        "your.email@gmail.com",
      to: "architawasthims7@gmail.com",
      subject: `Portfolio Contact from ${data.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message.replace(/\n/g, "<br>")}</p>
        <hr>
        <p>Sent from your portfolio website</p>
      `,
      replyTo: data.email,
    };

    await transporter.sendMail(mailOptions);
    console.log("Contact email sent successfully");
  } catch (error) {
    console.error("Failed to send contact email:", error);
    // Don't throw error to avoid breaking the API response
  }
}
