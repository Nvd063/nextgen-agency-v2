import { NextResponse, after } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { jobs, isJobOpen } from "@/data/jobs";
import { sendAcknowledgment } from "@/lib/email";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  phone: z.string().trim().min(7).max(30),

  experience: z.enum([
    "Fresh Graduate",
    "Less than 1 year",
    "1–2 years",
    "3–5 years",
    "5+ years",
  ]),

  position: z.string().trim().min(2).max(150),
  portfolio: z.string().trim().max(500),
  message: z.string().trim().max(3000),
  consent: z.literal("yes"),
});

export async function POST(request: Request) {
  try {
    const form = await request.formData();

    const parsed = schema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      experience: form.get("experience"),
      position: form.get("position"),
      portfolio: form.get("portfolio") || "",
      message: form.get("message") || "",
      consent: form.get("consent"),
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check all required fields.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const cv = form.get("cv");

    const validPosition =
      data.position === "General Application" ||
      jobs.some(
        (job) =>
          job.title === data.position &&
          isJobOpen(job, Date.now())
      );

    if (!validPosition) {
      return NextResponse.json(
        {
          success: false,
          message: "This position is no longer available.",
        },
        { status: 400 }
      );
    }

    if (
      !(cv instanceof File) ||
      cv.size === 0 ||
      cv.size > 3 * 1024 * 1024 ||
      !/\.(pdf|docx)$/i.test(cv.name)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Upload a valid PDF or DOCX under 3 MB.",
        },
        { status: 400 }
      );
    }

    const attachment = Buffer.from(await cv.arrayBuffer());
    const isPdf = /\.pdf$/i.test(cv.name);

    const validSignature = isPdf
      ? attachment.subarray(0, 5).toString() === "%PDF-"
      : attachment
          .subarray(0, 4)
          .equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]));

    if (!validSignature) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid CV file format.",
        },
        { status: 400 }
      );
    }

    const user = process.env.GMAIL_USER;
    const password = process.env.GMAIL_APP_PASSWORD;
    const recipient = process.env.CAREERS_EMAIL || user;

    if (!user || !password || !recipient) {
      console.error("Career email configuration missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Application service is temporarily unavailable.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass: password,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });

    // Send application to company

    const info = await transporter.sendMail({
      from: `"DevCore Careers" <${user}>`,
      to: recipient,
      replyTo: data.email,

      subject: `New Career Application - ${data.position}`,

      text: `
NEW CAREER APPLICATION
DEVCORE SYSTEM

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Position: ${data.position}
Experience: ${data.experience}
Portfolio: ${data.portfolio || "Not provided"}

ABOUT THE APPLICANT

${data.message || "Not provided"}

The applicant's CV is attached.
      `.trim(),

      attachments: [
        {
          filename: `Applicant-CV.${isPdf ? "pdf" : "docx"}`,
          content: attachment,
          contentType: isPdf
            ? "application/pdf"
            : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        },
      ],
    });

    if (!info.accepted.length) {
      throw new Error("SMTP recipient not accepted.");
    }

    // Automated reply after successful application

    after(async () => {
      try {
        await sendAcknowledgment({
          name: data.name,
          email: data.email,
          type: "careers",
          topic: data.position,
        });
      } catch (error) {
        console.error("Career acknowledgment failed:", error);
      }
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully.",
    });

  } catch (error) {
    console.error("Career application failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit application. Please try again.",
      },
      { status: 500 }
    );
  }
}