'use client';

import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Joins the release list, the same one the footer form feeds. */
export function ReleaseEmailForm({ id }: { id: string }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setState(res.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  return (
    <div>
      {state !== 'done' && (
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
          <label htmlFor={`release-email-${id}`} className="sr-only">
            Email address
          </label>
          <input
            id={`release-email-${id}`}
            type="email"
            autoComplete="email"
            placeholder="you@agency.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 min-w-[12rem] h-11 px-4 rounded-full border border-[var(--rail-strong)] bg-[var(--surface)] text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          />
          <Button type="submit" disabled={state === 'sending'} className="h-11 px-5">
            {state === 'sending' && <Loader2 className="animate-spin" />}
            Email me
          </Button>
        </form>
      )}
      <p role="status" className="mt-2 text-sm text-[var(--text-secondary)]">
        {state === 'done' && 'Thank you. You are on our release list.'}
        {state === 'error' && 'That did not work. Please try again in a minute.'}
        {(state === 'idle' || state === 'sending') && 'Release news only. Unsubscribe any time.'}
      </p>
    </div>
  );
}
