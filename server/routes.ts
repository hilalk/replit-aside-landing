import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import nodemailer from "nodemailer";
import { z } from "zod";

// Schema for beta signup
const BetaSignupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required")
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Beta signup endpoint
  app.post("/api/beta-signup", async (req, res) => {
    try {
      const { name, email } = BetaSignupSchema.parse(req.body);

      // Create Gmail SMTP transporter
      const transporter = nodemailer.createTransporter({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD
        }
      });

      // Email to info@aside.actor
      const mailOptions = {
        from: process.env.GMAIL_USER,
        to: 'info@aside.actor',
        subject: 'New Beta Signup - Aside App',
        html: `
          <h2>New Beta Signup</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Signup Time:</strong> ${new Date().toISOString()}</p>
        `
      };

      // Send email
      await transporter.sendMail(mailOptions);

      res.json({ 
        success: true, 
        message: 'Beta signup submitted successfully!' 
      });

    } catch (error) {
      console.error('Beta signup error:', error);
      res.status(400).json({ 
        success: false, 
        message: error instanceof Error ? error.message : 'Failed to submit beta signup' 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
