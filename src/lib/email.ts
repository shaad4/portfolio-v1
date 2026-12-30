export type SendEmailPayload = {
  name: string;
  email: string;
  reason: string;
  message: string;
  additionalMessage?: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]!);
}

export async function sendContactEmail(payload: SendEmailPayload) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const CONTACT_EMAIL = process.env.CONTACT_EMAIL;
  const FROM_EMAIL = process.env.FROM_EMAIL || 'onboarding@resend.dev'; // Resend's default allowed sender if unverified

  if (!RESEND_API_KEY || !CONTACT_EMAIL) {
    throw new Error('Contact email is not configured.');
  }

  const safe = {
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    reason: escapeHtml(payload.reason),
    message: escapeHtml(payload.message),
    additionalMessage: payload.additionalMessage ? escapeHtml(payload.additionalMessage) : '',
  };

  const html = `
    <h2>New portfolio message from ${safe.name}</h2>
    <p><strong>Name:</strong> ${safe.name}</p>
    <p><strong>Email:</strong> ${safe.email}</p>
    <p><strong>Reason:</strong> ${safe.reason}</p>
    <p><strong>Message:</strong></p>
    <p style="white-space: pre-wrap;">${safe.message}</p>
    ${
      safe.additionalMessage
        ? `<p><strong>Additional Message:</strong></p><p style="white-space: pre-wrap;">${safe.additionalMessage}</p>`
        : ''
    }
    <p><small>Submitted at: ${new Date().toISOString()}</small></p>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: `Portfolio Contact <${FROM_EMAIL}>`,
      to: [CONTACT_EMAIL],
      subject: `New portfolio message from ${payload.name}`,
      reply_to: payload.email,
      html: html,
    }),
    redirect: 'error',
    signal: AbortSignal.timeout(15_000),
  });

  if (!res.ok) {
    throw new Error('Email provider could not accept the message.');
  }

  return true;
}
