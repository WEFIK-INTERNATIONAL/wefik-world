/**
 * Shared rules for wefik.world/security: what a report can be about, how it
 * is checked, and the reference a reporter gets back. Used by the form and
 * by /api/security-report so both agree.
 */

export const SECURITY_EMAIL = 'hello@wefik.world';

export const VULN_TYPES = [
  'Cross-site scripting (XSS)',
  'SQL / NoSQL / command injection',
  'Authentication or session flaw',
  'Broken access control / IDOR',
  'Payment or licence bypass',
  'Cross-site request forgery (CSRF)',
  'Server-side request forgery (SSRF)',
  'Remote code execution',
  'Sensitive data exposure',
  'Vulnerability in a downloadable product',
  'Security misconfiguration',
  'Other',
] as const;

export const SEVERITIES = [
  { value: 'critical', label: 'Critical — full takeover or mass data exposure' },
  { value: 'high', label: "High — access to other users' data or accounts" },
  { value: 'medium', label: 'Medium — limited impact, needs user interaction' },
  { value: 'low', label: 'Low — minor impact, hard to exploit' },
  { value: 'info', label: 'Informational — best-practice gap' },
] as const;

export const DISCLOSURE_STATES = [
  { value: 'private', label: 'No, only I know about it' },
  { value: 'shared', label: "I've told someone else (e.g. a vendor)" },
  { value: 'public', label: "It's already public" },
  { value: 'exploited', label: "I believe it's being exploited now" },
] as const;

export const RESPONSE_TARGETS: [string, string][] = [
  ['Acknowledge your report', '3 business days'],
  ['First assessment and severity', '10 business days'],
  ['Progress updates', 'At least every 14 days'],
  ['Fix a critical issue', '7 days'],
  ['Fix a high issue', '30 days'],
  ['Fix a medium issue', '60 days'],
  ['Fix a low issue', '90 days'],
];

export interface SecurityReport {
  name: string;
  email: string;
  credit: string;
  asset: string;
  assetUrl: string;
  vulnType: string;
  severity: string;
  title: string;
  description: string;
  steps: string;
  impact: string;
  pocUrl: string;
  disclosure: string;
}

const LIMITS: Record<keyof SecurityReport, [number, number]> = {
  name: [0, 100],
  email: [3, 254],
  credit: [0, 100],
  asset: [1, 80],
  assetUrl: [3, 500],
  vulnType: [1, 80],
  severity: [1, 20],
  title: [8, 150],
  description: [30, 6000],
  steps: [20, 6000],
  impact: [10, 3000],
  pocUrl: [0, 500],
  disclosure: [1, 20],
};

export const FIELD_LABELS: Record<keyof SecurityReport, string> = {
  name: 'Name',
  email: 'Email',
  credit: 'Credit',
  asset: 'Product or service',
  assetUrl: 'Affected URL',
  vulnType: 'Vulnerability type',
  severity: 'Severity',
  title: 'Short title',
  description: 'Description',
  steps: 'Steps to reproduce',
  impact: 'Impact',
  pocUrl: 'Proof-of-concept link',
  disclosure: 'Has anyone else seen this?',
};

const inList = (list: readonly { value: string }[] | readonly string[], v: string) =>
  list.some((x) => (typeof x === 'string' ? x : x.value) === v);

/** Checks a submitted report. Returns the cleaned report, or the first problem. */
export function validateReport(
  body: unknown
): { ok: true; report: SecurityReport } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request.' };
  const raw = body as Record<string, unknown>;
  const report = {} as SecurityReport;
  for (const key of Object.keys(LIMITS) as (keyof SecurityReport)[]) {
    const value = typeof raw[key] === 'string' ? (raw[key] as string).trim() : '';
    const [min, max] = LIMITS[key];
    if (value.length < min || value.length > max) {
      return { ok: false, error: `Please check "${FIELD_LABELS[key]}" and try again.` };
    }
    report[key] = value;
  }
  report.email = report.email.toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(report.email))
    return { ok: false, error: 'Please enter a valid email address.' };
  if (report.pocUrl && !/^https?:\/\/\S+$/i.test(report.pocUrl))
    return { ok: false, error: 'The proof-of-concept link must start with https://' };
  if (!inList(VULN_TYPES, report.vulnType)) return { ok: false, error: 'Please choose a vulnerability type.' };
  if (!inList(SEVERITIES, report.severity)) return { ok: false, error: 'Please choose a severity.' };
  if (!inList(DISCLOSURE_STATES, report.disclosure)) return { ok: false, error: 'Please say who else knows.' };
  for (const k of ['agreePolicy', 'agreeConduct', 'agreeConfidential']) {
    if (raw[k] !== true) return { ok: false, error: 'Please tick all three confirmations.' };
  }
  return { ok: true, report };
}

export const labelOf = (list: readonly { value: string; label: string }[], v: string) =>
  list.find((x) => x.value === v)?.label ?? v;

/** A short reference a reporter can quote, e.g. WW-SEC-20261231-7K3Q. */
export function makeReference(date = new Date(), rand: () => number = Math.random): string {
  const day = date.toISOString().slice(0, 10).replaceAll('-', '');
  const abc = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let tail = '';
  for (let i = 0; i < 4; i++) tail += abc[Math.floor(rand() * abc.length)];
  return `WW-SEC-${day}-${tail}`;
}
