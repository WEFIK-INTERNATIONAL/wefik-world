'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import { sanitizeUserFacingError } from '@/lib/sanitize';

/** Claims a free licence for a product that has a database row, sending guests to sign in first. */
export function useClaimFree(product: { id: string; slug: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const claim = async () => {
    setLoading(true);
    try {
      const {
        data: { session },
      } = await createClient().auth.getSession();

      if (!session) {
        toast.error('Please sign in to claim this free product', {
          action: {
            label: 'Sign In',
            onClick: () => router.push(`/login?redirect=/products/${product.slug}`),
          },
        });
        return;
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/claim-free`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ product_id: product.id }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Claim failed');
      }

      toast.success('Product claimed successfully! You now have a free license key.');
      router.push('/dashboard/licenses');
    } catch (err: unknown) {
      toast.error(sanitizeUserFacingError(err, 'Unable to claim free product. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return { claim, loading };
}
