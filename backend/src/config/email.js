import nodemailer from 'nodemailer';

export function createTransport() {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Fallback: Log emails to console for dev
  return {
    sendMail: async (opts) => {
      console.log('DEV EMAIL SENT:', {
        to: opts.to,
        subject: opts.subject,
        text: opts.text,
        html: opts.html
      });
      return { messageId: 'dev-transport' };
    }
  };
}


