'use client';

import React, { Suspense, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/marketplace/product-card';
import { ChevronDown, PackageX, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RecentlyViewedShelf } from '@/components/marketplace/recently-viewed-shelf';
import type { ProductData } from '@/lib/data/products';

const PRICE_LABELS: Record<string, string> = { free: 'Free', paid: 'Paid' };

interface MarketplaceViewProps {
  initialProducts: ProductData[];
  upcomingProducts: ProductData[];
}

function isFuzzyMatch(query: string, target: string): boolean {
  const q = query.toLowerCase();
  const t = target.toLowerCase();
  if (t.includes(q)) return true;

  const queryWords = q.split(/\s+/).filter(Boolean);
  return queryWords.some((word) => word.length >= 3 && t.includes(word));
}

/** Reports the address filters. Kept apart so that only this empty piece is left out of the static HTML. */
function SearchParamsSync({ onChange }: { onChange: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onChange(new URLSearchParams(searchParams?.toString()));
  }, [searchParams, onChange]);
  return null;
}

function FilterSelect({ label, value, onChange, children }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-11 appearance-none pl-4 pr-10 bg-[var(--surface)] border border-[var(--rail-strong)] rounded-full text-sm font-medium text-[var(--text-primary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
      >
        {children}
      </select>
      <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] pointer-events-none" aria-hidden="true" />
    </div>
  );
}

export function MarketplaceClientView({ initialProducts, upcomingProducts }: MarketplaceViewProps) {
  const router = useRouter();
  // null until the address has been read: crawlers and first paint get the full, unfiltered list
  const [searchParams, setSearchParams] = useState<URLSearchParams | null>(null);
  const isFallback = searchParams === null;

  const q = isFallback ? '' : searchParams?.get('q')?.trim() || '';
  const category = isFallback ? 'all' : searchParams?.get('category') || 'all';
  const sort = isFallback ? 'featured' : searchParams?.get('sort') || 'featured';
  // Older links used ?type=free
  const priceParam = searchParams?.get('price') || searchParams?.get('type') || '';
  const price = priceParam in PRICE_LABELS ? priceParam : 'all';
  const currentPage = isFallback ? 1 : Math.max(1, parseInt(searchParams?.get('page') || '1', 10));
  const itemsPerPage = 24;

  const [searchInput, setSearchInput] = useState(q);
  const [prevQ, setPrevQ] = useState(q);
  if (q !== prevQ) {
    setPrevQ(q);
    setSearchInput(q);
  }
  const searchRef = useRef<HTMLInputElement>(null);

  const updateUrlParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams?.toString() || '');
      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value === 'all' || (key === 'sort' && value === 'featured')) {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });
      if ('price' in updates) params.delete('type');
      // Reset to page 1 when filters/search change unless page itself is being updated
      if (!('page' in updates)) {
        params.delete('page');
      }
      const qs = params.toString();
      const nextUrl = `/marketplace${qs ? `?${qs}` : ''}`;
      window.history.replaceState(null, '', nextUrl);
    },
    [searchParams]
  );

  // Debounce search input -> URL `q`
  useEffect(() => {
    if (isFallback) return;
    const trimmed = searchInput.trim();
    if (trimmed === q) return;
    const timer = setTimeout(() => {
      updateUrlParams({ q: trimmed || null });
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput, q, isFallback, updateUrlParams]);

  // Categories that hold products, biggest first
  const categories = useMemo(() => {
    const map = new Map<string, { slug: string; label: string; count: number }>();
    for (const { category: c } of initialProducts) {
      if (!c?.slug || !c.name) continue;
      const entry = map.get(c.slug) ?? { slug: c.slug, label: c.name, count: 0 };
      entry.count += 1;
      map.set(c.slug, entry);
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [initialProducts]);
  const hasRatings = initialProducts.some((p) => p.rating_count > 0);

  // Strict filtering
  const qLower = q.toLowerCase();
  let filtered = initialProducts.filter((p) => {
    if (qLower) {
      const titleMatch = (p.title || '').toLowerCase().includes(qLower);
      const taglineMatch = (p.tagline || '').toLowerCase().includes(qLower);
      const techMatch =
        Array.isArray(p.tech_stack) &&
        p.tech_stack.some((t) => typeof t === 'string' && t.toLowerCase().includes(qLower));
      if (!titleMatch && !taglineMatch && !techMatch) {
        return false;
      }
    }

    if (category !== 'all' && p.category?.slug !== category) {
      return false;
    }

    if (price === 'free' && !p.is_free) return false;
    if (price === 'paid' && (p.is_free || p.price_label)) return false;

    return true;
  });

  // Typo-tolerance fallback
  let isTypoFallback = false;
  if (filtered.length === 0 && qLower) {
    const fuzzyCandidates = initialProducts.filter((p) => {
      const titleFuzzy = isFuzzyMatch(qLower, p.title || '');
      const taglineFuzzy = isFuzzyMatch(qLower, p.tagline || '');
      const descFuzzy = isFuzzyMatch(qLower, p.description || '');
      const techFuzzy =
        Array.isArray(p.tech_stack) && p.tech_stack.some((t) => isFuzzyMatch(qLower, t));
      return titleFuzzy || taglineFuzzy || descFuzzy || techFuzzy;
    });

    if (fuzzyCandidates.length > 0) {
      filtered = fuzzyCandidates;
      isTypoFallback = true;
    }
  }

  // Sort products
  filtered = [...filtered].sort((a, b) => {
    if (sort === 'price-low') return a.price_inr - b.price_inr;
    if (sort === 'price-high') return b.price_inr - a.price_inr;
    if (sort === 'rating') return b.rating_avg - a.rating_avg;
    if (a.is_featured && !b.is_featured) return -1;
    if (!a.is_featured && b.is_featured) return 1;
    return 0;
  });

  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedProducts = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Active filters list for chips & count badge
  const activeFilters: { key: string; label: string }[] = [];
  if (q) activeFilters.push({ key: 'q', label: `“${q}”` });
  if (category !== 'all') {
    activeFilters.push({ key: 'category', label: categories.find((c) => c.slug === category)?.label || category });
  }
  if (price !== 'all') activeFilters.push({ key: 'price', label: PRICE_LABELS[price] });

  const clearAllFilters = () => {
    setSearchInput('');
    router.replace('/marketplace', { scroll: false });
  };

  const count = initialProducts.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[calc(var(--header-height)+1.5rem)] pb-16">
      <Suspense fallback={null}>
        <SearchParamsSync onChange={setSearchParams} />
      </Suspense>
      {/* Page Heading */}
      <header className="mb-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-2">
          <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)] font-semibold">Marketplace</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
          Marketplace
        </h1>

        <p className="text-base text-[var(--text-secondary)] mt-2 max-w-2xl text-pretty">
          {count} {count === 1 ? 'product' : 'products'} available.{' '}
          <Link
            href="/license"
            className="underline underline-offset-4 text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors"
          >
            Licence details
          </Link>
        </p>
      </header>

      <section aria-label="Search and filters" className="mb-8">
        <div className="flex flex-col md:flex-row gap-3 md:items-center">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              updateUrlParams({ q: searchInput.trim() || null });
            }}
            className="relative flex-1"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] pointer-events-none" aria-hidden="true" />
            <input
              id="marketplace-search"
              ref={searchRef}
              type="search"
              name="q"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  if (searchInput) {
                    e.preventDefault();
                    setSearchInput('');
                    updateUrlParams({ q: null });
                  } else {
                    searchRef.current?.blur();
                  }
                }
              }}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full h-11 pl-10 pr-10 bg-[var(--surface)] border border-[var(--rail-strong)] rounded-full text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  updateUrlParams({ q: null });
                  searchRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          <div className="grid grid-cols-2 gap-3 md:flex">
            <FilterSelect label="Price" value={price} onChange={(value) => updateUrlParams({ price: value })}>
              <option value="all">Any price</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </FilterSelect>
            <FilterSelect label="Sort by" value={sort} onChange={(value) => updateUrlParams({ sort: value })}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              {hasRatings && <option value="rating">Highest rated</option>}
            </FilterSelect>
          </div>
        </div>

        {categories.length > 1 && (
          <div
            role="group"
            aria-label="Category"
            className="mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-6 overflow-x-auto border-b border-[var(--border)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[{ slug: 'all', label: 'All', count }, ...categories].map((cat) => {
              const isActive = category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => updateUrlParams({ category: cat.slug })}
                  className={`shrink-0 -mb-px h-11 inline-flex items-center gap-1.5 border-b-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--brand)] ${
                    isActive
                      ? 'border-[var(--brand)] text-[var(--text-primary)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat.label}
                  <span className="text-xs font-normal tabular-nums text-[var(--text-secondary)]">{cat.count}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Typo-Tolerance Notice */}
      {isTypoFallback && (
        <div className="cf-card p-3 mb-6 text-sm text-[var(--text-primary)] flex items-center justify-between">
          <span>
            No exact matches for &quot;<strong>{q}</strong>&quot;. Showing closest matches:
          </span>
          <button
            type="button"
            onClick={clearAllFilters}
            className="underline font-semibold ml-2 text-[var(--brand)] cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Removable Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm text-[var(--text-secondary)] mr-1">
            {totalItems} {totalItems === 1 ? 'result' : 'results'}
          </span>
          {activeFilters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                if (f.key === 'q') setSearchInput('');
                updateUrlParams({ [f.key]: null });
              }}
              aria-label={`Remove ${f.label}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text-primary)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
            >
              <span>{f.label}</span>
              <X className="w-3.5 h-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-sm font-semibold text-[var(--brand)] hover:underline ml-1 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Products Grid */}
      {paginatedProducts.length === 0 ? (
        <div className="cf-card p-12 sm:p-16 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--brand)] mx-auto">
            <PackageX className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              {q ? `No products found for "${q}"` : 'No products found'}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-md mx-auto">
              {q || activeFilters.length > 0
                ? 'Try adjusting your search or clearing the active filters.'
                : 'No products are published yet.'}
            </p>
          </div>

          {activeFilters.length > 0 && (
            <div className="pt-1">
              <Button type="button" variant="outline" onClick={clearAllFilters} className="text-sm h-10 rounded-xl">
                Clear filters
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              slug={product.slug}
              tagline={product.tagline}
              price_inr={product.price_inr}
              is_free={product.is_free}
              is_featured={product.is_featured}
              is_bundle={product.is_bundle}
              thumbnail_url={product.thumbnail_url}
              category={product.category}
              rating_avg={product.rating_avg}
              rating_count={product.rating_count}
              tech_stack={product.tech_stack}
              logo_url={product.logo_url}
              price_label={product.price_label}
              footer_label={product.footer_label}
              action_label={product.action_label}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            const isCurrent = pageNum === currentPage;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => updateUrlParams({ page: String(pageNum) })}
                aria-current={isCurrent ? 'page' : undefined}
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)]'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </nav>
      )}

      {activeFilters.length === 0 && currentPage === totalPages && (
        <section aria-labelledby="upcoming-heading" className="mt-20">
          <h2 id="upcoming-heading" className="heading-2 text-[var(--text-primary)]">
            In progress
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Not available yet. Each page says how far along it is.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>
      )}

      <RecentlyViewedShelf />
    </div>
  );
}
