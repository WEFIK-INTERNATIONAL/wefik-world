#!/usr/bin/env node
/**
 * Writes public/.well-known/assetlinks.json from the signing-key fingerprints in
 * android/twa-manifest.json. Android needs that file to open the site full screen.
 *
 *   node scripts/android-assetlinks.mjs
 */
import fs from 'node:fs';

const twa = JSON.parse(fs.readFileSync('android/twa-manifest.json', 'utf8'));
const prints = twa.fingerprints.map((f) => f.value.toUpperCase());

if (!prints.length) {
  console.error('No fingerprints yet. Add them to android/twa-manifest.json first; see android/README.md.');
  process.exit(1);
}
for (const print of prints) {
  if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(print)) {
    console.error(`Not a SHA-256 certificate fingerprint: ${print}`);
    process.exit(1);
  }
}

const target = { namespace: 'android_app', package_name: twa.packageId, sha256_cert_fingerprints: prints };
fs.mkdirSync('public/.well-known', { recursive: true });
fs.writeFileSync(
  'public/.well-known/assetlinks.json',
  `${JSON.stringify([{ relation: ['delegate_permission/common.handle_all_urls'], target }], null, 2)}\n`
);
console.log(`assetlinks.json written for ${twa.packageId}, ${prints.length} key(s)`);
