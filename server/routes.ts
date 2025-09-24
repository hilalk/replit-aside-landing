import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import nodemailer from "nodemailer";
import { z } from "zod";
import rateLimit from "express-rate-limit";
import { randomUUID } from "crypto";
// Helper function for HTML escaping
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

// Schema for beta signup with proper validation
const BetaSignupSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Valid email is required").max(255, "Email too long"),
  agreeToTerms: z.boolean().refine(val => val === true, "Terms agreement is required"),
  termsAgreedAt: z.string().datetime("Invalid datetime format")
});

// Rate limiting for beta signup
const signupRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: 'Too many signup attempts, please try again later.',
  standardHeaders: true,
  legacyHeaders: false
});

// Helper function to get terms version (date-based)
function getTermsVersion(): string {
  // Use current date as terms version - in production, use actual terms version
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
}

// Helper function to parse IP address safely
function getClientIP(req: any): string {
  // Use socket address when not behind trusted proxy for security
  return req.ip || req.socket?.remoteAddress || req.connection?.remoteAddress || 'unknown';
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Configure trust proxy more securely - only trust first proxy
  app.set('trust proxy', 1);
  
  // Beta signup endpoint with rate limiting
  app.post("/api/beta-signup", signupRateLimit, async (req, res) => {
    try {
      const { name, email, agreeToTerms, termsAgreedAt } = BetaSignupSchema.parse(req.body);
      
      // Generate unique request ID for tracking
      const requestId = randomUUID();
      
      // Get user's IP address and user agent for paper trail (safely)
      const userIP = getClientIP(req);
      const userAgent = req.headers['user-agent'] || 'unknown';
      const referrer = req.headers.referer || null;
      const signupTimestamp = new Date().toISOString();
      const termsUrl = `${req.protocol}://${req.get('host')}/terms`;
      const termsVersion = getTermsVersion();
      
      // Escape ALL user-controlled inputs for security (defense in depth)
      const escapedName = escapeHtml(name);
      const escapedEmail = escapeHtml(email);
      const escapedUserAgent = escapeHtml(userAgent);
      const escapedReferrer = referrer ? escapeHtml(referrer) : 'Direct';
      const escapedUserIP = escapeHtml(userIP);
      const escapedTermsUrl = escapeHtml(termsUrl);

      // Create Gmail SMTP transporter
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD
        }
      });

      // Create consent record in storage for audit trail
      const consentRecord = await storage.createConsentRecord({
        requestId,
        name,
        email,
        agreeToTerms,
        clientConsentAt: termsAgreedAt,
        termsUrl,
        termsVersion,
        userIp: userIP,
        userAgent,
        referrer
      });
      
      // Email to info@aside.actor with complete paper trail (using escaped content)
      const mailOptions = {
        from: process.env.GMAIL_USER,
        to: 'info@aside.actor',
        subject: 'New Beta Signup - Aside App (Terms Agreed)',
        html: `
          <h2>🎉 New Beta Signup</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 10px 0;">
            <h3 style="color: #1A2071; margin-top: 0;">User Information</h3>
            <p><strong>Request ID:</strong> ${requestId}</p>
            <p><strong>Name:</strong> ${escapedName}</p>
            <p><strong>Email:</strong> ${escapedEmail}</p>
          </div>
          
          <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #28a745;">
            <h3 style="color: #28a745; margin-top: 0;">✅ Terms & Conditions Agreement</h3>
            <p><strong>Agreed to Terms:</strong> ${agreeToTerms ? 'YES' : 'NO'}</p>
            <p><strong>Client Agreed At:</strong> ${termsAgreedAt}</p>
            <p><strong>Server Processed At:</strong> ${signupTimestamp}</p>
            <p><strong>Terms URL:</strong> <a href="${escapedTermsUrl}">${escapedTermsUrl}</a></p>
            <p><strong>Terms Version:</strong> ${termsVersion}</p>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 10px 0;">
            <h3 style="color: #6c757d; margin-top: 0;">Technical Details (Paper Trail)</h3>
            <p><strong>User IP Address:</strong> ${escapedUserIP}</p>
            <p><strong>User Agent:</strong> ${escapedUserAgent}</p>
            <p><strong>Referrer:</strong> ${escapedReferrer}</p>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #fff3cd; border: 1px solid #ffeaa7; border-radius: 4px;">
            <p style="margin: 0; color: #856404;"><strong>Legal Notice:</strong> This email serves as proof that the user explicitly agreed to Terms v${termsVersion} at the recorded timestamps. Consent record ${requestId} has been persisted for audit purposes.</p>
          </div>
        `
      };

      // Send email
      await transporter.sendMail(mailOptions);

      res.json({ 
        success: true, 
        message: 'Beta signup submitted successfully!',
        requestId 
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
