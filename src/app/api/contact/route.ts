import { NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email';

const validReasons = new Set([
  'I have a project in mind',
  "I'd like to work together",
  'I just wanted to say hi',
  'Something else',
]);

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

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) {
    return NextResponse.json({ error: 'The contact form is temporarily unavailable. Please use the email link instead.' }, { status: 503 });
  }

  try {
    await sendContactEmail({
      name: name.trim(),
      email: email.trim(),
      reason,
      message: message.trim(),
      additionalMessage: additionalMessage?.trim(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: 'Your message could not be sent. Please try again or use the email link instead.' },
      { status: 502 },
    );
  }
}
