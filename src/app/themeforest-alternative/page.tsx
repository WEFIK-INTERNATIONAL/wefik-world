import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'ThemeForest Alternative: Buy from the Maker',
  description:
    'How WEFIK World differs from ThemeForest: one maker instead of thousands of sellers, prices in rupees, and direct support. Plus what we do not sell.',
  alternates: {
    canonical: 'https://www.wefik.world/themeforest-alternative',
  },
};

export default function ThemeForestAlternativePage() {
  return (
    <div className="w-full min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate mb-6">
          <Link href="/" className="hover:text-ink transition-colors">Home</Link>
          <span>/</span>
          <span className="text-ink font-semibold">ThemeForest Alternative</span>
        </nav>

        {/* Hero */}
        <div className="cf-card p-8 sm:p-12 mb-10">
          <span className="eyebrow text-[var(--brand)]">
            Marketplace Comparison
          </span>
          <h1 className="text-[36px] sm:text-[52px] leading-[1.05] font-medium text-ink tracking-[-0.035em] mt-2 mb-6">
            ThemeForest or WEFIK World: which one fits?
          </h1>
          <p className="text-slate mb-6 font-normal text-[15px] leading-relaxed">
            ThemeForest is a marketplace of independent sellers with a very large choice of themes. WEFIK World is the opposite: a small catalogue where one team makes everything.
          </p>
          <p className="text-slate font-normal text-[15px] leading-relaxed">
            If you need a WordPress theme or a very wide choice of designs, ThemeForest is the better place to look. If you want a finished HTML site for a local business, or plugins and apps from people you can talk to directly, start here.
          </p>
        </div>

        {/* Head-to-Head Comparison Table */}
        <div className="cf-card p-6 sm:p-8 mb-10 overflow-x-auto">
          <h2 className="text-xl font-semibold text-ink mb-6">ThemeForest vs. Wefik.world</h2>

          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-border text-slate uppercase tracking-wider font-semibold">
                <th className="py-3 pr-4">Evaluation Criteria</th>
                <th className="py-3 px-4 text-center">ThemeForest (Envato)</th>
                <th className="py-3 px-4 text-center bg-lime/10 text-deep-green font-semibold rounded-t-xl">
                  Wefik.world
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-ink">
              <tr>
                <td className="py-3.5 pr-4 font-medium">Who makes the products</td>
                <td className="py-3.5 px-4 text-center text-slate">Many independent sellers</td>
                <td className="py-3.5 px-4 text-center bg-lime/10 font-semibold text-deep-green">One team, WEFIK</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-medium">What you will find</td>
                <td className="py-3.5 px-4 text-center text-slate">Mostly website themes and templates</td>
                <td className="py-3.5 px-4 text-center bg-lime/10 font-semibold text-deep-green">Plugins, apps, business tools and HTML templates</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-medium">Size of the catalogue</td>
                <td className="py-3.5 px-4 text-center text-slate">Very large</td>
                <td className="py-3.5 px-4 text-center bg-lime/10 font-semibold text-deep-green">Small</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-medium">Prices</td>
                <td className="py-3.5 px-4 text-center text-slate">US dollars</td>
                <td className="py-3.5 px-4 text-center bg-lime/10 font-semibold text-deep-green">Indian rupees, with UPI</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-medium">Who answers questions</td>
                <td className="py-3.5 px-4 text-center text-slate">The seller of that item</td>
                <td className="py-3.5 px-4 text-center bg-lime/10 font-semibold text-deep-green">The team that built it</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bottom CTA */}
        <div className="accent-panel rounded-[20px] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-[28px] leading-tight font-medium tracking-[-0.02em]">Try it before you buy</h2>
            <p className="mt-2 text-[15px] leading-relaxed opacity-80 max-w-xl">Start with a free product, or browse the marketplace with INR checkout.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/freebies" className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[var(--on-primary)] text-[var(--primary)] text-sm font-semibold hover:opacity-90 transition-opacity">
              Free downloads
            </Link>
            <Link href="/marketplace" className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-[var(--on-primary)]/25 text-[var(--on-primary)] text-sm font-semibold hover:bg-[var(--on-primary)]/5 transition-colors">
              Browse products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
