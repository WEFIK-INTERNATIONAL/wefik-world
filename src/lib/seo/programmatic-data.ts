/**
 * Landing pages by category, use case and alternative.
 *
 * A page is shown in full, indexed and listed in the sitemap only while a real
 * product matches it (see programmatic-pages.ts). Until then it keeps its
 * address, says it is empty and stays out of search. Write `intro`, `faqs`
 * and `metaDescription` when the product exists, from facts about that product.
 */

export interface ProgrammaticPageData {
  slug: string;
  title: string;
  h1: string;
  metaDescription?: string;
  intro?: string;
  faqs?: { q: string; a: string }[];
  parentHub?: { label: string; url: string };
  siblingLinks?: { label: string; url: string }[];
  targetCategory?: string;
  priceFilterMax?: number;
  freeOnly?: boolean;
  /** Products this page is about. Needed for any page narrower than its whole category. */
  productSlugs?: string[];
}

// 1. Category hubs
export const CATEGORY_HUBS: Record<string, ProgrammaticPageData> = {
  "wordpress-themes": {
    slug: 'wordpress-themes',
    title: 'WordPress Themes',
    h1: 'WordPress themes',
    siblingLinks: [
      {
        label: 'WordPress Plugins',
        url: '/wordpress-plugins',
      },
      {
        label: 'HTML Templates',
        url: '/html-templates',
      },
      {
        label: 'ThemeForest Alternative',
        url: '/themeforest-alternative',
      }
    ],
    targetCategory: 'wordpress-themes',
  },
  "wordpress-plugins": {
    slug: 'wordpress-plugins',
    title: 'WordPress Plugins for Security & File Management',
    h1: 'WordPress plugins that undo their own mistakes',
    siblingLinks: [
      {
        label: 'WordPress Themes',
        url: '/wordpress-themes',
      },
      {
        label: 'HTML Templates',
        url: '/html-templates',
      },
      {
        label: 'Essential Plugins for Agencies',
        url: '/collections/essential-wordpress-plugins-for-agencies',
      }
    ],
    targetCategory: 'plugins',
    metaDescription: 'Two free WordPress plugins by WEFIK: Site Checkup audits and hardens security, and Mimic Manager edits files with automatic undo.',
    intro: 'We look after WordPress sites for clients, and the worst moments come from small changes: one bad line in a PHP file, one server rule that locks everybody out. Our plugins show the change first, test it on the live site and put things back when it goes wrong.',
    faqs: [
      {
        q: 'Do the plugins cost anything?',
        a: 'No. Site Checkup is free on WordPress.org and Mimic Manager is free from its own site. Both are published under the GPL.',
      },
      {
        q: 'Which WordPress versions do they need?',
        a: 'Site Checkup needs WordPress 5.8 or newer and PHP 7.4 or newer. Mimic Manager needs WordPress 6.4 or newer.',
      },
      {
        q: 'What happens if a change breaks my site?',
        a: 'Both plugins test their own changes. Site Checkup rolls a server change back if the site stops responding, and Mimic Manager restores the old file if a PHP edit causes a fatal error.',
      }
    ],
  },
  "html-templates": {
    slug: 'html-templates',
    title: 'HTML Website Templates for Local Business',
    h1: 'HTML website templates for real businesses',
    metaDescription:
      'HTML website templates for gyms, schools, clinics and cafes. Plain HTML, CSS and JavaScript, with a live preview of every page and one free template.',
    intro:
      'Each template is built for one kind of business, because a gym and a clinic need different things on the first screen. Preview every page, then change the text, colours and photos. No framework and no monthly fee.',
    faqs: [
      {
        q: 'What do I need to use a template?',
        a: 'A code editor and any web host. The templates are plain HTML, CSS and JavaScript, so there is nothing to install or build.',
      },
      {
        q: 'Do the contact forms work?',
        a: 'Yes. They open the visitor’s email app with the message filled in, or send to a form service or your own server if you add its address.',
      },
      {
        q: 'Are photos included?',
        a: 'No. The templates use drawings as placeholders, and the README shows where to put your own photos.',
      },
      {
        q: 'Can I use a template for a client?',
        a: 'Yes. A single-site license covers one live website, yours or a client’s. An unlimited-site license covers any number.',
      },
    ],
    siblingLinks: [
      {
        label: 'WordPress Themes',
        url: '/wordpress-themes',
      },
      {
        label: 'Code Snippets',
        url: '/code-snippets',
      },
      {
        label: 'Fastest Landing Pages',
        url: '/collections/fastest-html-landing-page-templates',
      }
    ],
    targetCategory: 'html-templates',
  },
  "code-snippets": {
    slug: 'code-snippets',
    title: 'Code Snippets & Starters',
    h1: 'Code snippets & starters',
    siblingLinks: [
      {
        label: 'WordPress Plugins',
        url: '/wordpress-plugins',
      },
      {
        label: 'HTML Templates',
        url: '/html-templates',
      },
      {
        label: 'Free Code Snippets',
        url: '/free/code-snippets',
      }
    ],
    targetCategory: 'snippets',
  }
};

// 2. Use-case pages
export const USE_CASE_PAGES: Record<string, ProgrammaticPageData> = {
  "wordpress-themes-for-agencies": {
    slug: 'for-agencies',
    title: 'Agency WordPress Themes',
    h1: 'Agency WordPress Themes',
    targetCategory: 'wordpress-themes',
  },
  "wordpress-themes-for-restaurants": {
    slug: 'for-restaurants',
    title: 'Restaurant WordPress Themes Under ₹1000',
    h1: 'Restaurant WordPress Themes Under ₹1000',
    targetCategory: 'wordpress-themes',
  },
  "wordpress-themes-for-portfolios": {
    slug: 'for-portfolios',
    title: 'Portfolio WordPress Themes for Freelancers',
    h1: 'Portfolio WordPress Themes for Freelancers',
    targetCategory: 'wordpress-themes',
  },
  "wordpress-themes-for-ecommerce": {
    slug: 'for-ecommerce',
    title: 'Lightweight E-Commerce WordPress Themes',
    h1: 'Lightweight E-Commerce WordPress Themes',
    targetCategory: 'wordpress-themes',
  },
  "wordpress-plugins-for-security": {
    slug: 'for-security',
    title: 'WordPress Security Audit Plugin',
    h1: 'A WordPress security audit you can act on',
    targetCategory: 'plugins',
    productSlugs: [
      "site-checkup",
    ],
    metaDescription: 'Audit WordPress security with 65 checks, preview each fix, undo it if needed and print a client-ready report. Free on WordPress.org.',
    intro: 'Site Checkup turns the security checklist agencies keep in a spreadsheet into something WordPress runs for you. It finds the weak spots, shows the exact change that fixes each one, and prints a report you can hand to a client.',
    faqs: [
      {
        q: 'What does Site Checkup look at?',
        a: 'It runs 65 checks, including WordPress and PHP versions, administrator accounts, file permissions, exposed files, security headers and WordPress core file integrity.',
      },
      {
        q: 'Can I see a change before it is made?',
        a: 'Yes. Each server file change is shown before it is written, checked against the live site and can be undone. The exception is rotating the security keys, which cannot be reversed.',
      },
      {
        q: 'Does it replace a firewall or a backup plugin?',
        a: 'No. It is made to sit next to them. It covers configuration, login protection and reporting.',
      },
      {
        q: 'Does it send data to other services?',
        a: 'Only to services you switch on yourself, such as Patchstack, WPScan or NIST NVD for known vulnerabilities. Each one is off by default.',
      }
    ],
  },
  "wordpress-plugins-for-speed": {
    slug: 'for-speed',
    title: 'WordPress Speed & Core Web Vitals Plugins',
    h1: 'WordPress Speed & Core Web Vitals Plugins',
    targetCategory: 'plugins',
  },
  "wordpress-plugins-for-lead-gen": {
    slug: 'for-lead-gen',
    title: 'Lead Generation WordPress Plugins',
    h1: 'Lead Generation WordPress Plugins',
    targetCategory: 'plugins',
  },
  "wordpress-plugins-for-seo": {
    slug: 'for-seo',
    title: 'Clean SEO & Schema Plugins for WordPress',
    h1: 'Clean SEO & Schema Plugins for WordPress',
    targetCategory: 'plugins',
  },
  "html-templates-for-agencies": {
    slug: 'for-agencies',
    title: 'Agency HTML Website Templates',
    h1: 'Agency HTML Website Templates',
    targetCategory: 'html-templates',
  },
  "html-templates-for-saas": {
    slug: 'for-saas',
    title: 'SaaS Landing Page HTML Templates',
    h1: 'SaaS Landing Page HTML Templates',
    targetCategory: 'html-templates',
  },
  "html-templates-for-portfolios": {
    slug: 'for-portfolios',
    title: 'Developer Portfolio HTML Templates',
    h1: 'Developer Portfolio HTML Templates',
    targetCategory: 'html-templates',
  },
  "html-templates-for-dashboards": {
    slug: 'for-dashboards',
    title: 'Admin Dashboard HTML Templates',
    h1: 'Admin Dashboard HTML Templates',
    targetCategory: 'html-templates',
  }
};

// 3. Alternatives to other products
export const ALTERNATIVES_PAGES: Record<string, ProgrammaticPageData> = {
  elementor: {
    slug: 'elementor',
    title: 'Elementor Alternatives',
    h1: 'Elementor Alternatives',
    targetCategory: 'wordpress-themes',
  },
  astra: {
    slug: 'astra',
    title: 'Astra Theme Alternatives',
    h1: 'Astra Theme Alternatives',
    targetCategory: 'wordpress-themes',
  },
  yoast: {
    slug: 'yoast',
    title: 'Yoast SEO Alternatives',
    h1: 'Yoast SEO Alternatives',
    targetCategory: 'plugins',
  },
  wpforms: {
    slug: 'wpforms',
    title: 'WPForms Alternatives',
    h1: 'WPForms Alternatives',
    targetCategory: 'plugins',
  },
  divi: {
    slug: 'divi',
    title: 'Divi Alternatives',
    h1: 'Divi Alternatives',
    targetCategory: 'wordpress-themes',
  },
  "slider-revolution": {
    slug: 'slider-revolution',
    title: 'Slider Revolution Alternatives',
    h1: 'Slider Revolution Alternatives',
    targetCategory: 'plugins',
  },
  "woocommerce-extensions": {
    slug: 'woocommerce-extensions',
    title: 'WooCommerce Add-On Alternatives',
    h1: 'WooCommerce Add-On Alternatives',
    targetCategory: 'plugins',
  },
  "tailwind-ui": {
    slug: 'tailwind-ui',
    title: 'Tailwind UI Alternatives',
    h1: 'Tailwind UI Alternatives',
    targetCategory: 'html-templates',
  },
  "envato-elements": {
    slug: 'envato-elements',
    title: 'Envato Elements Alternatives',
    h1: 'Envato Elements Alternatives',
    targetCategory: 'wordpress-themes',
  }
};

// 4. Free hubs
export const FREE_HUBS: Record<string, ProgrammaticPageData> = {
  "free-wordpress-themes": {
    slug: 'wordpress-themes',
    title: 'Free WordPress Themes',
    h1: 'Free WordPress Themes',
    targetCategory: 'wordpress-themes',
    freeOnly: true,
  },
  "free-wordpress-plugins": {
    slug: 'wordpress-plugins',
    title: 'Free WordPress Plugins by WEFIK',
    h1: 'Free WordPress plugins',
    targetCategory: 'plugins',
    freeOnly: true,
    metaDescription: 'Free, GPL-licensed WordPress plugins made by WEFIK for security audits and file management. No trial and no payment details.',
    intro: 'These are complete plugins, not trials. Install them, read the code and use them on client sites. Both are published under the GPL.',
    faqs: [
      {
        q: 'Do the plugins cost anything?',
        a: 'No. Site Checkup is free on WordPress.org and Mimic Manager is free from its own site. Both are published under the GPL.',
      },
      {
        q: 'Which WordPress versions do they need?',
        a: 'Site Checkup needs WordPress 5.8 or newer and PHP 7.4 or newer. Mimic Manager needs WordPress 6.4 or newer.',
      }
    ],
  },
  "free-html-templates": {
    slug: 'html-templates',
    title: 'Free HTML Website Template for Cafes',
    h1: 'Free HTML website template',
    metaDescription:
      'Download Crumb, a free one-page HTML website template for cafes and bakeries, with a menu, opening hours and a booking form. No sign-up needed.',
    intro:
      'Crumb is a complete one-page site for a cafe or bakery. It is free for personal and commercial websites, with no sign-up and no link back required.',
    targetCategory: 'html-templates',
    freeOnly: true,
  },
  "free-code-snippets": {
    slug: 'code-snippets',
    title: 'Free Code Snippets',
    h1: 'Free Code Snippets',
    targetCategory: 'snippets',
    freeOnly: true,
  }
};

// 5. Collections
export const COLLECTIONS_PAGES: Record<string, ProgrammaticPageData> = {
  "best-wordpress-themes-under-1000": {
    slug: 'best-wordpress-themes-under-1000',
    title: 'WordPress Themes Under ₹1000',
    h1: 'WordPress themes under ₹1000',
    targetCategory: 'wordpress-themes',
    priceFilterMax: 100000,
  },
  "fastest-html-landing-page-templates": {
    slug: 'fastest-html-landing-page-templates',
    title: 'HTML Landing Page Templates',
    h1: 'HTML landing page templates',
    targetCategory: 'html-templates',
  },
  "essential-wordpress-plugins-for-agencies": {
    slug: 'essential-wordpress-plugins-for-agencies',
    title: 'WordPress Plugins for Agencies',
    h1: 'WordPress plugins for agencies',
    targetCategory: 'plugins',
    productSlugs: [
      "site-checkup",
      "mimic-manager",
    ],
    metaDescription: 'The two WordPress plugins WEFIK makes for agencies: Site Checkup for security audits and client reports, Mimic Manager for safe file edits.',
    intro: 'When you look after many client sites you need two things: proof that each one is configured safely, and a way to fix files without fear. Site Checkup covers the first and Mimic Manager the second.',
    faqs: [
      {
        q: 'Do the plugins cost anything?',
        a: 'No. Site Checkup is free on WordPress.org and Mimic Manager is free from its own site. Both are published under the GPL.',
      },
      {
        q: 'Which WordPress versions do they need?',
        a: 'Site Checkup needs WordPress 5.8 or newer and PHP 7.4 or newer. Mimic Manager needs WordPress 6.4 or newer.',
      },
      {
        q: 'What happens if a change breaks my site?',
        a: 'Both plugins test their own changes. Site Checkup rolls a server change back if the site stops responding, and Mimic Manager restores the old file if a PHP edit causes a fatal error.',
      }
    ],
  },
  "responsive-bootstrap-admin-templates": {
    slug: 'responsive-bootstrap-admin-templates',
    title: 'Responsive Bootstrap Admin Templates',
    h1: 'Responsive Bootstrap Admin Templates',
    targetCategory: 'html-templates',
  },
  "minimalist-developer-portfolio-templates": {
    slug: 'minimalist-developer-portfolio-templates',
    title: 'Minimalist Developer Portfolio Templates',
    h1: 'Minimalist Developer Portfolio Templates',
    targetCategory: 'html-templates',
  },
  "all-access-bundle-deals-2026": {
    slug: 'all-access-bundle-deals-2026',
    title: 'Bundle Deals',
    h1: 'Bundle deals',
    targetCategory: 'bundles',
  }
};

// 7. Educational Glossary Terms (20)
export const GLOSSARY_TERMS: Record<string, {
  term: string;
  slug: string;
  primaryKeyword: string;
  definition: string;
  deepDive: string;
  codeExample?: string;
  relatedCategory: string;
  faqs: { q: string; a: string }[];
}> = {
  'what-is-a-wordpress-child-theme': {
    term: 'WordPress Child Theme',
    slug: 'what-is-a-wordpress-child-theme',
    primaryKeyword: 'what is a wordpress child theme',
    definition: 'A WordPress child theme is a theme that inherits the functionality, styling, and templates of another theme (the parent theme), allowing developers to modify or add functionality without losing custom changes when the parent theme updates.',
    deepDive: 'When modifying WordPress themes, editing core parent files directly is a major technical mistake: the moment the parent theme receives an update, all direct code edits are permanently overwritten. A child theme keeps custom CSS in its own style.css and custom PHP in functions.php, ensuring parent updates never overwrite your custom work.',
    codeExample: `/*
 Theme Name:   Wefik Starter Child
 Theme URI:    https://www.wefik.world/wordpress-themes
 Description:  Example child theme
 Author:       Wefik Agency
 Template:     wefik-starter
 Version:      1.0.0
*/`,
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'When should I create a child theme?', a: 'Create a child theme whenever you need to add custom PHP functions or override template hierarchy files of a parent theme.' },
      { q: 'Does a child theme slow down WordPress?', a: 'No, WordPress naturally loads the child theme stylesheet and parent stylesheet with negligible execution overhead.' },
    ],
  },
  'what-is-gpl-license-wordpress': {
    term: 'GPL License (WordPress)',
    slug: 'what-is-gpl-license-wordpress',
    primaryKeyword: 'what is gpl license wordpress',
    definition: 'The GNU General Public License (GPL) is a free software license ensuring end users have the freedom to run, study, share, and modify the software. Because WordPress core is GPL, all derivative PHP code in themes and plugins must also be GPL compatible.',
    deepDive: 'The GPL license protects developer freedom and code transparency across the WordPress ecosystem. Commercial marketplaces can sell themes under split-licensing models where the PHP code is GPL, while bespoke design assets, photography, and proprietary CSS remain protected under commercial marketplace terms.',
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'Can GPL themes be sold commercially?', a: 'Yes, GPL explicitly permits charging for distribution, ongoing updates, and customer support.' },
      { q: 'Can I modify GPL software freely?', a: 'Yes, freedom to modify source code is a foundational pillar of the GPL license.' },
    ],
  },
  'wordpress-theme-vs-template': {
    term: 'WordPress Theme vs Template',
    slug: 'wordpress-theme-vs-template',
    primaryKeyword: 'wordpress theme vs template',
    definition: 'A WordPress theme dictates the comprehensive design, structure, and styling of an entire website, whereas a template is an individual layout file (like single.php or page.php) that governs how a specific page or post type renders.',
    deepDive: 'Newcomers frequently conflate themes and templates. A theme is a complete bundle containing style.css, functions.php, template parts, block patterns, and assets. A template is simply a single file within that theme designed to render a specific view, such as a 404 error page or an archive index.',
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'Can a single WordPress theme contain multiple page templates?', a: 'Yes, modern themes typically include dozens of templates for full-width pages, portfolios, archives, and blog posts.' },
    ],
  },
  'what-is-headless-wordpress': {
    term: 'Headless WordPress',
    slug: 'what-is-headless-wordpress',
    primaryKeyword: 'what is headless wordpress',
    definition: 'Headless WordPress is an architectural decoupling where WordPress is used solely as a backend Content Management System (CMS) via its REST API or GraphQL, while a modern frontend framework like Next.js renders the user interface.',
    deepDive: 'By decoupling the frontend presentation layer from the PHP backend, developers achieve enterprise-grade security, instant global edge caching via CDNs, and lightning-fast page transitions using React or Next.js, while retaining WordPress\'s beloved post editor for non-technical content creators.',
    codeExample: `// Fetching headless WordPress posts in Next.js
const res = await fetch('https://cms.wefik.world/wp-json/wp/v2/posts');
const posts = await res.json();`,
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'Is headless WordPress faster than traditional WordPress?', a: 'Yes, static frontend pre-rendering on platforms like Vercel eliminates PHP server rendering delays.' },
      { q: 'Do traditional plugins work in headless mode?', a: 'Plugins that generate frontend HTML (like sliders) require custom frontend API integration.' },
    ],
  },
  'what-is-a-wordpress-hook': {
    term: 'WordPress Hook (Actions & Filters)',
    slug: 'what-is-a-wordpress-hook',
    primaryKeyword: 'what is a wordpress hook',
    definition: 'A WordPress hook is an event-driven mechanism that allows developers to run custom code (actions) or modify data before it is rendered or saved (filters) without altering the original core codebase.',
    deepDive: 'Hooks form the foundation of all WordPress plugin and theme extensibility. An Action Hook (`add_action`) executes custom logic when a specific event triggers (e.g., when a post is published). A Filter Hook (`add_filter`) intercepts, transforms, and returns data (e.g., modifying post titles or excerpt lengths).',
    codeExample: `// Custom action hook example
add_action('wp_footer', function() {
    echo '<!-- Rendered by Wefik Performance Engine -->';
});`,
    relatedCategory: 'plugins',
    faqs: [
      { q: 'What is the difference between an action and a filter?', a: 'Actions perform tasks without returning data; filters take data, modify it, and must return the modified data.' },
    ],
  },
  'how-do-wordpress-shortcodes-work': {
    term: 'WordPress Shortcodes',
    slug: 'how-do-wordpress-shortcodes-work',
    primaryKeyword: 'how do wordpress shortcodes work',
    definition: 'A WordPress shortcode is a bracketed tag (e.g., [gallery] or [contact-form]) that developers embed into page content, which WordPress replaces with dynamic PHP-generated HTML when the page is viewed.',
    deepDive: 'While shortcodes were revolutionary in early WordPress versions, modern development has moved predominantly toward native Gutenberg block patterns, which provide true visual previews in the editor without confusing syntax errors.',
    relatedCategory: 'plugins',
    faqs: [
      { q: 'Why are modern themes replacing shortcodes with Gutenberg blocks?', a: 'Blocks offer superior visual editing, zero shortcode lock-in, and cleaner database storage.' },
    ],
  },
  'what-is-core-web-vitals': {
    term: 'Google Core Web Vitals',
    slug: 'what-is-core-web-vitals',
    primaryKeyword: 'what is core web vitals',
    definition: 'Core Web Vitals are a standardized set of real-world user experience metrics defined by Google that measure page load performance (LCP), visual layout stability (CLS), and interactive responsiveness (INP).',
    deepDive: 'Google uses Core Web Vitals as a direct ranking signal for mobile and desktop search results. The three core thresholds are: Largest Contentful Paint under 2.5s, Cumulative Layout Shift under 0.1, and Interaction to Next Paint under 200ms.',
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'Does passing Core Web Vitals improve Google search rankings?', a: 'Yes, Core Web Vitals is an active ranking factor in Google\'s search algorithm.' },
    ],
  },
  'what-is-an-html-boilerplate': {
    term: 'HTML Boilerplate',
    slug: 'what-is-an-html-boilerplate',
    primaryKeyword: 'what is an html boilerplate',
    definition: 'An HTML boilerplate is a standardized, clean starter template containing essential HTML5 doctype declarations, responsive viewport meta tags, character encoding, and basic document structure needed to start building a web page.',
    deepDive: 'A proper HTML boilerplate prevents common cross-browser quirks by configuring UTF-8 character sets, mobile viewport scaling, OpenGraph social meta tags, and favicon references right from line one.',
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Production Document</title>
</head>
<body></body>
</html>`,
    relatedCategory: 'html-templates',
    faqs: [
      { q: 'Why is the viewport meta tag critical in an HTML boilerplate?', a: 'Without it, mobile browsers will render pages at desktop scale (980px width) instead of matching device screen width.' },
    ],
  },
  'what-is-unlimited-site-license': {
    term: 'Unlimited Site License',
    slug: 'what-is-unlimited-site-license',
    primaryKeyword: 'what is unlimited site license',
    definition: 'An Unlimited Site License is a commercial software agreement granting the licensee the right to install and use a digital product across an infinite number of personal and commercial client websites without paying per-domain royalties.',
    deepDive: 'For agencies and high-output freelance web developers, purchasing single-site licenses for every client project creates severe margin erosion. An Unlimited Site License provides predictable software expenses, allowing agencies to scale their client rosters profitably.',
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'Can an agency bill their clients for websites built under an unlimited license?', a: 'Yes! Commercial client billing is fully authorized under Wefik Unlimited-Site licenses.' },
    ],
  },
  'what-is-css-purge': {
    term: 'CSS Purging (Tree Shaking)',
    slug: 'what-is-css-purge',
    primaryKeyword: 'what is css purge',
    definition: 'CSS purging is a modern build optimization technique that scans HTML, templates, and JavaScript files to identify which CSS classes are actually used, stripping all unused CSS rules from the final production stylesheet.',
    deepDive: 'CSS frameworks like Tailwind and Bootstrap include thousands of utility classes that can bloat stylesheets to 3MB+. CSS purging reduces production stylesheet sizes from 3MB down to just 10KB to 20KB, vastly accelerating initial page render times.',
    relatedCategory: 'html-templates',
    faqs: [
      { q: 'How much does CSS purging improve page load speed?', a: 'It drastically reduces mobile First Contentful Paint (FCP) by eliminating render-blocking stylesheet downloads.' },
    ],
  },
  'what-is-isr-incremental-static-regeneration': {
    term: 'Incremental Static Regeneration (ISR)',
    slug: 'what-is-isr-incremental-static-regeneration',
    primaryKeyword: 'what is isr incremental static regeneration',
    definition: 'Incremental Static Regeneration (ISR) is a Next.js rendering feature that allows developers to update static pages in the background after deployment without needing to rebuild the entire website.',
    deepDive: 'ISR combines the lightning speed of static websites with the flexibility of dynamic databases. With a simple `revalidate = 3600` directive, Next.js serves fast static pages from cache while refreshing content periodically in the background.',
    relatedCategory: 'html-templates',
    faqs: [
      { q: 'Why is ISR better than pure Server-Side Rendering (SSR)?', a: 'ISR delivers instant global CDN response times (sub-50ms TTFB) without straining your database on every visitor request.' },
    ],
  },
  'difference-between-plugin-and-theme': {
    term: 'Difference Between a Plugin and Theme',
    slug: 'difference-between-plugin-and-theme',
    primaryKeyword: 'difference between plugin and theme',
    definition: 'In WordPress, a theme controls the visual presentation and layout of your website, while a plugin adds functional features, logic, and tools independent of visual design.',
    deepDive: 'The golden rule of WordPress architecture is separation of concerns: design belongs in themes, functionality belongs in plugins. Putting custom post types or e-commerce features inside a theme creates severe lock-in when a client later changes designs.',
    relatedCategory: 'plugins',
    faqs: [
      { q: 'What happens if I change themes?', a: 'Your visual appearance changes, but plugin data, forms, and custom features remain completely intact.' },
    ],
  },
  'what-is-schema-markup': {
    term: 'Schema Markup (JSON-LD)',
    slug: 'what-is-schema-markup',
    primaryKeyword: 'what is schema markup',
    definition: 'Schema markup is a standardized semantic vocabulary of tags and structured data (typically formatted as JSON-LD) added to web pages to help search engines understand page content and display rich search snippets.',
    deepDive: 'Adding Schema markup enables rich snippets on Google search result pages, including review star ratings, FAQ accordions, product pricing, and breadcrumbs, significantly lifting organic click-through rates (CTR).',
    codeExample: `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Example WordPress Theme",
  "offers": {
    "@type": "Offer",
    "price": "2499.00",
    "priceCurrency": "INR"
  }
}`,
    relatedCategory: 'plugins',
    faqs: [
      { q: 'Does Schema markup guarantee rich snippet displays on Google?', a: 'It makes your site eligible; Google algorithms decide when and how to render rich snippets based on relevance.' },
    ],
  },
  'what-is-ttfb-time-to-first-byte': {
    term: 'Time to First Byte (TTFB)',
    slug: 'what-is-ttfb-time-to-first-byte',
    primaryKeyword: 'what is ttfb time to first byte',
    definition: 'Time to First Byte (TTFB) is a foundational web performance metric that measures the duration between a browser requesting a web page and receiving the very first byte of response data from the server.',
    deepDive: 'High TTFB (>600ms) indicates slow server hardware, un-cached database queries, or inefficient PHP rendering.',
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'What is a good TTFB benchmark?', a: 'Google considers TTFB under 200ms good, and anything over 600ms poor.' },
    ],
  },
  'what-is-a-rest-api-in-wordpress': {
    term: 'WordPress REST API',
    slug: 'what-is-a-rest-api-in-wordpress',
    primaryKeyword: 'what is a rest api in wordpress',
    definition: 'The WordPress REST API is a programmatic interface that allows external applications to interact with WordPress databases using JSON format over standard HTTP requests.',
    deepDive: 'The REST API transforms WordPress from a standalone blogging engine into a universal content repository, powering mobile applications, Next.js frontend websites, and external webhook integrations.',
    relatedCategory: 'plugins',
    faqs: [
      { q: 'Can I restrict REST API access for privacy?', a: 'Yes, sensitive endpoints can require authentication headers to prevent unauthorized scraping.' },
    ],
  },
  'what-is-a-landing-page-conversion-rate': {
    term: 'Landing Page Conversion Rate',
    slug: 'what-is-a-landing-page-conversion-rate',
    primaryKeyword: 'what is a landing page conversion rate',
    definition: 'Landing page conversion rate is the percentage of total website visitors who complete a desired business goal, such as purchasing a digital product, submitting a contact form, or signing up for a newsletter.',
    deepDive: 'Conversion rate is calculated as: (Conversions / Total Visitors) * 100. Factors that lift conversion rates include sub-second load times, prominent call-to-action buttons, authentic social proof, and mobile-optimized forms.',
    relatedCategory: 'html-templates',
    faqs: [
      { q: 'What is an average conversion rate for SaaS landing pages?', a: 'Most B2B SaaS landing pages average 2% to 5%, with high-intent templates achieving 8% to 12%.' },
    ],
  },
  'what-is-cross-site-scripting-xss': {
    term: 'Cross-Site Scripting (XSS)',
    slug: 'what-is-cross-site-scripting-xss',
    primaryKeyword: 'what is cross site scripting',
    definition: 'Cross-Site Scripting (XSS) is a web security vulnerability where an attacker injects malicious client-side JavaScript into web pages viewed by other users, often through unescaped form inputs or database queries.',
    deepDive: 'In WordPress themes and plugins, preventing XSS requires rigorous data sanitization on input (`sanitize_text_field`) and strict escaping on output (`esc_html`, `esc_attr`, `esc_url`).',
    codeExample: `// Safe WordPress escaping
echo '<a href="' . esc_url($profile_url) . '">' . esc_html($username) . '</a>';`,
    relatedCategory: 'plugins',
    faqs: [
      { q: 'How do hackers exploit XSS in WordPress?', a: 'Attackers inject script tags into comments or search fields to steal admin session cookies.' },
    ],
  },
  'what-is-a-staging-environment': {
    term: 'Staging Environment',
    slug: 'what-is-a-staging-environment',
    primaryKeyword: 'what is a staging environment',
    definition: 'A staging environment is an exact clone of a live production website hosted on a private URL, used to test code changes, theme upgrades, and plugin updates safely before deploying to production.',
    deepDive: 'Professional developers never test updates directly on live client sites. A staging environment lets you verify that PHP updates, database migrations, and styling tweaks function properly with zero risk to customer sales or SEO traffic.',
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'Do Wefik Single-Site licenses allow staging installations?', a: 'Yes! Staging and localhost domains do not consume your production activation slot.' },
    ],
  },
  'what-is-dynamic-pricing-paise': {
    term: 'Integer Paise Pricing Math',
    slug: 'what-is-dynamic-pricing-paise',
    primaryKeyword: 'what is dynamic pricing in paise',
    definition: 'Integer paise math is a financial computing best practice where all currency values are stored as whole integer numbers of the smallest currency unit (paise in India, cents in the US) to eliminate floating-point rounding errors.',
    deepDive: 'In JavaScript and Python, `0.1 + 0.2` equals `0.30000000000000004` due to binary floating-point representation. Storing prices in integer paise (e.g., ₹999 stored as `99900` paise) guarantees exact arithmetic across taxes, discount coupons, and payment gateway transactions.',
    relatedCategory: 'plugins',
    faqs: [
      { q: 'Why does Razorpay require prices in paise?', a: 'Payment gateways require integer amounts to prevent multi-currency rounding discrepancies.' },
    ],
  },
  'what-is-nominative-fair-use': {
    term: 'Nominative Fair Use',
    slug: 'what-is-nominative-fair-use',
    primaryKeyword: 'what is nominative fair use',
    definition: 'Nominative fair use is a legal trademark doctrine that permits a business to refer to a competitor\'s trademarked brand or product name when necessary to describe or compare products, provided no endorsement or affiliation is falsely implied.',
    deepDive: 'Nominative fair use legally empowers software creators to publish honest comparison and alternative pages (e.g., "Elementor Alternative" or "Astra vs Zenith"). Rules include: using only the text name without logos, stating verified factual features, and never implying official partnership.',
    relatedCategory: 'wordpress-themes',
    faqs: [
      { q: 'Can I use competitor names on my comparison pages?', a: 'Yes, under nominative fair use doctrine, as long as claims are truthful and no partnership is implied.' },
    ],
  },
};
