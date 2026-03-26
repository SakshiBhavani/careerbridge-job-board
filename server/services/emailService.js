import nodemailer from "nodemailer";

const createTransport = () => {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  return nodemailer.createTransport({
    jsonTransport: true
  });
};

const transporter = createTransport();
const from = process.env.MAIL_FROM || "no-reply@careerbridge.demo";

const sendMail = async ({ to, subject, html }) => {
  const info = await transporter.sendMail({
    from,
    to,
    subject,
    html
  });

  if (transporter.options.jsonTransport) {
    console.log("Email notification payload:", info.message.toString());
  }
};

export const sendApplicationSubmittedEmail = async ({
  candidateEmail,
  candidateName,
  employerEmail,
  companyName,
  jobTitle
}) => {
  await Promise.allSettled([
    sendMail({
      to: candidateEmail,
      subject: `Application received for ${jobTitle}`,
      html: `<p>Hi ${candidateName},</p><p>Your application for <strong>${jobTitle}</strong> at ${companyName} has been received.</p>`
    }),
    sendMail({
      to: employerEmail,
      subject: `New application for ${jobTitle}`,
      html: `<p>A new candidate has applied to <strong>${jobTitle}</strong>.</p>`
    })
  ]);
};

export const sendApplicationStatusEmail = async ({ candidateEmail, candidateName, jobTitle, status }) => {
  await sendMail({
    to: candidateEmail,
    subject: `Application update for ${jobTitle}`,
    html: `<p>Hi ${candidateName},</p><p>Your application for <strong>${jobTitle}</strong> is now marked as <strong>${status}</strong>.</p>`
  });
};
