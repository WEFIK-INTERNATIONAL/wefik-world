'use client';

import React, { useState, useEffect } from 'react';
import { SafeImage } from '@/components/ui/safe-image';
import Link from 'next/link';
import {
  Star,
  ShoppingBag,
  ShieldCheck,
  Zap,
  Globe,
  Infinity as InfinityIcon,
  Download,
  Loader2,
  Clock,
  Eye,
  Heart,
  Scale,
  Sparkles,
  GitBranch,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductMarkdownDocs } from './product-markdown-docs';
import { Badge } from '@/components/ui/badge';
import { useCart, CartLicenseType } from '@/lib/cart-context';
import { useWishlist } from '@/lib/wishlist-context';
import { useCompare } from '@/lib/compare-context';
import { recordProductView } from '@/lib/recently-viewed';
import { ProductData } from '@/lib/data/products';
import { UNLIMITED_LICENSE_MULTIPLIER } from '@/lib/pricing';
import { toast } from 'sonner';
import { FreebieMagnetKit } from '@/components/freebies/freebie-magnet-kit';
import { DEFAULT_BLUR_DATA_URL } from '@/lib/image-placeholder';
import { LiveDemoViewer } from './live-demo-viewer';
import { ProductReviews, type ProductReview } from './product-reviews';
import { useClaimFree } from '@/hooks/use-claim-free';
import { RecentlyViewedShelf } from './recently-viewed-shelf';

interface ProductDetailViewProps {
  product: ProductData;
  initialReviews?: ProductReview[];
}

export function ProductDetailView({ product, initialReviews = [] }: ProductDetailViewProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare } = useCompare();

  const [selectedLicense, setSelectedLicense] = useState<CartLicenseType>('single');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { claim: handleClaimFree, loading: claimLoading } = useClaimFree(product);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  useEffect(() => {
    recordProductView(product);
  }, [product]);

  const singlePrice = product.price_inr;
  const unlimitedPrice = Math.round((product.price_inr * UNLIMITED_LICENSE_MULTIPLIER) / 100) * 100;
  const currentPrice = selectedLicense === 'unlimited' ? unlimitedPrice : singlePrice;

  const formattedSingle = (singlePrice / 100).toLocaleString('en-IN');
  const formattedUnlimited = (unlimitedPrice / 100).toLocaleString('en-IN');
  const formattedCurrent = (currentPrice / 100).toLocaleString('en-IN');

  const gallery = [product.thumbnail_url, ...(product.gallery_urls || [])].filter(Boolean);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      thumbnailUrl: product.thumbnail_url,
      licenseType: selectedLicense,
      singlePricePaise: singlePrice,
      unlimitedPricePaise: unlimitedPrice,
      isFree: product.is_free,
    });
    toast.success(`Added ${product.title} to cart`);
  };

  const saved = isWishlisted(product.id);
  const compared = isInCompare(product.id);

  const versionsList = product.versions ?? [];

  return (
    <div className="space-y-16">
      {/* Top Grid: Gallery & Purchasing Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Gallery Showcase (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface border border-border shadow-xs">
            <SafeImage
              src={gallery[activeImageIndex] || product.thumbnail_url}
              alt={product.title}
              fill
              priority
              placeholder="blur"
              blurDataURL={DEFAULT_BLUR_DATA_URL}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />

            {/* Live Demo Viewer overlay button */}
            {product.demo_url && (
            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
              <Button
                onClick={() => setIsDemoOpen(true)}
                className="h-10 px-4 rounded-xl bg-[var(--surface)]/90 backdrop-blur-md border border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface)] text-xs font-bold shadow-lg flex items-center gap-2"
              >
                <Eye className="w-4 h-4 text-lime" />
                <span>Live Demo (Desktop/Tablet/Mobile)</span>
              </Button>
            </div>
            )}
          </div>

          {/* Thumbnail Gallery Row */}
          {gallery.length > 1 && (
            <div data-lenis-prevent className="flex items-center gap-3 overflow-x-auto pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-deep-green ring-2 ring-lime/50'
                      : 'border-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    placeholder="blur"
                    blurDataURL={DEFAULT_BLUR_DATA_URL}
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Tech stack */}
          <div className="pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate font-semibold">Tech Stack:</span>
              {product.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-soft text-ink font-medium px-2.5 py-1 rounded-lg border border-border font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Purchase & Licensing Sidebar (5 cols, sticky on desktop) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] self-start">
          <div className="cf-card p-6 sm:p-8 space-y-6">
            {/* Title, Category & Wishlist/Compare */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  {product.category && (
                    <Badge variant="secondary" className="bg-soft text-ink text-xs font-semibold">
                      {product.category.name}
                    </Badge>
                  )}
                  {product.is_free ? (
                    <Badge className="bg-lime text-[var(--on-primary)] font-semibold text-xs">FREE</Badge>
                  ) : (
                    <Badge className="bg-[var(--primary)] text-[var(--on-primary)] font-bold text-xs">COMMERCIAL READY</Badge>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Compare Button */}
                  <button
                    onClick={() => toggleCompare(product)}
                    aria-label="Toggle comparison"
                    title={compared ? 'In comparison' : 'Add to comparison'}
                    className={`w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center transition-all ${
                      compared ? 'bg-lime/20 text-lime border-lime' : 'bg-[var(--surface-2)] text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <Scale className="w-4 h-4" />
                  </button>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist({ id: product.id, title: product.title })}
                    aria-label="Toggle wishlist"
                    title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                    className={`w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center transition-all ${
                      saved ? 'bg-red-500/20 text-red-500 border-red-500' : 'bg-[var(--surface-2)] text-[var(--muted)] hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${saved ? 'fill-red-500' : ''}`} />
                  </button>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-medium text-ink tracking-[-0.035em]">
                {product.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate mt-2 leading-relaxed">
                {product.tagline}
              </p>
            </div>

            {/* Recency & Rating Summary */}
            <div className="flex items-center justify-between text-xs py-2.5 border-y border-border">
              <div className="flex items-center gap-2">
                {product.rating_count > 0 ? (
                  <>
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="font-bold text-ink">
                      {product.rating_avg.toFixed(1)}
                    </span>
                    <span className="text-slate">
                      ({product.rating_count} verified ratings)
                    </span>
                  </>
                ) : (
                  <span className="text-slate italic font-medium">No reviews yet</span>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] font-medium">
                <Clock className="w-3.5 h-3.5 text-lime" />
                <span>
                  {product.updated_at
                    ? `Updated ${new Date(product.updated_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}`
                    : 'Latest release'}
                </span>
              </div>
            </div>

            {/* License Option Selector (If paid) */}
            {!product.is_free && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate block">
                    Choose Your License
                  </label>
                  <Link href="/license" target="_blank" className="text-xs text-deep-green font-semibold underline hover:text-ink">
                    Compare Rights &rarr;
                  </Link>
                </div>

                {/* Option 1: Single Site */}
                <div
                  onClick={() => setSelectedLicense('single')}
                  className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedLicense === 'single'
                      ? 'border-deep-green bg-soft/60 ring-2 ring-lime/30'
                      : 'border-border hover:ring-2 hover:ring-[var(--primary)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          selectedLicense === 'single' ? 'border-deep-green bg-deep-green' : 'border-slate'
                        }`}
                      >
                        {selectedLicense === 'single' && (
                          <div className="w-1.5 h-1.5 rounded-full bg-[var(--bg)]" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-ink flex items-center gap-1.5">
                          <Globe className="w-4 h-4 text-deep-green" />
                          <span>Single Site License</span>
                        </p>
                        <p className="text-xs text-slate mt-0.5">
                          1 production domain (personal or 1 client website)
                        </p>
                      </div>
                    </div>
                    <span className="text-base font-semibold text-ink">₹{formattedSingle}</span>
                  </div>
                </div>

                {/* Option 2: Unlimited Sites */}
                <div
                  onClick={() => setSelectedLicense('unlimited')}
                  className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedLicense === 'unlimited'
                      ? 'border-deep-green bg-soft/60 ring-2 ring-lime/30'
                      : 'border-border hover:ring-2 hover:ring-[var(--primary)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          selectedLicense === 'unlimited' ? 'border-deep-green bg-deep-green' : 'border-slate'
                        }`}
                      >
                        {selectedLicense === 'unlimited' && (
                          <div className="w-1.5 h-1.5 rounded-full bg-[var(--bg)]" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-ink flex items-center gap-1.5">
                          <InfinityIcon className="w-4 h-4 text-deep-green" />
                          <span>Unlimited Sites (Agency)</span>
                        </p>
                        <p className="text-xs text-slate mt-0.5">
                          Unlimited client websites + perpetual client site usage
                        </p>
                      </div>
                    </div>
                    <span className="text-base font-semibold text-ink">₹{formattedUnlimited}</span>
                  </div>
                </div>

                {/* Option 3: All-Access Membership Banner */}
                <Link
                  href="/pricing"
                  className="block p-3 rounded-2xl border border-lime/40 bg-lime/10 hover:bg-lime/20 transition-all text-xs"
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1.5 text-deep-green dark:text-lime">
                      <Sparkles className="w-4 h-4 text-lime" />
                      All-Access Membership
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-primary)]">From ₹999/mo</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    Get this product PLUS every theme, plugin & template with lifetime updates.
                  </p>
                </Link>
              </div>
            )}

            {/* Price & Action Button */}
            <div className="pt-2 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-slate uppercase">Total Amount</span>
                <div className="text-2xl sm:text-3xl font-semibold text-ink">
                  {product.is_free ? (
                    <span className="text-deep-green font-semibold">₹0 (Free)</span>
                  ) : (
                    `₹${formattedCurrent}`
                  )}
                </div>
              </div>

              {product.is_free ? (
                <Button
                  onClick={handleClaimFree}
                  disabled={claimLoading}
                  className="w-full h-12 bg-[var(--primary)] hover:brightness-105 text-[var(--on-primary)] font-bold rounded-xl text-sm shadow-md"
                >
                  {claimLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Download className="w-4 h-4 mr-2" />
                  )}
                  Claim Free License Key
                </Button>
              ) : (
                <Button
                  onClick={handleAddToCart}
                  className="w-full h-12 bg-[var(--surface-inverted)] text-[var(--text-inverted)] hover:opacity-90 font-bold rounded-xl text-sm shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart ({selectedLicense === 'unlimited' ? 'Unlimited' : 'Single'})</span>
                </Button>
              )}

              {product.demo_url && (
              <Button
                variant="outline"
                onClick={() => setIsDemoOpen(true)}
                className="w-full h-11 border-border text-ink hover:bg-soft rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5 text-lime" />
                <span>Open Live Demo in Device Frames</span>
              </Button>
              )}
            </div>

            {/* Security Guarantee */}
            <div className="pt-2 border-t border-border space-y-2 text-xs text-slate">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-deep-green shrink-0" />
                <span>Instant cryptographically generated WFK-XXXX license key</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-deep-green shrink-0" />
                <span>Direct 60-second secure signed downloads from private storage</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Freebie Magnet & Share Kit for free products */}
      {product.is_free && (
        <FreebieMagnetKit productTitle={product.title} productSlug={product.slug} />
      )}

      {/* Middle Grid: Detailed Description & Version Changelog Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Markdown Description (8 cols) */}
        <div className={`cf-card p-8 sm:p-10 space-y-6 ${versionsList.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          <h2 className="text-xl font-semibold text-ink tracking-tight pb-3 border-b border-border">
            Product Documentation & Highlights
          </h2>
          <ProductMarkdownDocs content={product.description} />
        </div>

        {/* Changelog & Version Timeline (4 cols) */}
        {versionsList.length > 0 && (
        <div className="cf-card lg:col-span-4 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <h3 className="text-base font-semibold text-ink flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-lime" />
              <span>Changelog Timeline</span>
            </h3>
            <span className="text-xs text-slate font-mono">
              {versionsList.length} release{versionsList.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="space-y-4 pt-2 relative before:absolute before:left-3 before:top-4 before:bottom-4 before:w-0.5 before:bg-border">
            {versionsList.map((ver) => (
              <div key={ver.version} className="relative pl-8 space-y-1.5">
                <div className="absolute left-1.5 top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--surface)] border-2 border-lime -translate-x-1/2" />
                <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-border space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-ink font-mono flex items-center gap-1.5">
                      {ver.version}
                      {ver.is_latest && (
                        <Badge className="bg-lime text-black text-[9px] px-1.5 py-0 font-bold">
                          Latest
                        </Badge>
                      )}
                    </span>
                    <span className="text-slate text-xs">{ver.created_at}</span>
                  </div>
                  <p className="text-xs text-slate leading-relaxed">{ver.changelog}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}
      </div>

      <ProductReviews product={product} reviews={initialReviews} />

      {/* Recently Viewed Shelf */}
      <RecentlyViewedShelf currentProductId={product.id} />

      {/* Live Demo Viewer Modal */}
      <LiveDemoViewer
        product={product}
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
      />
    </div>
  );
}
