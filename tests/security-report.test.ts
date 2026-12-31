import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateReport, makeReference } from '../src/lib/security-report';
import { AFFECTED_ASSETS, isKnownAsset } from '../src/lib/security-assets';

const valid = {
  email: 'Researcher@Example.com',
  asset: 'marketplace',
  assetUrl: 'https://www.wefik.world/checkout',
  vulnType: 'Payment or licence bypass',
  severity: 'high',
  title: 'Licence key reusable across accounts',
  description: 'A licence key issued to one account activates on another account without checks.',
  steps: '1. Buy with account A. 2. Activate with account B.',
  impact: 'Paid products can be shared.',
  disclosure: 'private',
  agreePolicy: true,
  agreeConduct: true,
  agreeConfidential: true,
};

test('accepts a complete report and lower-cases the email', () => {
  const r = validateReport(valid);
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.report.email, 'researcher@example.com');
});

test('requires all three confirmations', () => {
  assert.equal(validateReport({ ...valid, agreeConduct: false }).ok, false);
});

test('rejects unknown options and non-http links', () => {
  assert.equal(validateReport({ ...valid, severity: 'extreme' }).ok, false);
  assert.equal(validateReport({ ...valid, pocUrl: 'javascript:alert(1)' }).ok, false);
});

test('names the field that failed', () => {
  const r = validateReport({ ...valid, steps: '' });
  assert.equal(r.ok, false);
  if (!r.ok) assert.match(r.error, /Steps to reproduce/);
});

test('lists the marketplace, live products and a catch-all', () => {
  assert.equal(AFFECTED_ASSETS[0].value, 'marketplace');
  assert.ok(isKnownAsset('weclip'));
  assert.equal(isKnownAsset('webill'), false); // still in progress
  assert.equal(AFFECTED_ASSETS.at(-1)?.value, 'other');
});

test('references are readable', () => {
  assert.match(makeReference(new Date('2026-12-31T00:00:00Z'), () => 0.5), /^WW-SEC-20261231-[2-9A-HJ-NP-Z]{4}$/);
});
