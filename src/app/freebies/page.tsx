import React from 'react';
import { getProducts } from '@/lib/data/products';
import { FreebieClaimCard } from '@/components/marketplace/freebie-claim-card';
import { FreebieMagnetKit } from '@/components/freebies/freebie-magnet-kit';
import { ProductCard } from '@/components/marketplace/product-card';
import { isStoreDelivered } from '@/lib/data/catalog-products';
import { PageHeader } from '@/components/layout/page-header';
import { Frame } from '@/components/layout/frame';

export const revalidate = 3600;

export const metadata = {
  title: 'Free Plugins, Apps & Browser Extensions',
  description:
    'Free products made by WEFIK: WordPress plugins, a code snippet extension, an AI video clipper and learning games. No payment details needed.',
  alternates: {
    canonical: 'https://www.wefik.world/freebies',
  },
};

export default async function FreebiesPage() {
  const allProducts = await getProducts();
  const freebies = allProducts.filter((p) => p.is_free);

  return (
    <>
    <PageHeader
      kicker={`Free downloads · ${freebies.length} available`}
      title={<>Free tools. <span className="marker">No card needed.</span></>}
      lead="Install it, download it or open it in your browser. Each card says which."
    />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 space-y-20">
      {/* Freebies Grid */}
      {freebies.length === 0 ? (
        <div className="p-12 text-center rounded-[var(--radius-2xl)] border border-dashed border-[var(--border-strong)] bg-[var(--surface)]">
          <p className="text-[var(--text-secondary)]">No free products are available right now. Check back soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {freebies.map((product) =>
            isStoreDelivered(product) && !product.demo_url ? (
              <FreebieClaimCard key={product.id} product={product} />
            ) : (
              <ProductCard key={product.id} {...product} />
            )
          )}
        </div>
      )}

      {/* Longer explanation (kept for search), now below the products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow text-[var(--brand)]">Why free</p>
          <h2 className="mt-3 font-display text-[34px] sm:text-[40px] leading-[1.05] font-medium tracking-[-0.035em] text-[var(--text-primary)]">
            Not a cut-down trial.
          </h2>
        </div>
        <div className="lg:col-span-8 space-y-4 text-[17px] leading-relaxed text-[var(--text-secondary)]">
          <p>
            Free products are built to the same standards as our paid ones: no disabled features and no nagging
            upsells. They are written and supported in-house by the team at{' '}
            <a href="https://wefik.in" target="_blank" rel="noreferrer" className="text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--brand)]">
              Wefik Agency
            </a>
            .
          </p>
          <p>
            Each product keeps its own license, shown on its page. The plugins are open source under the GPL, and the
            free website template can be used on as many sites as you like, client work included.
          </p>
        </div>
      </div>

      {/* How it Works */}
      <Frame>
      <ol className="cells grid-cols-1 md:grid-cols-3">
        {[
          { n: '01', t: 'Pick one', d: 'Every page shows real screenshots and says what the product runs on.' },
          { n: '02', t: 'Follow three steps', d: 'Each product lists how to install, download or open it. No account needed.' },
          { n: '03', t: 'Use it for real work', d: 'Personal or client projects. Write to us if something does not work.' },
        ].map((step) => (
          <li key={step.n} className="p-8 sm:p-10">
            <span className="font-mono text-sm text-[var(--text-secondary)]">{step.n}</span>
            <h3 className="mt-10 text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">{step.t}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{step.d}</p>
          </li>
        ))}
      </ol>
      </Frame>

      {/* Freebie Magnet & Share Kit per Section 10 */}
      <FreebieMagnetKit />
    </div>
    </>
  );
}
