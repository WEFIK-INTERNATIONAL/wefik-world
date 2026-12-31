import { SECURITY_EMAIL } from '@/lib/security-report';

// RFC 9116 security.txt. "Expires" is set about a year ahead at each build.
export const dynamic = 'force-static';

const SITE = 'https://www.wefik.world';

export function GET() {
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
  expires.setUTCHours(0, 0, 0, 0);
  const body = [
    `Contact: ${SITE}/security#report`,
    `Contact: mailto:${SECURITY_EMAIL}`,
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: en',
    `Canonical: ${SITE}/.well-known/security.txt`,
    `Policy: ${SITE}/security`,
    '',
  ].join('\n');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  });
}
