import { NextResponse } from 'next/server';
import { checkRateLimit, redis } from '@/lib/redis';
import { escapeHtml } from '@/lib/sanitize';
import { AFFECTED_ASSETS, isKnownAsset } from '@/lib/security-assets';
import {
  DISCLOSURE_STATES,
  SECURITY_EMAIL,
  SEVERITIES,
  labelOf,
  makeReference,
  validateReport,
  type SecurityReport,
} from '@/lib/security-report';

const MAX_BODY_BYTES = 32 * 1024;

// When Redis isn't configured the shared limiter refuses everything, which
// would block every report. Fall back to a per-instance limit instead.
const localHits = new Map<string, { count: number; at: number }>();
function localLimit(ip: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  for (const [k, v] of localHits) if (now - v.at > windowMs) localHits.delete(k);
  const hit = localHits.get(ip);
  if (!hit) {
    localHits.set(ip, { count: 1, at: now });
    return true;
  }
  hit.count += 1;
  return hit.count <= limit;
}

function allowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    const { hostname } = new URL(origin);
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === 'wefik.world' || hostname.endsWith('.wefik.world');
  } catch {
    return false;
  }
}

async function sendEmail(key: string, payload: Record<string, unknown>): Promise<boolean> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  }).catch(() => null);
  return Boolean(res?.ok);
}

function teamHtml(r: SecurityReport, reference: string): string {
  const row = (k: string, v: string) =>
    `<p style="margin:0 0 6px 0;"><strong>${k}:</strong> ${escapeHtml(v)}</p>`;
  const block = (k: string, v: string) =>
    `<h4 style="margin:16px 0 6px 0;color:#5F6368;">${k}</h4><p style="margin:0;white-space:pre-wrap;line-height:1.6;">${escapeHtml(v)}</p>`;
  return `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:640px;margin:0 auto;padding:20px;color:#202124;">
    <h2 style="margin-bottom:16px;">Security report ${escapeHtml(reference)}</h2>
    <div style="background:#F8F9FA;padding:16px;border-radius:8px;">
      ${row('Title', r.title)}
      ${row('Affected', `${labelOf(AFFECTED_ASSETS, r.asset)} — ${r.assetUrl}`)}
      ${row('Type', r.vulnType)}
      ${row("Reporter's severity", labelOf(SEVERITIES, r.severity))}
      ${row('Disclosure', labelOf(DISCLOSURE_STATES, r.disclosure))}
      ${row('Reporter', `${r.name || '(no name)'} <${r.email}>`)}
      ${r.credit ? row('Credit as', r.credit) : ''}
      ${r.pocUrl ? row('Proof of concept', r.pocUrl) : ''}
    </div>
    ${block('Description', r.description)}
    ${block('Steps to reproduce', r.steps)}
    ${block('Impact', r.impact)}
    <p style="font-size:12px;color:#5F6368;margin-top:24px;">Sent from https://www.wefik.world/security</p>
  </div>`;
}

/** POST JSON from wefik.world/security. "company" is a spam trap. */
export async function POST(request: Request) {
  if (!allowedOrigin(request)) return NextResponse.json({ error: 'Invalid origin.' }, { status: 403 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const allowed = redis ? (await checkRateLimit(`security-report:${ip}`, 5, 60)).success : localLimit(ip);
  if (!allowed) {
    return NextResponse.json({ error: 'Too many reports at once. Please wait a minute.' }, { status: 429 });
  }

  const text = await request.text().catch(() => '');
  if (!text || text.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'The report is empty or too large.' }, { status: 400 });
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const reference = makeReference();
  if (typeof (body as Record<string, unknown>)?.company === 'string' && (body as Record<string, string>).company.trim()) {
    return NextResponse.json({ reference });
  }

  const check = validateReport(body);
  if (!check.ok) return NextResponse.json({ error: check.error }, { status: 400 });
  const r = check.report;
  if (!isKnownAsset(r.asset)) return NextResponse.json({ error: 'Please choose the affected product.' }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('[security-report] RESEND_API_KEY is not set; report not delivered', reference);
    return NextResponse.json(
      { error: `The form is paused for a moment. Please email your report to ${SECURITY_EMAIL}.` },
      { status: 503 }
    );
  }

  const severity = labelOf(SEVERITIES, r.severity).split(' — ')[0];
  const delivered = await sendEmail(key, {
    from: 'Wefik World Security <hello@wefik.world>',
    to: [SECURITY_EMAIL],
    reply_to: r.email,
    subject: `[Security ${severity}] ${reference}: ${r.title}`.slice(0, 200),
    html: teamHtml(r, reference),
  });
  if (!delivered) {
    return NextResponse.json(
      { error: `We couldn't deliver your report. Please email it to ${SECURITY_EMAIL}.` },
      { status: 502 }
    );
  }

  // Acknowledge the reporter. A failure here doesn't fail the report.
  await sendEmail(key, {
    from: 'Wefik World Security <hello@wefik.world>',
    to: [r.email],
    reply_to: SECURITY_EMAIL,
    subject: `We received your security report (${reference})`,
    text: [
      `Hi${r.name ? ` ${r.name.split(' ')[0]}` : ''},`,
      '',
      `Thank you for reporting "${r.title}" to Wefik World. Your reference is ${reference}.`,
      '',
      'We will confirm we have started looking within 3 business days, share our',
      'assessment within 10 business days, and keep you updated until it is fixed.',
      '',
      'Please keep the details private until we tell you the issue is fixed, and',
      'quote the reference above if you reply.',
      '',
      'Wefik World Security',
      'https://www.wefik.world/security',
    ].join('\n'),
  });

  return NextResponse.json({ reference });
}
