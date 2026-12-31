import { aiInstructionsText } from '@/lib/ai-instructions';

// The AI instructions page as plain text, for assistants and crawlers.
export const dynamic = 'force-static';

export function GET() {
  return new Response(aiInstructionsText(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
