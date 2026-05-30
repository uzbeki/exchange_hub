import { site } from "@/content/site";
import type { InquiryInput } from "@/lib/validation";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

const BRAND = "#0d9488"; // teal accent matching the site

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shell(title: string, bodyHtml: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f6f5f1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1c1917;">
  <div style="max-width:560px;margin:0 auto;padding:24px;">
    <div style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e7e5e4;">
      <div style="background:${BRAND};padding:20px 28px;color:#ffffff;font-size:18px;font-weight:700;">${escapeHtml(site.brandName)}</div>
      <div style="padding:28px;line-height:1.6;font-size:15px;">
        <h1 style="margin:0 0 16px;font-size:20px;">${escapeHtml(title)}</h1>
        ${bodyHtml}
      </div>
      <div style="padding:18px 28px;border-top:1px solid #f0efec;color:#78716c;font-size:12px;">
        ${escapeHtml(site.brandName)} · ${escapeHtml(site.city)}, Uzbekistan
      </div>
    </div>
  </div></body></html>`;
}

/** Confirmation sent to the traveller who submitted the form (localized). */
export function confirmationEmail(input: InquiryInput): RenderedEmail {
  const ja = input.locale === "ja";
  const subject = ja
    ? `${site.brandName} — お問い合わせを受け付けました`
    : `${site.brandName} — I've received your message`;

  const greeting = ja ? `${input.name} 様` : `Hi ${input.name},`;
  const lead = ja
    ? "メッセージをありがとうございます。確かに受け取りました。通常1日以内に、私から直接お返事します。"
    : "Thank you for your message — I've received it. I'll reply to you personally, usually within a day.";
  const yourMessage = ja ? "いただいたメッセージ" : "Your message";
  const signoff = ja ? "それでは、近いうちに。" : "Talk soon,";

  const body = `
    <p style="margin:0 0 14px;">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 14px;">${escapeHtml(lead)}</p>
    <div style="margin:18px 0;padding:14px 16px;background:#f6f5f1;border-radius:10px;">
      <div style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#78716c;margin-bottom:6px;">${escapeHtml(yourMessage)}</div>
      <div>${escapeHtml(input.message).replace(/\n/g, "<br>")}</div>
    </div>
    <p style="margin:14px 0 4px;">${escapeHtml(signoff)}</p>
    <p style="margin:0;font-weight:600;">${escapeHtml(site.guideName)}</p>`;

  const text = `${greeting}\n\n${lead}\n\n${yourMessage}:\n${input.message}\n\n${signoff}\n${site.guideName}`;
  return { subject, html: shell(ja ? "ありがとうございます" : "Thank you!", body), text };
}

/** Internal notification sent to the guide when a new inquiry arrives. */
export function guideNotificationEmail(input: InquiryInput): RenderedEmail {
  const isBooking = input.type === "BOOKING";
  const subject = `${isBooking ? "🧭 Booking request" : "✉️ New message"} — ${input.name}`;

  const rows: Array<[string, string | undefined]> = [
    ["Type", isBooking ? "Booking request" : "Contact message"],
    ["Name", input.name],
    ["Email", input.email],
    ["Phone", input.phone || undefined],
    ["Tour", input.tourSlug || undefined],
    ["Start date", input.startDate || undefined],
    ["Group size", input.groupSize ? String(input.groupSize) : undefined],
    ["Preferred language", input.language],
    ["Site language", input.locale],
    ["Source", input.source || undefined],
  ];

  const rowsHtml = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#78716c;white-space:nowrap;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:6px 0;">${escapeHtml(v!)}</td></tr>`,
    )
    .join("");

  const body = `
    <table style="border-collapse:collapse;font-size:14px;margin-bottom:18px;">${rowsHtml}</table>
    <div style="padding:14px 16px;background:#f6f5f1;border-radius:10px;">
      <div style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#78716c;margin-bottom:6px;">Message</div>
      <div>${escapeHtml(input.message).replace(/\n/g, "<br>")}</div>
    </div>
    <p style="margin:16px 0 0;"><a href="mailto:${escapeHtml(input.email)}" style="color:${BRAND};font-weight:600;">Reply to ${escapeHtml(input.name)} →</a></p>`;

  const text =
    rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nMessage:\n${input.message}`;
  return { subject, html: shell("New inquiry", body), text };
}

/** Plain-text Telegram notification for the guide. */
export function telegramMessage(input: InquiryInput): string {
  const head = input.type === "BOOKING" ? "🧭 <b>New booking request</b>" : "✉️ <b>New message</b>";
  const lines = [
    head,
    `<b>Name:</b> ${escapeHtml(input.name)}`,
    `<b>Email:</b> ${escapeHtml(input.email)}`,
    input.phone ? `<b>Phone:</b> ${escapeHtml(input.phone)}` : "",
    input.tourSlug ? `<b>Tour:</b> ${escapeHtml(input.tourSlug)}` : "",
    input.startDate ? `<b>Dates:</b> ${escapeHtml(input.startDate)}` : "",
    input.groupSize ? `<b>Group:</b> ${input.groupSize}` : "",
    input.language ? `<b>Language:</b> ${escapeHtml(input.language)}` : "",
    "",
    escapeHtml(input.message),
  ];
  return lines.filter(Boolean).join("\n");
}
