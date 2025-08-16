import nodemailer from 'nodemailer';
import type { Consultation } from '@shared/schema';

interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

class EmailService {
  private transporter: nodemailer.Transporter;
  private isConfigured: boolean = false;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER || '',
        pass: process.env.EMAIL_PASS || '',
      },
    });
    
    this.isConfigured = !!(process.env.EMAIL_USER && process.env.EMAIL_PASS);
  }

  async sendConsultationNotification(consultation: Consultation): Promise<void> {
    if (!this.isConfigured) {
      console.warn('Email service not configured. Skipping email notification.');
      return;
    }

    const recipientEmail = 'moekarakra92@gmail.com';
    
    const emailContent = `
New Consultation Request Received

Client Details:
- Name: ${consultation.name}
- Phone: ${consultation.phone}
- Email: ${consultation.email}
${consultation.service ? `- Service: ${consultation.service}` : ''}

Project Description:
${consultation.projectDescription || 'No description provided'}

Request submitted on: ${consultation.createdAt ? new Date(consultation.createdAt).toLocaleString() : 'Unknown'}

Please follow up with the client within 24 hours.

Best regards,
MK Trio Website System
    `.trim();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: recipientEmail,
      subject: `New Consultation Request from ${consultation.name}`,
      text: emailContent,
      html: emailContent.replace(/\n/g, '<br>'),
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`Consultation notification sent for ${consultation.name}`);
    } catch (error) {
      console.error('Failed to send consultation notification:', error);
      throw error;
    }
  }

  async testConnection(): Promise<boolean> {
    if (!this.isConfigured) {
      return false;
    }

    try {
      await this.transporter.verify();
      return true;
    } catch (error) {
      console.error('Email service connection failed:', error);
      return false;
    }
  }
}

export const emailService = new EmailService();