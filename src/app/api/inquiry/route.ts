import { NextResponse, after } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { sendAcknowledgment } from "@/lib/email";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),

  service: z.enum([
    "Web Development",
    "Mobile App",
    "AI & Automation",
    "E-commerce",
    "Custom Software",
    "Other",
  ]),

  budget: z.enum([
    "Not decided yet",
    "Under $500",
    "$500 - $1,500",
    "$1,500 - $5,000",
    "$5,000 - $10,000",
    "$10,000+",
  ]),

  details: z.string().trim().min(10).max(2000),
  website: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();

    if (raw.length > 12000) {
      return NextResponse.json(
        {
          success: false,
          message: "Request is too large.",
        },
        { status: 413 },
      );
    }

    let body;

    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request.",
        },
        { status: 400 },
      );
    }

    const result = schema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your form details.",
        },
        { status: 400 },
      );
    }

    const { name, email, service, budget, details, website } = result.data;

    // Basic bot protection

    if (website) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid submission.",
        },
        { status: 400 },
      );
    }

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;

    const receiver = process.env.INQUIRY_RECEIVER_EMAIL || user;

    if (!user || !pass || !receiver) {
      console.error("Inquiry email configuration missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is currently unavailable.",
        },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    // Send inquiry to company

    const info = await transporter.sendMail({
      from: `"DevCore System Website" <${user}>`,
      to: receiver,
      replyTo: email,

      subject: `New Project Inquiry - ${service}`,

      text: `
NEW PROJECT INQUIRY
DEVCORE SYSTEM

Client Name: ${name}
Email Address: ${email}
Required Service: ${service}
Estimated Budget: ${budget}

PROJECT DETAILS:

${details}

Submitted through DevCore System website.
      `.trim(),
    });

    if (!info.accepted.length) {
      throw new Error("SMTP recipient not accepted.");
    }

    // Automated reply in background

    after(async () => {
      try {
        await sendAcknowledgment({
          name,
          email,
          type: "inquiry",
          topic: service,
        });
      } catch (error) {
        console.error("Project acknowledgment failed:", error);
      }
    });

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Project inquiry submission failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to send inquiry. Please try again.",
      },
      { status: 500 },
    );
  }
}
