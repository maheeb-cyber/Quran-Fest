import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import nodemailer from "nodemailer";

async function sendEmailNotification(submission: any) {
  try {
    let transporter;
    
    // We try to send using environment variables if set, otherwise we use Ethereal Mail for testing.
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      console.log("Sending email via ethereal test account...");
    }

    // Parse audio data for attachment
    let attachments = [];
    if (submission.audioData) {
      const matches = submission.audioData.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        const buffer = Buffer.from(matches[2], 'base64');
        attachments.push({
          filename: `recitation_${submission.name.replace(/\\s+/g, '_')}.webm`,
          content: buffer
        });
      }
    }

    const info = await transporter.sendMail({
      from: '"Ramadan Fest" <noreply@ramadanfest.com>',
      to: "maheebhossain009@gmail.com",
      subject: `New Quran Recitation Submission from ${submission.name}`,
      text: `
Name: ${submission.name}
Class: ${submission.studentClass}
Section: ${submission.section}
Roll: ${submission.roll}
Email: ${submission.email}

Description:
${submission.description}
      `,
      attachments
    });

    console.log("Email sent: %s", info.messageId);
    if (!process.env.SMTP_HOST) {
      console.log("Email preview URL: %s", nodemailer.getTestMessageUrl(info));
    }
  } catch (error) {
    console.error("Failed to send email notification:", error);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.submissions.create.path, async (req, res) => {
    try {
      const input = api.submissions.create.input.parse(req.body);
      const submission = await storage.createSubmission(input);
      
      // Send email asynchronously so it doesn't block the response
      sendEmailNotification(submission).catch(console.error);

      res.status(201).json(submission);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
