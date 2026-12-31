'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Lock } from 'lucide-react';
import {
  DISCLOSURE_STATES,
  SECURITY_EMAIL,
  SEVERITIES,
  VULN_TYPES,
} from '@/lib/security-report';

const FIELD =
  'w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-[15px] leading-relaxed text-[var(--text)] placeholder:text-[var(--muted)]/70 transition-[border-color,box-shadow] duration-200 hover:border-[var(--muted)] focus:border-[var(--text)] focus:outline-none focus:ring-4 focus:ring-[var(--brand)]/20';
const LABEL = 'mb-2 block text-[13px] font-medium text-[var(--text)]';
const HINT = 'mt-2 text-[13px] leading-relaxed text-[var(--muted)]';

function Field({
  id,
  label,
  required,
  hint,
  wide,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <label htmlFor={id} className={LABEL}>
        {label}
        {required && (
          <span className="ml-0.5 text-[var(--brand)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && <p className={HINT}>{hint}</p>}
    </div>
  );
}

function Step({ n, title, intro, children }: { n: number; title: string; intro: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid grid-cols-1 gap-x-5 gap-y-6 border-t border-[var(--border)] pt-8 first:border-t-0 first:pt-0 sm:grid-cols-2">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-start gap-4 sm:col-span-2" aria-hidden="true">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[13px] font-semibold text-[var(--text)]">
          {n}
        </span>
        <span>
          <span className="block text-lg font-semibold tracking-tight text-[var(--text)]">{title}</span>
          <span className="mt-0.5 block text-sm leading-relaxed text-[var(--muted)]">{intro}</span>
        </span>
      </div>
      {children}
    </fieldset>
  );
}

function Select({ id, name, options, defaultValue }: { id: string; name: string; options: readonly { value: string; label: string }[]; defaultValue: string }) {
  return (
    <select id={id} name={name} defaultValue={defaultValue} className={`${FIELD} cursor-pointer`}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function Tick({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-3.5 rounded-xl border border-[var(--border)] p-4 text-[15px] leading-relaxed transition-colors hover:border-[var(--muted)] has-[:checked]:border-[var(--brand)]/60 sm:col-span-2">
      <input type="checkbox" name={name} required className="mt-1 h-[18px] w-[18px] shrink-0 cursor-pointer accent-[var(--brand)]" />
      <span className="text-[var(--muted)]">{children}</span>
    </label>
  );
}

export function SecurityReportForm({ assets }: { assets: { value: string; label: string }[] }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const f = new FormData(e.currentTarget);
    const body: Record<string, string | boolean> = {};
    for (const [k, v] of f.entries()) body[k] = typeof v === 'string' ? v : '';
    for (const k of ['agreePolicy', 'agreeConduct', 'agreeConfidential']) body[k] = f.get(k) === 'on';
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/security-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reference) throw new Error(data.error || 'Something went wrong.');
      setReference(data.reference);
      setStatus('sent');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="cf-card space-y-4 p-8 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-deep-green/10 text-deep-green dark:text-lime">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <p className="text-2xl font-semibold tracking-tight text-[var(--text)]">Thank you. Your report is with our team.</p>
        <p className="max-w-[60ch] text-[15px] leading-relaxed text-[var(--muted)]">
          Your reference is{' '}
          <strong className="rounded-md bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-sm text-[var(--text)]">{reference}</strong>.
          We&apos;ve emailed you a copy. Please quote it in any follow-up, and keep the details private until we confirm the fix.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="cf-card grid gap-8 p-6 sm:p-10">
      <Step n={1} title="About you" intro="So we can reply, and credit you if you'd like.">
        <Field id="sr-name" label="Name or handle">
          <input id="sr-name" name="name" maxLength={100} autoComplete="name" className={FIELD} placeholder="Your name or alias" />
        </Field>
        <Field id="sr-email" label="Email" required hint="Used only to talk to you about this report.">
          <input id="sr-email" name="email" type="email" required maxLength={254} autoComplete="email" className={FIELD} placeholder="you@example.com" />
        </Field>
        <Field id="sr-credit" label="Credit me publicly as" hint="Leave empty to stay anonymous." wide>
          <input id="sr-credit" name="credit" maxLength={100} className={FIELD} placeholder="Name, handle or team" />
        </Field>
      </Step>

      <Step n={2} title="What is affected" intro="The product and the exact place the issue lives.">
        <Field id="sr-asset" label="Product or service" required>
          <Select id="sr-asset" name="asset" options={assets} defaultValue="marketplace" />
        </Field>
        <Field id="sr-url" label="Affected URL, endpoint or version" required>
          <input id="sr-url" name="assetUrl" required minLength={3} maxLength={500} className={FIELD} placeholder="https://www.wefik.world/… or plugin version" />
        </Field>
        <Field id="sr-type" label="Vulnerability type" required>
          <Select id="sr-type" name="vulnType" options={VULN_TYPES.map((v) => ({ value: v, label: v }))} defaultValue={VULN_TYPES[0]} />
        </Field>
        <Field id="sr-sev" label="Your severity estimate" required hint="We confirm severity after our own assessment.">
          <Select id="sr-sev" name="severity" options={SEVERITIES} defaultValue="medium" />
        </Field>
      </Step>

      <Step n={3} title="The details" intro="Clear steps help us confirm and fix it faster.">
        <Field id="sr-title" label="Short title" required wide>
          <input id="sr-title" name="title" required minLength={8} maxLength={150} className={FIELD} placeholder="e.g. Licence key reusable across accounts" />
        </Field>
        <Field id="sr-desc" label="Description" required hint="What the issue is and which component it affects." wide>
          <textarea id="sr-desc" name="description" required minLength={30} maxLength={6000} rows={5} className={`${FIELD} resize-y`} placeholder="Describe the vulnerability." />
        </Field>
        <Field id="sr-steps" label="Steps to reproduce" required hint="Numbered steps with the requests, payloads and test accounts you used." wide>
          <textarea id="sr-steps" name="steps" required minLength={20} maxLength={6000} rows={6} className={`${FIELD} resize-y font-mono text-sm`} placeholder={'1. Go to …\n2. Send …\n3. Observe …'} />
        </Field>
        <Field id="sr-impact" label="Impact" required hint="What an attacker could realistically do." wide>
          <textarea id="sr-impact" name="impact" required minLength={10} maxLength={3000} rows={3} className={`${FIELD} resize-y`} placeholder="e.g. Download paid products without paying." />
        </Field>
        <Field id="sr-poc" label="Proof-of-concept link" hint="An unlisted video or private gist. No public posts, please.">
          <input id="sr-poc" name="pocUrl" type="url" maxLength={500} className={FIELD} placeholder="https://…" />
        </Field>
        <Field id="sr-disc" label="Has anyone else seen this?" required>
          <Select id="sr-disc" name="disclosure" options={DISCLOSURE_STATES} defaultValue="private" />
        </Field>
      </Step>

      <Step n={4} title="Confirmations" intro="Please confirm each one before you send.">
        <Tick name="agreePolicy">
          I have read and agree to this vulnerability disclosure policy, including its scope and rules of engagement.
        </Tick>
        <Tick name="agreeConduct">
          I tested only my own or test accounts, did not access, change or keep other people&apos;s data beyond what was needed
          to show the issue, and did not disrupt any service or make real purchases I did not pay for.
        </Tick>
        <Tick name="agreeConfidential">
          I will keep this report confidential until WEFIK confirms a fix or 90 days have passed, whichever comes first,
          unless we agree otherwise.
        </Tick>
      </Step>

      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-sm leading-relaxed text-[var(--muted)]" aria-live="polite">
          {status === 'error' ? (
            <span className="text-rose-600 dark:text-rose-400">
              {error} You can also email{' '}
              <a href={`mailto:${SECURITY_EMAIL}`} className="underline underline-offset-2">
                {SECURITY_EMAIL}
              </a>
              .
            </span>
          ) : (
            <>
              <Lock className="mt-0.5 h-[15px] w-[15px] shrink-0" aria-hidden="true" />
              Sent over an encrypted connection. We reply within 3 business days.
            </>
          )}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-7 text-[15px] font-semibold text-[var(--bg)] transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
        >
          {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {status === 'sending' ? 'Sending…' : 'Submit report'}
          {status !== 'sending' && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
        </button>
      </div>
    </form>
  );
}
