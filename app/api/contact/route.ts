import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  serviceType?: string;
  budget?: string;
  notes?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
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
    const body = (await request.json()) as ContactPayload;
    const firstName = clean(body.firstName);
    const lastName = clean(body.lastName);
    const email = clean(body.email);
    const serviceType = clean(body.serviceType);
    const budget = clean(body.budget);
    const notes = clean(body.notes);

    if (!firstName || !lastName || !email || !serviceType || !budget || !notes) {
      return NextResponse.json({ message: "Please complete all required fields." }, { status: 400 });
    }

    if (firstName.length < 2 || lastName.length < 2) {
      return NextResponse.json(
        { message: "First name and last name must be at least 2 characters." },
        { status: 400 },
      );
    }

    if (!isEmail(email)) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    const numericBudget = Number(budget);
    if (Number.isNaN(numericBudget) || numericBudget <= 0) {
      return NextResponse.json({ message: "Please enter a valid budget greater than 0." }, { status: 400 });
    }

    if (notes.length < 20) {
      return NextResponse.json(
        { message: "Please add at least 20 characters about your project." },
        { status: 400 },
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const resendFromEmail = process.env.RESEND_FROM_EMAIL;
    const resendToEmail = process.env.RESEND_TO_EMAIL;

    if (!resendApiKey || !resendFromEmail || !resendToEmail) {
      return NextResponse.json(
        {
          message:
            "Email is not configured yet. Add RESEND_API_KEY, RESEND_FROM_EMAIL, and RESEND_TO_EMAIL to your environment.",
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

    const resend = new Resend(resendApiKey);

    const fullName = `${firstName} ${lastName}`;
    const safe = {
      fullName: escapeHtml(fullName),
      email: escapeHtml(email),
      serviceType: escapeHtml(serviceType),
      budget: escapeHtml(numericBudget.toLocaleString("en-US")),
      notes: escapeHtml(notes).replace(/\n/g, "<br />"),
    };
    const html = `
      <div style="margin:0;padding:32px;background:#021033;color:#F7FBFF;font-family:Arial,sans-serif;">
        <div style="max-width:680px;margin:0 auto;border:1px solid rgba(97,156,243,.3);border-radius:12px;background:#031A56;padding:28px;">
          <p style="margin:0 0 10px;color:#619CF3;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">New Project Request</p>
          <h1 style="margin:0 0 18px;font-size:28px;line-height:1.2;color:#ffffff;">${safe.fullName} wants to discuss a project</h1>
          <table style="width:100%;border-collapse:collapse;margin-top:20px;">
            <tr><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);color:#619CF3;font-weight:700;">Name</td><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);">${safe.fullName}</td></tr>
            <tr><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);color:#619CF3;font-weight:700;">Email</td><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);">${safe.email}</td></tr>
            <tr><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);color:#619CF3;font-weight:700;">Service</td><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);">${safe.serviceType}</td></tr>
            <tr><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);color:#619CF3;font-weight:700;">Budget</td><td style="padding:12px;border-top:1px solid rgba(97,156,243,.22);">$${safe.budget}</td></tr>
          </table>
          <div style="margin-top:22px;padding:18px;border-radius:10px;background:#021033;border:1px solid rgba(97,156,243,.22);">
            <p style="margin:0 0 8px;color:#619CF3;font-weight:700;">Additional Notes</p>
            <p style="margin:0;line-height:1.7;color:#ffffff;">${safe.notes}</p>
          </div>
        </div>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: resendFromEmail,
      to: [resendToEmail],
      replyTo: email,
      subject: `New project request from ${fullName}`,
      html,
      text: `New project request
Name: ${fullName}
Email: ${email}
Service: ${serviceType}
Budget: $${numericBudget.toLocaleString("en-US")}
Notes: ${notes}`,
    });

    if (error) {
      return NextResponse.json(
        { message: error.message || "Resend could not send the email right now." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      message: "Thank you. Your request was sent successfully and we will respond soon.",
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to send your request right now. Please try again later." },
      { status: 500 },
    );
  }
}
