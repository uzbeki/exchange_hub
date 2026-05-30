import nodemailer from "nodemailer";
import { env, isSmtpConfigured } from "./env";

let cachedTransport: nodemailer.Transporter | null = null;

function getTransport(): nodemailer.Transporter | null {
  if (!isSmtpConfigured) return null;
  if (cachedTransport) return cachedTransport;
  cachedTransport = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure, // true for 465, false for 587/STARTTLS
    auth: { user: env.smtp.user, pass: env.smtp.pass },
  });
  return cachedTransport;
}

interface MailInput {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

/**
 * Send an email over the guide's own SMTP. When SMTP isn't configured (e.g. local dev),
 * it logs a preview to the console instead of failing, so forms work end-to-end offline.
 */
export async function sendMail(mail: MailInput): Promise<void> {
  const transport = getTransport();

  if (!transport) {
    console.info(
      `[mailer] SMTP not configured — preview only\n  to: ${mail.to}\n  subject: ${mail.subject}\n`,
    );
    return;
  }

  await transport.sendMail({
    from: env.smtp.from,
    to: mail.to,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    replyTo: mail.replyTo,
  });
}
