/**
 * Centralised, forgiving access to environment config. Nothing here throws at import
 * time — missing values just disable the matching feature (email/Telegram become no-ops)
 * so local development works with zero setup.
 */

export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
  },
  guideNotifyEmail: process.env.GUIDE_NOTIFY_EMAIL ?? process.env.SMTP_USER,

  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID,
  },

  adminPassword: process.env.ADMIN_PASSWORD,
  sessionSecret:
    process.env.SESSION_SECRET ??
    "dev-only-insecure-session-secret-change-me-please-32+chars",
};

export const isSmtpConfigured = Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);
export const isTelegramConfigured = Boolean(env.telegram.botToken && env.telegram.chatId);
