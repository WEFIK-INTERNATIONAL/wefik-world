import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Frame } from '@/components/layout/frame';
import { SafeImage } from '@/components/ui/safe-image';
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
}

function ShowcaseLink({ link, className }: { link: ProductLink; className: string }) {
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

const HERO_LINK = 'inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-[15px] font-semibold';

export function ProductShowcaseView({ product, row, reviews }: ProductShowcaseViewProps) {
  const [heroShot, ...moreShots] = product.shots;
  const [firstLink, ...otherLinks] = product.primaryLink ? [product.primaryLink, ...product.links] : product.links;

  return (
    <div data-product={product.slug} className="space-y-16 sm:space-y-24">
      {/* Product panel in the product's own colour */}
      <header className="product-panel rounded-[20px] sm:rounded-[28px] p-6 sm:p-12">
        <div className={`grid gap-10 items-center ${heroShot ? 'lg:grid-cols-2' : ''}`}>
          <div>
            {product.logo && <ProductLogo src={product.logo} size={64} />}
            <p className="mt-6 eyebrow">
              {product.category.name} · {STAGE_LABEL[product.stage]}
            </p>
            <h1 className="mt-3 font-display text-[40px] sm:text-[60px] leading-[1.04] font-medium tracking-[-0.035em]">
              {product.name}
            </h1>
            <p className="mt-4 max-w-[46ch] text-lg sm:text-xl leading-relaxed">{product.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {firstLink && (
                <ShowcaseLink
                  link={firstLink}
                  className={`${HERO_LINK} bg-[var(--on-product)] text-[var(--product)] hover:opacity-90 transition-opacity`}
                />
              )}
              {otherLinks.map((link) => (
                <ShowcaseLink
                  key={link.href}
                  link={link}
                  className={`${HERO_LINK} border border-current hover:opacity-80 transition-opacity`}
                />
              ))}
            </div>
            <p className="mt-5 text-[15px]">{product.stageNote}</p>
          </div>
          {heroShot && <Shot shot={heroShot} priority sizes="(max-width: 1024px) 100vw, 50vw" />}
        </div>
      </header>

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
        {row?.is_free && (
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ClaimFreeButton product={{ id: row.id, slug: row.slug }} />
            <p className="text-[15px] text-[var(--text-secondary)]">
              Adds it to your Wefik World account, so you can review it.
            </p>
          </div>
        )}
      </section>

      {row && (
        <ProductReviews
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
