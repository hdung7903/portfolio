import { NextResponse } from 'next/server';
import { clientIp, rateLimit } from '../../lib/rate-limit';

export const dynamic = 'force-dynamic';

// Telegram rejects messages over 4096 characters, so the total stays under it.
const MAX = { name: 100, email: 200, projectType: 60, budget: 80, message: 3500 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!rateLimit(`contact:${clientIp(request)}`, 5, 10 * 60_000)) {
    return fail('Too many requests', 429);
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== 'object') return fail('Invalid request', 400);

  // Honeypot: people never see this field. Answer "ok" so bots don't adapt.
  if (body.website) return NextResponse.json({ ok: true });

  const field = (key: keyof typeof MAX) => {
    const value = body[key];
    return typeof value === 'string' ? value.trim() : '';
  };
  const lead = {
    name: field('name'),
    email: field('email'),
    projectType: field('projectType'),
    budget: field('budget'),
    message: field('message'),
  };

  if (!lead.name || !lead.message || !EMAIL.test(lead.email)) {
    return fail('Missing or invalid fields', 400);
  }
  if ((Object.keys(MAX) as (keyof typeof MAX)[]).some((k) => lead[k].length > MAX[k])) {
    return fail('A field is too long', 400);
  }

  // Never report success for a lead that went nowhere.
  const webhook = process.env.TELEGRAM_WEBHOOK_URL;
  if (!webhook) {
    console.error('[contact] TELEGRAM_WEBHOOK_URL is not set; lead was not delivered');
    return fail('Delivery is not configured', 503);
  }

  const text = [
    'New portfolio lead',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Project: ${lead.projectType || '—'}`,
    `Budget: ${lead.budget || '—'}`,
    `Message: ${lead.message}`,
  ].join('\n');

  try {
    const result = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) {
      console.error(`[contact] webhook responded ${result.status}`);
      return fail('Notification failed', 502);
    }
  } catch (error) {
    // The webhook URL holds a bot token, so log only the error name.
    console.error('[contact] webhook unreachable:', (error as Error).name);
    return fail('Notification failed', 502);
  }

  return NextResponse.json({ ok: true });
}
