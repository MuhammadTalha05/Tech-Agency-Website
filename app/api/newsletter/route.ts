import { NextResponse } from "next/server";
import { Resend } from "resend";

type NewsletterPayload = {
  email?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidResendFrom(value: string) {
  return /^([^<>]+<)?[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>?$/.test(value.trim());
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as NewsletterPayload;
    const email = clean(body.email);

    if (!isEmail(email)) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const resendFromEmail = process.env.RESEND_FROM_EMAIL;
    const resendToEmail = process.env.RESEND_TO_EMAIL;

    if (!resendApiKey || !resendFromEmail || !resendToEmail) {
      return NextResponse.json(
        {
          message:
            "Newsletter email is not configured yet. Add RESEND_API_KEY, RESEND_FROM_EMAIL, and RESEND_TO_EMAIL.",
        },
        { status: 500 },
      );
    }

    if (!isValidResendFrom(resendFromEmail)) {
      return NextResponse.json(
        {
          message:
            "RESEND_FROM_EMAIL must include an email address, for example: TechHorizonSoft <onboarding@resend.dev>.",
        },
        { status: 500 },
      );
    }

    const safeEmail = escapeHtml(email);
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: resendFromEmail,
      to: [resendToEmail],
      replyTo: email,
      subject: "New newsletter subscriber",
      html: `
        <div style="margin:0;padding:32px;background:#021033;color:#F7FBFF;font-family:Arial,sans-serif;">
          <div style="max-width:620px;margin:0 auto;border:1px solid rgba(97,156,243,.3);border-radius:12px;background:#031A56;padding:28px;">
            <p style="margin:0 0 10px;color:#619CF3;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Newsletter Signup</p>
            <h1 style="margin:0 0 18px;font-size:28px;line-height:1.2;color:#ffffff;">New subscriber</h1>
            <p style="margin:0;line-height:1.7;color:#ffffff;">${safeEmail} subscribed from the website footer.</p>
          </div>
        </div>
      `,
      text: `New newsletter subscriber: ${email}`,
    });

    if (error) {
      return NextResponse.json(
        { message: error.message || "Unable to subscribe right now." },
        { status: 500 },
      );
    }

    return NextResponse.json({ message: "Thanks. You are subscribed." });
  } catch {
    return NextResponse.json({ message: "Unable to subscribe right now." }, { status: 500 });
  }
}
