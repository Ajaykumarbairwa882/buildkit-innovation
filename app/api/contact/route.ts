import nodemailer from "nodemailer";
import { createQuoteRequestEmail } from "@/lib/email/quote-request-template";

type ContactPayload = { name?: unknown; email?: unknown; company?: unknown; phone?: unknown; service?: unknown; budget?: unknown; message?: unknown };
const recipient = "buildkit.innovation@gmail.com";

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") return Response.json({ error: "Please check your details and try again." }, { status: 400 });

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const company = typeof payload.company === "string" ? payload.company.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const service = typeof payload.service === "string" ? payload.service.trim() : "";
  const budget = typeof payload.budget === "string" ? payload.budget.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || company.length > 120 || phone.length > 40 || service.length > 100 || budget.length > 100 || message.length < 10 || message.length > 4000) {
    return Response.json({ error: "Please check your details and try again." }, { status: 400 });
  }

  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!appPassword) return Response.json({ error: "The quote form is not configured yet. Please email buildkit.innovation@gmail.com." }, { status: 503 });
  try {
    const emailTemplate = createQuoteRequestEmail({ name, email, company, phone, service, budget, message });
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: recipient, pass: appPassword },
    });
    await transporter.sendMail({
      from: `BuildKit Innovation website <${recipient}>`,
      to: recipient,
      replyTo: email,
      subject: emailTemplate.subject,
      text: emailTemplate.text,
      html: emailTemplate.html,
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn’t send your request just now. Please try again or email buildkit.innovation@gmail.com." }, { status: 502 });
  }
}
