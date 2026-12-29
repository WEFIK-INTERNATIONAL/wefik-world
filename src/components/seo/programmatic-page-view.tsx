import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Frame } from '@/components/layout/frame';
import { toSentenceCase } from '@/lib/sentence-case';
import { ProductCard } from '@/components/marketplace/product-card';
import { ProductData } from '@/lib/data/products';
import { ProgrammaticPageData } from '@/lib/seo/programmatic-data';
import { getPageProducts } from '@/lib/seo/programmatic-pages';

interface ProgrammaticPageViewProps {
  data: ProgrammaticPageData;
  products: ProductData[];
  canonicalUrl: string;
  categoryLabel?: string;
  parentHub?: { label: string; url: string };
}

/* True of every product we list. */
const KEY_FACTS: [string, string][] = [
  ['Maker', 'Every product is built by WEFIK, not third-party sellers'],
  ['Support', 'Directly from the team that wrote it'],
  ['Try first', 'Free products need no payment details'],
];

export function ProgrammaticPageView({
  data,
  products,
  canonicalUrl,
  categoryLabel,
  parentHub = data.parentHub,
}: ProgrammaticPageViewProps) {
  const displayProducts = getPageProducts(data, products);
  const isEmpty = displayProducts.length === 0;

  const title = toSentenceCase(data.h1);
  const chipClass =
    'inline-flex items-center h-9 px-4 rounded-full border border-[var(--rail-strong)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-2)] hover:text-[var(--brand)] transition-colors';
  const fixedChips = [
    { url: '/wordpress-themes', label: 'WordPress themes' },
    { url: '/wordpress-plugins', label: 'WordPress plugins' },
    { url: '/html-templates', label: 'HTML templates' },
    { url: '/bundles', label: 'Bundles' },
    { url: '/pricing', label: 'All-Access membership' },
    { url: '/freebies', label: 'Free downloads' },
  ];
  // Sibling links never duplicate a fixed chip or each other
  const seen = new Set(fixedChips.map((c) => c.url));
  const chips = [...fixedChips];
  for (const sibling of data.siblingLinks ?? []) {
    if (!seen.has(sibling.url)) {
      seen.add(sibling.url);
      chips.push(sibling);
    }
  }

  return (
    <div className="w-full min-h-screen pb-20">
      {/* Header */}
      <header className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-sm text-[var(--text-secondary)] flex-wrap">
            <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            {parentHub ? (
              <>
                <Link href={parentHub.url} className="hover:text-[var(--text-primary)] transition-colors">
                  {parentHub.label}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            ) : categoryLabel ? (
              <>
                <Link href="/marketplace" className="hover:text-[var(--text-primary)] transition-colors">
                  Marketplace
                </Link>
                <span aria-hidden="true">/</span>
              </>
            ) : null}
            <span className="text-[var(--text-primary)] truncate max-w-[40ch]">{title}</span>
          </nav>

          <div className="mt-10 text-center">
            <p className="eyebrow text-[var(--brand)]">{categoryLabel || 'Guide'}</p>
            <h1 className="mt-4 mx-auto max-w-4xl font-display text-[36px] sm:text-[56px] leading-[1.04] font-medium tracking-[-0.035em] text-[var(--text-primary)]">
              {title}
            </h1>
          </div>
          {!isEmpty && data.intro && (
            <p className="mt-8 mx-auto max-w-[68ch] text-[16px] sm:text-[17px] leading-[1.75] text-[var(--text-secondary)]">
              {data.intro}
            </p>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Key facts — only what the license and FAQ pages actually promise */}
        {!isEmpty && <Frame>
          <dl className="cells grid-cols-1 md:grid-cols-3">
            {KEY_FACTS.map(([k, v]) => (
              <div key={k} className="p-5 sm:p-6">
                <dt className="eyebrow text-[var(--text-secondary)]">{k}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-[var(--text-primary)]">{v}</dd>
              </div>
            ))}
          </dl>
        </Frame>}

        {/* Products */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-[28px] sm:text-[36px] leading-[1.05] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
                Products
              </h2>
              <p className="mt-2 text-[15px] text-[var(--text-secondary)]">From our catalog.</p>
            </div>
            <Button asChild variant="outline" className="h-10 px-5 self-start sm:self-auto">
              <Link href="/marketplace">Open the marketplace</Link>
            </Button>
          </div>

          {displayProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <Frame className="cf-tray">
              <div className="cf-card p-10 text-center">
                <p className="text-lg font-medium text-[var(--text-primary)]">Nothing in this collection yet</p>
                <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
                  We publish products here as they are ready. Meanwhile, browse the full catalog or the free downloads.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                  <Button asChild variant="primary" className="h-11 px-6">
                    <Link href="/freebies">Free downloads</Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 px-6">
                    <Link href="/marketplace">All products</Link>
                  </Button>
                </div>
              </div>
            </Frame>
          )}
        </section>

        {/* Related links */}
        <section>
          <h2 className="eyebrow text-[var(--text-secondary)] mb-4">Related</h2>
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <Link key={c.url} href={c.url} className={chipClass}>
                {c.label}
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Frequently Asked Questions Section + FAQPage Schema */}
        {!isEmpty && data.faqs && data.faqs.length > 0 && (
          <section className="max-w-4xl mx-auto w-full">
            <div className="text-center mb-8">
              <p className="eyebrow text-[var(--brand)]">Questions</p>
              <h2 className="mt-3 text-[28px] sm:text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
                Frequently asked questions
              </h2>
            </div>

            <div className="cf-table">
              {data.faqs.map((faq, idx) => (
                <details key={idx} className="group px-5 sm:px-6 py-5">
                  <summary className="flex items-center justify-between gap-6 cursor-pointer list-none text-[16px] font-medium text-[var(--text-primary)]">
                    <span>{faq.q}</span>
                    <span
                      className="shrink-0 w-8 h-8 rounded-full border border-[var(--rail-strong)] flex items-center justify-center text-[var(--text-secondary)] transition-transform duration-200 group-open:rotate-45 group-open:bg-[var(--primary)] group-open:text-[var(--on-primary)] group-open:border-transparent"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-14 text-[15px] leading-relaxed text-[var(--text-secondary)]">{faq.a}</p>
                </details>
              ))}
            </div>

            {/* FAQPage JSON-LD */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: data.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: f.a,
                    },
                  })),
                }),
              }}
            />
          </section>
        )}

        {/* BreadcrumbList JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.wefik.world",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: title,
                  item: canonicalUrl,
                },
              ],
            }),
          }}
        />

        {/* ItemList JSON-LD for products */}
        {!isEmpty && <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: data.h1,
              itemListElement: displayProducts.map((p, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: p.title,
                url: `https://www.wefik.world/products/${p.slug}`,
              })),
            }),
          }}
        />}
      </div>
    </div>
  );
}
