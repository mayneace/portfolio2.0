import { env } from "../config/keys.js";

interface BrevoEmail {
  to: string;
  subject: string;
  htmlContent: string;
  replyTo?: { email: string; name?: string };
}

const sendEmail = async ({
  to,
  subject,
  htmlContent,
  replyTo,
}: BrevoEmail): Promise<void> => {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": env.BREVO_API_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: { email: env.BREVO_SENDER_EMAIL, name: "Portfolio Contact Form" },
      to: [{ email: to }],
      ...(replyTo && { replyTo }),
      subject,
      htmlContent,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Brevo email request failed (${response.status}): ${details}`);
  }
};

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => ENTITIES[character] ?? character);

interface ContactEmailDetails {
  name: string;
  email: string;
  website?: string | undefined;
  message: string;
}

// Sends the visitor's message to YOU. "Reply" in your inbox answers the visitor.
export const sendContactEmail = async ({
  name,
  email,
  website,
  message,
}: ContactEmailDetails): Promise<void> => {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");

  await sendEmail({
    to: env.CONTACT_RECEIVER_EMAIL,
    // Strip line breaks from anything that goes into the subject
    subject: `New portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
    replyTo: { email, name: name.replace(/[\r\n]+/g, " ") },
    htmlContent: `
      <div style="font-family: Arial, sans-serif; color: #222; max-width: 600px;">
        <h2>New message from your portfolio</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        ${website ? `<p><strong>Website:</strong> ${escapeHtml(website)}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      </div>
    `,
  });
};