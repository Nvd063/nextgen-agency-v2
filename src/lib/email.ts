import "server-only";
import nodemailer from "nodemailer";

type EmailType = "contact" | "inquiry" | "careers";

type Acknowledgment = {
  name: string;
  email: string;
  type: EmailType;
  topic: string;
};

const templates = {
  contact: {
    subject: "We have received your message",
    label: "Inquiry subject",
    message:
      "Thank you for contacting DevCore System. Our team has received your message and will aim to respond within 1–2 business days.",
  },

  inquiry: {
    subject: "Project inquiry received",
    label: "Requested service",
    message:
      "Thank you for sharing your project requirements with DevCore System. Our team will review your inquiry and aims to contact you within 1–2 business days to discuss the next steps.",
  },

  careers: {
    subject: "Your job application has been received",
    label: "Applied position",
    message:
      "Thank you for applying to DevCore System. Our recruitment team will review your application. Shortlisted candidates will be contacted regarding the next steps.",
  },
};

export async function sendAcknowledgment(
  data: Acknowledgment
) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error("Email configuration missing.");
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

  const template = templates[data.type];

  const message = `
Dear ${data.name},

${template.message}

${template.label}: ${data.topic}

If you would like to provide additional information, you may reply directly to this email.

Best regards,
DevCore System Team

Lahore, Pakistan
Email: ${user}

This is an automated acknowledgment of your submission.
  `.trim();

  const info = await transporter.sendMail({
    from: {
      name: "DevCore System",
      address: user,
    },

    to: data.email,
    replyTo: user,

    subject: template.subject,
    text: message,

    headers: {
      "Auto-Submitted": "auto-replied",
    },
  });

  if (!info.accepted.length) {
    throw new Error("Acknowledgment recipient not accepted.");
  }

  console.log("Acknowledgment accepted by SMTP:", info.messageId);
}