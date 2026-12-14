import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { after } from "next/server";
import { sendAcknowledgment } from "@/lib/email";
const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(30).optional(),

  subject: z.enum([
    "General Inquiry",
    "Web Development",
    "Mobile App Development",
    "AI & Automation",
    "E-commerce Solutions",
    "Custom Software",
    "Cloud & DevOps",
    "Business Partnership",
    "Other",
  ]),

  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Please provide valid contact information.",
        },
        { status: 400 },
      );
    }

    const data = parsed.data;

    if (data.website) {
      return NextResponse.json(
        { message: "Invalid submission." },
        { status: 400 },
      );
    }

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    const recipient = process.env.CONTACT_RECEIVER || user;

    if (!user || !pass || !recipient) {
      console.error("Contact email configuration missing.");

      return NextResponse.json(
        { message: "Contact service is temporarily unavailable." },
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

    await transporter.sendMail({
      from: `"DevCore System Website" <${user}>`,
      to: recipient,
      replyTo: data.email,

      subject: `DevCore Contact — ${data.subject}`,

      text: `
NEW WEBSITE CONTACT INQUIRY

Name: ${data.name}
Email: ${data.email}
Company: ${data.company || "Not provided"}
Phone: ${data.phone || "Not provided"}
Subject: ${data.subject}

Message:
${data.message}

--------------------------------
DevCore System Website
      `.trim(),
    });

    after(async () => {
      try {
        await sendAcknowledgment({
          name: data.name,
          email: data.email,
          type: "contact",
          topic: data.subject,
        });
      } catch (error) {
        console.error("Contact acknowledgment failed:", error);
      }
    });

    return NextResponse.json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("Contact submission failed:", error);

    return NextResponse.json(
      {
        message: "Unable to send your message. Please try again.",
      },
      { status: 500 },
    );
  }
}
