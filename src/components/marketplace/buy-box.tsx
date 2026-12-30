'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ReleaseEmailForm } from '@/components/marketplace/release-email-form';
import { useCart, type CartLicenseType } from '@/lib/cart-context';
import { UNLIMITED_LICENSE_MULTIPLIER } from '@/lib/pricing';

interface BuyBoxProps {
  product: { id: string; slug: string; title: string; thumbnail_url: string; price_inr: number };
  /** False until the product has a database row to charge for. */
  onSale: boolean;
  /** Paise saved against buying the parts of a bundle one by one. */
  saving?: number;
}

const rupees = (paise: number) => `₹${Math.round(paise / 100).toLocaleString('en-IN')}`;

const LICENSES: { type: CartLicenseType; name: string; body: string }[] = [
  { type: 'single', name: 'Single site', body: 'One live website, yours or a client’s.' },
  { type: 'unlimited', name: 'Unlimited sites', body: 'Any number of your own or your clients’ websites.' },
];

export function BuyBox({ product, onSale, saving = 0 }: BuyBoxProps) {
  const { addItem } = useCart();
  const [license, setLicense] = useState<CartLicenseType>('single');
  // Whole rupees times the shared multiplier: the same sum the server charges
  const prices: Record<CartLicenseType, number> = {
    single: product.price_inr,
    unlimited: Math.round(product.price_inr * UNLIMITED_LICENSE_MULTIPLIER),
  };

  const addToCart = () => {
    addItem({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      thumbnailUrl: product.thumbnail_url,
      licenseType: license,
      singlePricePaise: prices.single,
      unlimitedPricePaise: prices.unlimited,
      isFree: false,
    });
    toast.success(`${product.title} is in your cart`);
  };

  return (
    <div className="cf-card p-6 sm:p-8">
      <fieldset>
        <legend className="text-[17px] font-semibold text-[var(--text-primary)]">Choose a license</legend>
        <div className="mt-4 grid gap-3">
          {LICENSES.map(({ type, name, body }) => (
            <label
              key={type}
              className="flex items-start gap-3 p-4 rounded-[8px] border border-[var(--rail-strong)] cursor-pointer has-[:checked]:border-[var(--brand)] has-[:checked]:bg-[var(--brand-soft)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--brand)]"
            >
              <input
                type="radio"
                name="license"
                value={type}
                checked={license === type}
                onChange={() => setLicense(type)}
                className="mt-1 w-4 h-4 accent-[var(--brand)]"
              />
              <span className="flex-1 text-[15px]">
                <span className="flex justify-between gap-3 font-semibold text-[var(--text-primary)]">
                  {name}
                  <span className="font-mono tabular-nums">{rupees(prices[type])}</span>
                </span>
                <span className="block mt-0.5 text-[var(--text-secondary)]">{body}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <span className="text-[15px] text-[var(--text-secondary)]">One-time payment</span>
        <span className="text-3xl font-medium font-mono tabular-nums text-[var(--text-primary)]">
          {rupees(prices[license])}
        </span>
      </div>
      {saving > 0 && license === 'single' && (
        <p className="mt-1 text-right text-[15px] font-medium text-[var(--brand)]">
          {rupees(saving)} less than buying each one
        </p>
      )}

      {onSale ? (
        <>
          <Button onClick={addToCart} variant="primary" className="mt-5 w-full h-12 text-[15px]">
            <ShoppingBag />
            Add to cart
          </Button>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            Pay with UPI, cards or NetBanking through Razorpay. Your files and license key appear in your dashboard
            after payment. See the{' '}
            <Link href="/license" className="underline underline-offset-4 text-[var(--text-primary)]">
              license
            </Link>{' '}
            and{' '}
            <Link href="/refunds" className="underline underline-offset-4 text-[var(--text-primary)]">
              refund policy
            </Link>
            .
          </p>
        </>
      ) : (
        <div className="mt-5 pt-5 border-t border-dashed border-[var(--rail-strong)]">
          <p className="font-semibold text-[var(--text-primary)]">On sale soon</p>
          <p className="mt-1 mb-4 text-[15px] text-[var(--text-secondary)]">
            Sales are not open yet. Join our release list to hear when they are.
          </p>
          <ReleaseEmailForm id={product.slug} />
        </div>
      )}
    </div>
  );
}
