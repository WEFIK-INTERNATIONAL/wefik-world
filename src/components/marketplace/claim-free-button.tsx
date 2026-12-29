'use client';

import { KeyRound, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useClaimFree } from '@/hooks/use-claim-free';

export function ClaimFreeButton({ product }: { product: { id: string; slug: string } }) {
  const { claim, loading } = useClaimFree(product);
  return (
    <Button onClick={claim} disabled={loading} variant="outline" className="h-11 px-6">
      {loading ? <Loader2 className="animate-spin" /> : <KeyRound />}
      Claim free license
    </Button>
  );
}
