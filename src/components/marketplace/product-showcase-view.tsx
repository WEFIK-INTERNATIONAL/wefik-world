import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Download, ShoppingBag } from 'lucide-react';
import { Frame } from '@/components/layout/frame';
import { SafeImage } from '@/components/ui/safe-image';
import { BuyBox } from '@/components/marketplace/buy-box';
import { PreviewButton } from '@/components/marketplace/preview-button';
import { ProductCard } from '@/components/marketplace/product-card';
import { ReleaseEmailForm } from '@/components/marketplace/release-email-form';
import { ClaimFreeButton } from '@/components/marketplace/claim-free-button';
import { ProductLogo } from '@/components/marketplace/product-logo';
import { ProductReviews, type ProductReview } from '@/components/marketplace/product-reviews';
import type { ProductData } from '@/lib/data/products';
import { STAGE_LABEL, type ProductLink, type ProductShot, type WefikProduct } from '@/lib/data/wefik-catalog';

interface ProductShowcaseViewProps {
  product: WefikProduct;
  /** The database row, when there is one. Only these products can be claimed or reviewed. */
  row: ProductData | null;
  reviews: ProductReview[];
  /** The products inside, when this is a bundle. */
  included: ProductData[];
}

function ShowcaseLink({ link, className }: { link: ProductLink; className: string }) {
  if (link.href.endsWith('.zip')) {
    return (
      <a href={link.href} download className={className}>
        {link.label}
        <Download className="w-4 h-4" aria-hidden="true" />
      </a>
    );
  }
  if (link.href.startsWith('/')) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    );
  }
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

function Shot({ shot, sizes, priority = false }: { shot: ProductShot; sizes: string; priority?: boolean }) {
  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-[var(--rail-strong)] bg-[var(--surface)]">
        <SafeImage src={shot.src} alt={shot.alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
      </div>
      <figcaption className="mt-3 text-sm">{shot.caption}</figcaption>
    </figure>
  );
}

const STEPS_HEADING: Partial<Record<WefikProduct['action']['verb'], string>> = {
  Install: 'How to install it',
  Download: 'How to set it up',
  Buy: 'How to use it',
  Play: 'Ways to play',
};

const HERO_LINK = 'inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-[15px] font-semibold';

export function ProductShowcaseView({ product, row, reviews, included }: ProductShowcaseViewProps) {
  const [heroShot, ...moreShots] = product.shots;
  const isPaid = product.price === 'paid';
  const isStoreProduct = product.delivery === 'store';
  // Paid products lead with Buy; the rest lead with their own link
  const links = [product.primaryLink, ...product.links].filter((link) => link !== undefined);
  const firstLink = isPaid ? undefined : links[0];
  const otherLinks = isPaid ? links : links.slice(1);
  const price = row?.price_inr || product.priceInr || 0;
  const partsTotal = included.reduce((sum, p) => sum + p.price_inr, 0);
  const primaryClass = `${HERO_LINK} bg-[var(--on-product)] text-[var(--product)] hover:opacity-90 transition-opacity`;
  const secondaryClass = `${HERO_LINK} border border-current hover:opacity-80 transition-opacity`;

  return (
    <div data-product={product.slug} className="space-y-16 sm:space-y-24">
      {/* Product panel in the product's own colour */}
      <header className="product-panel rounded-[20px] sm:rounded-[28px] p-6 sm:p-12">
        <div className={`grid gap-10 items-center ${heroShot ? 'lg:grid-cols-2' : ''}`}>
          <div>
            {product.logo && <ProductLogo src={product.logo} size={64} />}
            <p className="mt-6 eyebrow">
              {product.category.name} · {isPaid && !row && product.stage === 'live' ? 'On sale soon' : STAGE_LABEL[product.stage]}
            </p>
            <h1 className="mt-3 font-display text-[40px] sm:text-[60px] leading-[1.04] font-medium tracking-[-0.035em]">
              {product.name}
            </h1>
            <p className="mt-4 max-w-[46ch] text-lg sm:text-xl leading-relaxed">{product.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {isPaid && (
                <a href="#buy" className={primaryClass}>
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  {row ? 'Buy' : 'See license options'} · ₹{Math.round(price / 100).toLocaleString('en-IN')}
                </a>
              )}
              {firstLink && <ShowcaseLink link={firstLink} className={primaryClass} />}
              {product.demoUrl && (
                <PreviewButton
                  product={{ title: product.name, demo_url: product.demoUrl, category: product.category }}
                  className={secondaryClass}
                />
              )}
              {otherLinks.map((link) => (
                <ShowcaseLink
                  key={link.href}
                  link={link}
                  className={secondaryClass}
                />
              ))}
            </div>
            <p className="mt-5 text-[15px]">{product.stageNote}</p>
          </div>
          {heroShot && <Shot shot={heroShot} priority sizes="(max-width: 1024px) 100vw, 50vw" />}
        </div>
      </header>

      {included.length > 0 && (
        <section aria-labelledby="included-heading">
          <h2 id="included-heading" className="heading-2 text-[var(--text-primary)]">
            What’s in the bundle
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </section>
      )}

      {/* Buying: only for products this shop sells and delivers */}
      {isPaid && (
        <section id="buy" aria-labelledby="buy-heading" className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <h2 id="buy-heading" className="heading-2 text-[var(--text-primary)]">
              What you get
            </h2>
            <ul className="mt-6 space-y-3">
              {[
                ...(product.contents ?? included.map((p) => `${p.title}, with its own license`)),
                'Use it for client work',
                'Updates to this product at no extra cost',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[16px] text-[var(--text-secondary)]">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <BuyBox
            product={{
              id: row?.id ?? product.slug,
              slug: product.slug,
              title: product.name,
              thumbnail_url: heroShot?.src ?? '',
              price_inr: price,
            }}
            onSale={Boolean(row)}
            saving={Math.max(0, partsTotal - price)}
          />
        </section>
      )}

      {/* Problem and approach */}
      <section aria-label="Why we built it" className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="heading-3 text-[var(--text-primary)]">The problem</h2>
          <p className="mt-4 body-lg text-[var(--text-secondary)]">{product.problem}</p>
        </div>
        <div>
          <h2 className="heading-3 text-[var(--text-primary)]">
            {product.stage === 'planned' ? 'What we plan' : 'What we built'}
          </h2>
          <p className="mt-4 body-lg text-[var(--text-secondary)]">{product.approach}</p>
        </div>
      </section>

      {moreShots.length > 0 && (
        <section aria-labelledby="shots-heading">
          <h2 id="shots-heading" className="heading-2 text-[var(--text-primary)]">
            See it
          </h2>
          <div
            className={`mt-8 grid gap-8 text-[var(--text-primary)] ${moreShots.length > 1 ? 'md:grid-cols-2' : ''}`}
          >
            {moreShots.map((s, i) => {
              // With an odd number, the first shot takes the full row so the grid has no hole.
              const fullRow = i === 0 && moreShots.length % 2 === 1;
              return (
                <div key={s.src} className={fullRow && moreShots.length > 1 ? 'md:col-span-2' : ''}>
                  <Shot
                    shot={s}
                    sizes={fullRow ? '(max-width: 1280px) 100vw, 1216px' : '(max-width: 768px) 100vw, 50vw'}
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="heading-2 text-[var(--text-primary)]">
          {product.stage === 'planned' ? 'What it will do' : 'What it does'}
        </h2>
        <Frame className="mt-8">
          <ul
            className={`cells grid-cols-1 sm:grid-cols-2 ${product.features.length % 3 === 0 ? 'lg:grid-cols-3' : ''} ${
              product.features.length === 3 ? 'sm:grid-cols-1' : ''
            }`}
          >
            {product.features.map((feature) => (
              <li key={feature.title} className="p-6 sm:p-8">
                <h3 className="text-[17px] font-semibold text-[var(--text-primary)]">{feature.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{feature.body}</p>
              </li>
            ))}
          </ul>
        </Frame>
      </section>

      {product.steps && (
        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="heading-2 text-[var(--text-primary)]">
            {STEPS_HEADING[product.action.verb] ?? 'How to start'}
          </h2>
          <Frame className="mt-8">
            <ol
              className={`cells grid-cols-1 ${product.steps.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}
            >
              {product.steps.map((step, i) => (
                <li key={step} className="p-6 sm:p-8">
                  <span className="font-mono text-sm text-[var(--brand)]">{i + 1}</span>
                  <p className="mt-3 text-[16px] leading-relaxed text-[var(--text-primary)]">{step}</p>
                </li>
              ))}
            </ol>
          </Frame>
        </section>
      )}

      {product.stage !== 'live' && (
        <section aria-labelledby="release-heading" className="cf-card p-6 sm:p-10 grid gap-6 md:grid-cols-2 items-center">
          <div>
            <h2 id="release-heading" className="heading-3 text-[var(--text-primary)]">
              Hear when it’s out
            </h2>
            <p className="mt-2 text-[16px] text-[var(--text-secondary)]">
              One email when {product.name} is released, and news of our other releases.
            </p>
          </div>
          <ReleaseEmailForm id={product.slug} />
        </section>
      )}

      <section aria-labelledby="facts-heading">
        <h2 id="facts-heading" className="heading-2 text-[var(--text-primary)]">
          Good to know
        </h2>
        <dl className="cf-table mt-8">
          {[
            { label: 'Made for', value: product.audience },
            { label: 'Runs on', value: product.platforms.join(', ') },
            ...product.facts,
          ].map((fact) => (
            <div key={fact.label} className="grid gap-1 sm:grid-cols-3 px-5 py-4 sm:px-8">
              <dt className="text-[15px] text-[var(--text-secondary)]">{fact.label}</dt>
              <dd className="sm:col-span-2 text-[15px] font-medium text-[var(--text-primary)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
        {isStoreProduct && row?.is_free && (
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ClaimFreeButton product={{ id: row.id, slug: row.slug }} />
            <p className="text-[15px] text-[var(--text-secondary)]">
              Optional. Adds a license key to your account, so you can review it and find updates in one place.
            </p>
          </div>
        )}
      </section>

      {/* Reviews need a license from this shop, so other products only show the ones they already have */}
      {row && (isStoreProduct || reviews.length > 0) && (
        <ProductReviews
          canPost={isStoreProduct}
          product={{
            id: row.id,
            slug: row.slug,
            title: product.name,
            rating_avg: row.rating_avg,
            rating_count: row.rating_count,
          }}
          reviews={reviews}
        />
      )}
    </div>
  );
}
