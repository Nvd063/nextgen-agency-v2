import "server-only";
import nodemailer from "nodemailer";

type EmailType = "contact" | "inquiry" | "careers";

type Acknowledgment = {
  name: string;
  email: string;
  type: EmailType;
  topic: string;
};

function createTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error("Email configuration missing.");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function sendAcknowledgment(
  data: Acknowledgment
) {
  const transporter = createTransporter();

  const templates = {
    contact: {
      subject: "Thank you for contacting DevCore System",
      heading: "We've received your message.",
      message:
        "Thank you for reaching out to DevCore System. Our team will review your inquiry and aims to respond within 1–2 business days.",
      label: "Inquiry subject",
    },

    inquiry: {
      subject: "Your project inquiry has been received",
      heading: "Let's build something great.",
      message:
        "Thank you for considering DevCore System for your project. Our team will review your requirements and aims to contact you within 1–2 business days to discuss the next steps.",
      label: "Requested service",
    },

    careers: {
      subject: "Application received | DevCore System",
      heading: "Thank you for your application.",
      message:
        "Our recruitment team has received your application and will review your qualifications. Shortlisted candidates will be contacted directly regarding the next steps.",
      label: "Applied position",
    },
  };

  const template = templates[data.type];

  const name = escapeHtml(data.name);
  const topic = escapeHtml(data.topic);

  const html = `
    <!DOCTYPE html>
    <html lang="en">
      <body style="
        margin:0;
        padding:20px 10px;
        background:#eef2f6;
        font-family:Arial,sans-serif;
      ">
        <table role="presentation"
          width="100%"
          cellspacing="0"
          cellpadding="0"
          style="
            max-width:600px;
            margin:auto;
            background:#ffffff;
            border-radius:14px;
            overflow:hidden;
          "
        >
          <tr>
            <td style="
              background:#030d19;
              padding:28px;
              border-bottom:3px solid #00bfff;
            ">
              <h2 style="
                margin:0;
                color:#ffffff;
                letter-spacing:2px;
                font-size:23px;
              ">
                DEVCORE
                <span style="color:#00bfff;">SYSTEM</span>
              </h2>

              <p style="
                color:#94a3b8;
                font-size:11px;
                margin:8px 0 0;
                letter-spacing:2px;
              ">
                ENGINEERING THE FUTURE
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:28px;">

              <h1 style="
                color:#071827;
                font-size:24px;
                line-height:1.4;
                margin:0 0 22px;
              ">
                ${template.heading}
              </h1>

              <p style="color:#334155;font-size:15px;">
                Dear ${name},
              </p>

              <p style="
                color:#475569;
                font-size:14px;
                line-height:1.8;
              ">
                ${template.message}
              </p>

              <div style="
                background:#f1f7fb;
                border-left:3px solid #00bfff;
                padding:16px;
                margin:24px 0;
              ">
                <p style="
                  margin:0 0 7px;
                  color:#64748b;
                  font-size:12px;
                ">
                  ${template.label}
                </p>

                <strong style="color:#071827;">
                  ${topic}
                </strong>
              </div>

              <p style="
                color:#475569;
                font-size:14px;
                line-height:1.8;
              ">
                If you have additional information,
                feel free to reply to this email.
              </p>

              <p style="
                color:#071827;
                font-size:14px;
                line-height:1.7;
              ">
                Best regards,<br/>
                <strong>DevCore System Team</strong>
              </p>

              <a href="https://devcoresystem.tech"
                style="
                  display:inline-block;
                  background:#0066ff;
                  color:#ffffff;
                  text-decoration:none;
                  padding:12px 22px;
                  border-radius:7px;
                  font-size:13px;
                  margin-top:12px;
                "
              >
                Visit Our Website
              </a>

            </td>
          </tr>

          <tr>
            <td style="
              background:#030d19;
              padding:24px;
              text-align:center;
              color:#94a3b8;
              font-size:11px;
              line-height:1.8;
            ">
              DevCore System<br/>
              Lahore, Pakistan · Serving Worldwide<br/>
              info.devcoresys@gmail.com<br/><br/>
              This is an automated acknowledgment
              of your submission.
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"DevCore System" <${process.env.GMAIL_USER}>`,
    to: data.email,
    replyTo: "info.devcoresys@gmail.com",
    subject: template.subject,
    html,
    text: `
Dear ${data.name},

${template.message}

${template.label}: ${data.topic}

If you have additional information,
feel free to reply to this email.

Best regards,
DevCore System Team
https://devcoresystem.tech
    `.trim(),
  });
}