import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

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
        { message: "Request is too large." },
        { status: 413 }
      );
    }

    let body;

    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { message: "Invalid request." },
        { status: 400 }
      );
    }

    const result = schema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Please check your form details." },
        { status: 400 }
      );
    }

    const { name, email, service, budget, details, website } =
      result.data;

    // Basic bot protection
    if (website) {
      return NextResponse.json(
        { message: "Invalid submission." },
        { status: 400 }
      );
    }

    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const receiver = process.env.INQUIRY_RECEIVER_EMAIL;

    if (!user || !pass || !receiver) {
      return NextResponse.json(
        { message: "Email service is currently unavailable." },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user,
        pass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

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
      throw new Error("SMTP recipient not accepted");
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
    });
  } catch {
    console.error("Project inquiry submission failed.");

    return NextResponse.json(
      {
        success: false,
        message: "Unable to send inquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}