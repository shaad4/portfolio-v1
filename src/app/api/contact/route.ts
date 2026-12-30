import { NextResponse } from 'next/server';
import { sendContactEmail, type SendEmailPayload } from '@/lib/email';
import { reasons } from '@/data/contact';

const validReasons = new Set(reasons);
const liveContact = new URL('https://www.shaadn.in/api/contact');
const forwarded = 'X-Portfolio-Forwarded';

// A preview can use the portfolio's existing delivery service without copying
// production secrets. Never forward a forwarded request or retry a Resend call.
function canForward(request: Request) {
  const { hostname } = new URL(request.url);
  if (request.headers.has(forwarded) || hostname === liveContact.hostname || process.env.VERCEL_ENV === 'production') {
    return false;
  }
  return process.env.VERCEL_ENV === 'preview' || hostname.endsWith('--preview.chatgpt.site') ||
    ['localhost', '127.0.0.1', '[::1]', '0.0.0.0'].includes(hostname);
}

async function sendViaPortfolio(payload: SendEmailPayload) {
  const result = await fetch(liveContact, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', [forwarded]: '1' },
    body: JSON.stringify(payload),
    redirect: 'error',
    signal: AbortSignal.timeout(18_000),
  });
  if (!result.ok || (await result.json())?.success !== true) {
    throw new Error('The portfolio did not confirm delivery.');
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please provide a valid contact form.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Please provide a valid contact form.' }, { status: 400 });
  }

  const { name, email, reason, message, additionalMessage } = body as Record<string, unknown>;

  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100 || /[\r\n]/.test(name)) {
    return NextResponse.json({ error: 'Name must be between 2 and 100 characters.' }, { status: 400 });
  }

  if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  if (typeof reason !== 'string' || !validReasons.has(reason)) {
    return NextResponse.json({ error: 'Please select a reason for getting in touch.' }, { status: 400 });
  }

  if (typeof message !== 'string' || message.trim().length < 5 || message.length > 2000) {
    return NextResponse.json({ error: 'Message must be between 5 and 2000 characters.' }, { status: 400 });
  }

  if (additionalMessage !== undefined && (typeof additionalMessage !== 'string' || additionalMessage.length > 2000)) {
    return NextResponse.json({ error: 'Additional message must be no longer than 2000 characters.' }, { status: 400 });
  }

  const payload = {
    name: name.trim(),
    email: email.trim(),
    reason,
    message: message.trim(),
    additionalMessage: additionalMessage?.trim(),
  };
  try {
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      await sendContactEmail(payload);
    } else if (canForward(request)) {
      await sendViaPortfolio(payload);
    } else {
      return NextResponse.json({ error: 'Sending is temporarily unavailable. Please try again later.' }, { status: 503 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: 'Delivery could not be confirmed. Your draft is still here.' },
      { status: 502 },
    );
  }
}
