import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, JetBrains_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { BRAND_HEX } from "@/lib/brand";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { CompareProvider } from "@/lib/compare-context";
import { Header } from "@/components/layout/header";
import { SiteRails } from "@/components/layout/site-rails";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { TransitionProvider } from "@/components/transitions/transition-provider";
import dynamic from 'next/dynamic';
import { Toaster } from "sonner";
import "./globals.css";

/* ── Below-fold components: lazy-loaded to cut initial JS bundle ── */
const Footer = dynamic(
  () => import('@/components/layout/footer').then((m) => m.Footer)
);
const BackToTop = dynamic(
  () => import('@/components/ui/back-to-top').then((m) => m.BackToTop)
);
const CartDrawer = dynamic(
  () => import('@/components/checkout/cart-drawer').then((m) => m.CartDrawer)
);
const CompareDock = dynamic(
  () => import('@/components/marketplace/compare-dock').then((m) => m.CompareDock)
);
const CompareModal = dynamic(
  () => import('@/components/marketplace/compare-modal').then((m) => m.CompareModal)
);
const CookieConsent = dynamic(
  () => import('@/components/trust/cookie-consent').then((m) => m.CookieConsent)
);
const TawkToChat = dynamic(
  () => import('@/components/trust/tawkto-chat').then((m) => m.TawkToChat)
);
const UnboxingPreloader = dynamic(
  () => import('@/components/preloader/unboxing-preloader').then((m) => m.UnboxingPreloader)
);
const CommandPalette = dynamic(
  () => import('@/components/search/command-palette').then((m) => m.CommandPalette)
);

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: BRAND_HEX.cream },
    { media: "(prefers-color-scheme: dark)", color: BRAND_HEX.night },
  ],
};

export const metadata: Metadata = {
  // Icons and the manifest come from favicon.ico, icon.svg, apple-icon.png and manifest.ts in this folder
  applicationName: "WEFIK World",
  appleWebApp: { title: "WEFIK World", statusBarStyle: "default" },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://www.wefik.world"),
  // No canonical here: every page would inherit the home page's and drop out of search.
  title: {
    default: "WordPress Plugins, Apps & Developer Tools | WEFIK World",
    template: "%s | WEFIK World",
  },
  description:
      "WordPress plugins, browser extensions, desktop apps and business tools, built and supported by the WEFIK team. Many are free to use today.",
  authors: [{ name: "Wefik", url: "https://wefik.in" }],
  creator: "Wefik",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "WordPress Plugins, Apps & Developer Tools | WEFIK World",
    description:
      "WordPress plugins, browser extensions, desktop apps and business tools, built and supported by the WEFIK team. Many are free to use today.",
    siteName: "WEFIK World",
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Plugins, Apps & Developer Tools | WEFIK World",
    description:
      "WordPress plugins, browser extensions, desktop apps and business tools, built and supported by the WEFIK team. Many are free to use today.",
    creator: "@wefikindia",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION || process.env.NEXT_PUBLIC_BING_VERIFICATION
    ? {
        verification: {
          ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
            ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
            : {}),
          ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
            ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } }
            : {}),
        },
      }
    : {}),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.wefik.in/#organization',
  name: 'WEFIK',
  url: 'https://www.wefik.in/',
  logo: 'https://www.wefik.world/icons/icon-512.png',
  description:
    'WEFIK is a digital agency and product studio in Kolkata, India. It builds websites and software for clients and publishes its own products on WEFIK World.',
  telephone: '+91 96096 53522',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '111 A, Dr. G.S. Bose Road',
    addressLocality: 'Kolkata',
    postalCode: '700039',
    addressCountry: 'IN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91 96096 53522',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    },
  ],
  sameAs: [
    'https://www.wefik.world',
    'https://x.com/wefikindia',
    'https://github.com/WEFIK-INTERNATIONAL',
    'https://www.linkedin.com/company/wefik/',
    'https://www.instagram.com/wefik.in/',
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.wefik.world/#website',
  name: 'WEFIK World',
  alternateName: ['Wefik World', 'wefik.world'],
  url: 'https://www.wefik.world',
  description:
    'The marketplace for every product built by WEFIK: WordPress plugins, browser extensions, desktop apps and business tools.',
  publisher: {
    '@id': 'https://www.wefik.in/#organization',
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://www.wefik.world/marketplace?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${monoFont.variable} font-sans h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        {/* Anti-flash theme & preloader skip flag before paint */}
        <Script
          id="theme-and-preloader-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var s=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&s)){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}if(sessionStorage.getItem('wfk_intro_seen')==='true'){document.documentElement.setAttribute('data-preloader','skip');}}catch(e){}})();`,
          }}
        />
        {/* Google tag (gtag.js) — lazyOnload so analytics never competes with LCP */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-CM63W67CQY"
        />
        <Script
          id="gtag-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                personalization_storage: 'denied',
                functionality_storage: 'denied',
                wait_for_update: 500
              });
              gtag('js', new Date());
              gtag('config', 'G-CM63W67CQY');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="relative isolate min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <PostHogProvider>
            <CartProvider>
              <WishlistProvider>
                <CompareProvider>
                  <SmoothScrollProvider>
                    <TransitionProvider>
                      <SiteRails />
                      <UnboxingPreloader />
                      <CommandPalette />
                      <Header />
                      <CartDrawer />
                      <main className="flex-1">{children}</main>
                      <CompareDock />
                      <CompareModal />
                      <CookieConsent />
                      <TawkToChat />
                      <Footer />
                      <BackToTop />
                      <Toaster
                        position="bottom-right"
                        toastOptions={{
                          style: {
                            background: "var(--surface)",
                            color: "var(--text)",
                            border: "1px solid var(--border)",
                            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.4)",
                            maxWidth: "360px",
                          },
                          className: "font-sans text-xs",
                        }}
                      />
                      <SpeedInsights />
                    </TransitionProvider>
                  </SmoothScrollProvider>
                </CompareProvider>
              </WishlistProvider>
            </CartProvider>
          </PostHogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
