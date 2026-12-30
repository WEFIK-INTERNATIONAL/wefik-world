/**
 * Every product WEFIK makes, in one place.
 *
 * Each fact comes from the product itself: its live site, its WordPress.org
 * listing or its own repository (checked 29 December 2026). Rules for editing:
 * - No usage numbers, ratings, prices or quotes that the product does not publish.
 * - `price` stays "unlisted" until the product publishes one.
 * - A product is "live" only when a visitor can open or install it today.
 *
 * Brand colours live in globals.css under [data-product="<slug>"]; logos and
 * screenshots live in public/images/products/<slug>/.
 */

/** When the facts below were last checked. Update it with them: the sitemap uses it as the last-changed date. */
export const CATALOG_CHECKED_AT = '2026-12-30T00:00:00.000Z';

export type ProductStage = 'live' | 'building' | 'planned';

export interface ProductLink {
  label: string;
  href: string;
}

export interface ProductShot {
  src: string;
  alt: string;
  caption: string;
}

export interface WefikProduct {
  /** Matches the Supabase `products.slug` when the product also has a database row. */
  slug: string;
  name: string;
  category: { name: string; slug: string };
  stage: ProductStage;
  /** Short plain statement of what a visitor can do today. */
  stageNote: string;
  price: 'free' | 'unlisted' | 'paid';
  /** In paise, for paid products. The database price wins as soon as the product has a row. */
  priceInr?: number;
  /**
   * Set only when the files come from this shop, after a purchase or a free
   * claim. Everything else is downloaded, installed or opened on its own site,
   * so it must never show "Claim license".
   */
  delivery?: 'store';
  /** What the card says: the verb for the button and a short note beside it. */
  action: { verb: 'Install' | 'Download' | 'Open' | 'Play' | 'Buy' | 'Enquire' | 'View'; note: string };
  /** How to get going, in order. */
  steps?: string[];
  /** Page to show in the live preview. */
  demoUrl?: string;
  /** What is inside the download. */
  contents?: string[];
  /** Slugs of the products in a bundle. */
  includes?: string[];
  tagline: string;
  /** Search title, without the site name. About 45 characters. */
  seoTitle: string;
  /** Search description, about 110 to 160 characters. */
  seoDescription: string;
  platforms: string[];
  logo?: string;
  /** The first shot is the card thumbnail. */
  shots: ProductShot[];
  primaryLink?: ProductLink;
  links: ProductLink[];
  problem: string;
  approach: string;
  features: { title: string; body: string }[];
  facts: { label: string; value: string }[];
  audience: string;
}

const CATEGORY = {
  browser: { name: 'Browser Extensions', slug: 'browser-extensions' },
  wordpress: { name: 'WordPress Plugins', slug: 'wordpress-plugins' },
  desktop: { name: 'Desktop Apps', slug: 'desktop-apps' },
  business: { name: 'Business Apps', slug: 'business-apps' },
  kids: { name: 'Learning & Kids', slug: 'learning-kids' },
  developer: { name: 'Developer Tools', slug: 'developer-tools' },
  templates: { name: 'Website Templates', slug: 'html-templates' },
  bundles: { name: 'Bundles', slug: 'bundles' },
} as const;

const logo = (slug: string, file = 'logo.svg') => `/images/products/${slug}/${file}`;
const shot = (slug: string, n: number, alt: string, caption: string): ProductShot => ({
  src: `/images/products/${slug}/${n}.webp`,
  alt,
  caption,
});

const CONTACT: ProductLink = { label: 'Ask the team about it', href: '/contact' };

export const WEFIK_CATALOG: WefikProduct[] = [
  {
    slug: 'kuracode-extension',
    name: 'KuraCode',
    category: CATEGORY.browser,
    stage: 'live',
    stageNote: 'Free. The web app needs no installing. Pro features are free during early access.',
    price: 'free',
    action: { verb: 'Install', note: 'Free extension' },
    steps: [
      'Download the file for Chrome, Edge or Firefox. KuraCode is not in the browser stores yet, so this takes a few more clicks.',
      'In Chrome or Edge, unpack it, open the extensions page and switch on Developer mode.',
      'Press Load unpacked, choose the folder, then pin KuraCode.',
      'In Firefox, load the file as a temporary add-on. Firefox removes it when it closes; your snippets come back when you load it again.',
    ],
    tagline: 'Save code from any page in one click, together with the place it came from.',
    seoTitle: 'KuraCode: Browser Extension for Code Snippets',
    seoDescription:
      'Save code from any page in one click, with its source. KuraCode is a free, offline snippet library for Chrome, Edge and Firefox, with optional sync.',
    platforms: ['Chrome', 'Edge', 'Firefox', 'Web app'],
    logo: logo('kuracode-extension'),
    shots: [
      shot('kuracode-extension', 1, 'KuraCode home page: Keep the code you’ll need again', 'kuracode.wefik.world'),
      shot('kuracode-extension', 2, 'KuraCode library with a saved Python snippet, its tags and its source page', 'The library, with sample snippets'),
      shot('kuracode-extension', 3, 'KuraCode Save button on code blocks', 'One click saves a cleaned-up snippet'),
    ],
    primaryLink: { label: 'Install KuraCode', href: 'https://kuracode.wefik.world/download' },
    links: [
      { label: 'Open the web app', href: 'https://kuracode.wefik.world/app' },
      { label: 'Guide', href: 'https://kuracode.wefik.world/docs' },
    ],
    problem:
      'You find the right snippet once, copy it with its line numbers and shell prompts, and lose track of the page it came from. Next month you search for it all over again.',
    approach:
      'KuraCode puts a Save button on code blocks. It removes line numbers and prompts, names the snippet, detects the language and keeps the page address and nearest heading with it. Everything is stored in your browser first, so no account or connection is needed.',
    features: [
      { title: 'Clean copies', body: 'Line numbers and shell prompts are removed. The indentation stays exactly as it was.' },
      { title: 'Remembers the source', body: 'Each snippet keeps its page, address and heading, with a link back.' },
      { title: 'Search by any word', body: 'Find snippets by title, code, tag or site, with filters such as lang:sql.' },
      { title: 'Works offline', body: 'The library lives on your device. Syncing between devices is optional.' },
      { title: 'Credentials stay put', body: 'Snippets that look like they hold a password or key are never uploaded.' },
      { title: 'Share or team up', body: 'Short links and team workspaces are part of Pro, free during early access.' },
    ],
    facts: [
      { label: 'Price', value: 'Free, plus Pro (free during early access)' },
      { label: 'Account', value: 'Not needed' },
      { label: 'Tracking', value: 'No ads, trackers or cookies' },
    ],
    audience: 'Developers who keep looking up the same code.',
  },
  {
    slug: 'mimic-manager',
    name: 'Mimic Manager',
    category: CATEGORY.wordpress,
    stage: 'live',
    stageNote: 'Free plugin, with a demo that runs in your browser.',
    price: 'free',
    action: { verb: 'Install', note: 'Free plugin' },
    steps: [
      'Download the ZIP. Do not unpack it.',
      'In WordPress, open Plugins, Add New, then Upload Plugin.',
      'Choose the ZIP, install it and activate it.',
    ],
    tagline: 'The WordPress file manager with an undo button.',
    seoTitle: 'Mimic Manager: WordPress File Manager with Undo',
    seoDescription:
      'Edit, move and delete WordPress files without FTP. If a PHP change breaks your site, Mimic Manager puts the old version back by itself. Free plugin.',
    platforms: ['WordPress 6.4+'],
    logo: logo('mimic-manager'),
    shots: [
      shot('mimic-manager', 1, 'Mimic Manager home page: The WordPress file manager with an undo button', 'mimicmanager.wefik.world'),
      shot('mimic-manager', 2, 'Mimic Manager explaining that a bad edit undoes itself', 'A bad PHP edit rolls itself back'),
    ],
    primaryLink: { label: 'Download the plugin', href: 'https://mimicmanager.wefik.world/demo/mimic-manager.zip' },
    links: [
      { label: 'Try the live demo', href: 'https://mimicmanager.wefik.world/' },
    ],
    problem:
      'Editing a live WordPress site over FTP means one missing semicolon can take the whole site down, including the dashboard you would use to fix it.',
    approach:
      'Mimic Manager manages files from inside WordPress and checks its own work. After a PHP change it loads the dashboard and the front page. If either one hits a fatal error, the old version goes back by itself.',
    features: [
      { title: 'Automatic undo', body: 'A PHP edit that breaks the site is reversed without you touching anything.' },
      { title: 'A backup on every overwrite', body: 'Compare earlier versions line by line. The last 20 of each file are kept by default.' },
      { title: 'Trash, not delete', body: 'Files and whole folders wait 30 days, then restore to where they were.' },
      { title: 'Locked by default', body: 'Changing a file asks for your password, then stays unlocked for 15 minutes.' },
      { title: 'Storage view', body: 'See which folders, old backups and logs are filling up your hosting.' },
      { title: 'Large uploads', body: 'Big files travel in pieces that fit under your host’s upload limit.' },
    ],
    facts: [
      { label: 'Price', value: 'Free' },
      { label: 'Licence', value: 'GPL' },
      { label: 'Version', value: '1.2.0' },
    ],
    audience: 'Site owners and agencies who edit files on live WordPress sites.',
  },
  {
    slug: 'weclip',
    name: 'WeClip',
    category: CATEGORY.desktop,
    stage: 'live',
    stageNote: 'Free download for Windows and macOS.',
    price: 'free',
    action: { verb: 'Download', note: 'Free, Windows and Mac' },
    steps: [
      'Download the file for your computer: Windows, Mac with Apple Silicon, or Mac with Intel.',
      'Run it. Windows and macOS may warn you because the app is not code-signed yet; the install guide shows what to click.',
      'On first start WeClip fetches its video tools, about 150 MB. After that it works offline.',
    ],
    tagline: 'Turns long videos and live streams into vertical shorts, on your own computer.',
    seoTitle: 'WeClip: AI Video Clipper for Windows & macOS',
    seoDescription:
      'Turn long videos, streams and podcasts into Shorts, Reels and TikToks. WeClip finds the best moments and adds captions, free, on your own computer.',
    platforms: ['Windows 10/11', 'macOS 11+'],
    logo: logo('weclip', 'logo.png'),
    shots: [
      shot('weclip', 1, 'WeClip home page: Your fastest path from long video to Shorts', 'weclip.wefik.in'),
      shot('weclip', 2, 'WeClip editor with source framing, vertical preview, layouts and timeline', 'The WeClip editor'),
    ],
    primaryLink: { label: 'Download for Windows', href: 'https://weclip.wefik.in/download/#windows' },
    links: [{ label: 'Download for Mac', href: 'https://weclip.wefik.in/download/#mac-arm64' }],
    problem:
      'The best thirty seconds of a stream are buried in hours of footage. Finding them, reframing them for a phone and adding captions takes longer than recording did.',
    approach:
      'WeClip listens to every word and watches the chat to score the best moments. You mark the gameplay and facecam once, and every clip comes out 9:16 with captions. It all runs on your own machine.',
    features: [
      { title: 'AI Clips', body: 'Finds and scores the best moments in hours of footage, each one ready to edit.' },
      { title: 'Live Clipping', body: 'Records a stream while it is live and clips highlights as they happen.' },
      { title: '16 caption styles', body: 'Word-by-word captions with karaoke, pop, glow and more.' },
      { title: '15 layouts', body: 'Split screen, facecam bubble, blur fit and three-stack, chosen per segment.' },
      { title: 'Tighten', body: 'Removes pauses and filler words, listing every cut before it happens.' },
      { title: 'Batch export', body: 'Queue many shorts at once, with NVIDIA, AMD, Intel and Apple encoders.' },
    ],
    facts: [
      { label: 'Price', value: 'Free' },
      { label: 'Account', value: 'Not needed' },
      { label: 'Your footage', value: 'Stays on your computer unless you choose a cloud service' },
    ],
    audience: 'Streamers, podcasters and social teams.',
  },
  {
    slug: 'site-checkup',
    name: 'Site Checkup',
    category: CATEGORY.wordpress,
    stage: 'live',
    stageNote: 'Free on WordPress.org.',
    price: 'free',
    action: { verb: 'Install', note: 'Free plugin' },
    steps: [
      'In WordPress, open Plugins, then Add New.',
      'Search for Site Checkup and press Install Now, then Activate.',
      'Open Site Checkup in the menu and run your first scan. Nothing changes until you apply a fix.',
    ],
    tagline: 'Finds weak spots in a WordPress site’s security and fixes them, with undo.',
    seoTitle: 'Site Checkup: WordPress Security Audit Plugin',
    seoDescription:
      'Audit WordPress security with 65 checks, preview and undo every fix, and print a report for your client. Free on WordPress.org.',
    platforms: ['WordPress 5.8+', 'PHP 7.4+'],
    logo: logo('site-checkup'),
    shots: [
      shot('site-checkup', 1, 'Site Checkup security overview with open issues and recommended fixes', 'Security overview'),
      shot('site-checkup', 2, 'Site Checkup showing the server rules a fix will write', 'Every server change is shown before it is written'),
      shot('site-checkup', 3, 'Site Checkup list of security checks', 'The full list of checks'),
      shot('site-checkup', 4, 'Site Checkup printable website security report', 'A report you can hand to a client'),
    ],
    primaryLink: { label: 'Install from WordPress.org', href: 'https://wordpress.org/plugins/genioussonu-site-checkup/' },
    links: [
      { label: 'Download the ZIP', href: 'https://downloads.wordpress.org/plugin/genioussonu-site-checkup.zip' },
      { label: 'Source on GitHub', href: 'https://github.com/GeniousSonu/Site-Checkup-Pro' },
    ],
    problem:
      'Agencies keep WordPress security steps in a spreadsheet that gets skipped on deadline week. The big security suites do the work, but can break a site with no way back.',
    approach:
      'Site Checkup runs the checklist inside WordPress. Each fix shows the exact change first, is tested against the live site, and is rolled back if the site stops responding.',
    features: [
      { title: '65 checks', body: 'Versions, admin accounts, file permissions, exposed files, headers and more.' },
      { title: 'Fixes you can undo', body: 'Turn off XML-RPC, block user enumeration, add security headers and more.' },
      { title: 'Known vulnerabilities', body: 'Match installed plugins against Patchstack, WPScan or NIST NVD, if you opt in.' },
      { title: 'Login protection', body: 'Progressive lockouts, a honeypot field and an optional custom login address.' },
      { title: 'Cache clearing', body: 'Clear page, object, host and Cloudflare caches from the admin bar.' },
      { title: 'Client report', body: 'Print the checks in place, open items and incident contacts.' },
    ],
    facts: [
      { label: 'Price', value: 'Free' },
      { label: 'Licence', value: 'GPLv2 or later' },
      { label: 'Author', value: 'SK Sahinur Islam (GeniousSonu)' },
    ],
    audience: 'Agencies and site owners who look after WordPress sites.',
  },
  {
    slug: 'wedesk',
    name: 'WeDesk',
    category: CATEGORY.business,
    stage: 'live',
    stageNote: 'Live. Open a shop from the WeDesk site.',
    price: 'unlisted',
    action: { verb: 'Open', note: 'Web app' },
    steps: [
      'Type your shop’s name and sign up.',
      'Print your poster, A4 for the wall or A5 for the counter.',
      'Customers scan it, and jobs start to appear in your list.',
    ],
    tagline: 'One QR code for your print shop’s counter. Customers scan, you print.',
    seoTitle: 'WeDesk: QR Code File Drop for Print Shops',
    seoDescription:
      'Put one QR code on your print shop’s counter. Customers send files from their phone with no app, and every job lands in one list.',
    platforms: ['Web app'],
    logo: logo('wedesk'),
    shots: [
      shot('wedesk', 1, 'WeDesk home page: Customers scan. You print.', 'wedesk.wefik.in'),
      shot('wedesk', 2, 'WeDesk customer phone page next to the shop’s job list', 'The customer’s phone and the counter screen'),
    ],
    primaryLink: { label: 'Open a shop', href: 'https://wedesk.wefik.in/' },
    links: [],
    problem:
      'In a print shop every customer asks for your WhatsApp number, then explains the copies, the colour and the sides out loud while the queue grows. Their Aadhaar copy stays on your phone afterwards.',
    approach:
      'Put one QR code on the counter. Customers send files from their phone with the instructions attached, and each job appears in one list. When the prints are ready, their phone turns green.',
    features: [
      { title: 'Private numbers', body: 'No app and no WhatsApp number needed on either side.' },
      { title: 'Instructions on the file', body: 'Copies, colour and sides are written on each job.' },
      { title: 'Papers and prices', body: 'List what to bring for PAN, Aadhaar or passport work, with fees shown separately.' },
      { title: 'Three-language poster', body: 'Print it yourself, with steps in English, Hindi and Bengali.' },
      { title: 'Files delete themselves', body: 'Customers can check that theirs is gone.' },
      { title: 'Cash and UPI totals', body: 'Mark how each job was paid, and see who still owes.' },
    ],
    facts: [
      { label: 'Customer app', value: 'Not needed' },
      { label: 'Poster languages', value: 'English, Hindi, Bengali' },
      { label: 'Works on', value: 'Any browser' },
    ],
    audience: 'Print shops, cyber cafes and online service centres.',
  },
  {
    slug: 'tillivo',
    name: 'Tillivo',
    category: CATEGORY.business,
    stage: 'live',
    stageNote: 'Live. Set up a shop in the browser.',
    price: 'unlisted',
    action: { verb: 'Open', note: 'Web app' },
    steps: [
      'Choose your language: English, Hindi, Bengali or Odia.',
      'Press Create my shop and fill in the details.',
      'Add a product and make your first bill.',
    ],
    tagline: 'Billing, stock and loyalty coins for small shops, even with no internet.',
    seoTitle: 'Tillivo: Offline Billing & Stock App for Shops',
    seoDescription:
      'Billing, stock and loyalty coins for small Indian shops. Scan with your phone, send bills on WhatsApp and keep working with no internet.',
    platforms: ['Installable web app'],
    logo: logo('tillivo'),
    shots: [shot('tillivo', 1, 'Tillivo welcome screen with Create my shop and Log in', 'The Tillivo start screen')],
    primaryLink: { label: 'Open Tillivo', href: 'https://tillivo.pages.dev/' },
    links: [],
    problem:
      'Small shops run on handwritten bills, a stock register nobody updates and discounts remembered by whoever is at the counter. Most billing software stops when the network does.',
    approach:
      'Tillivo is built for a phone at the counter. Scan a barcode with the camera, make the bill and send it on WhatsApp. It keeps working offline and syncs later.',
    features: [
      { title: 'Bill in seconds', body: 'Scan with a phone camera or a scanner gun.' },
      { title: 'Bills on WhatsApp', body: 'Customers get a digital bill they can open, save and share.' },
      { title: 'Works without internet', body: 'Keep billing when the network drops. Everything syncs later.' },
      { title: 'Loyalty coins', body: 'Customers earn coins on every bill and come back to use them.' },
    ],
    facts: [
      { label: 'Languages', value: 'English, Hindi, Bengali, Odia' },
      { label: 'Offline', value: 'Yes' },
      { label: 'Install', value: 'Runs in the browser' },
    ],
    audience: 'Small Indian retail shops.',
  },
  {
    slug: 'wefik-hrms',
    name: 'WEFIK HRMS',
    category: CATEGORY.business,
    stage: 'live',
    stageNote: 'Live. Your HR team creates the accounts.',
    price: 'unlisted',
    action: { verb: 'Enquire', note: 'For companies' },
    steps: [
      'Ask us for a demo.',
      'We set up your company together.',
      'Your HR team creates the accounts and shares each person’s first password.',
    ],
    tagline: 'Employees, attendance, leave, payroll and learning for Indian companies.',
    seoTitle: 'WEFIK HRMS: HR & Payroll for Indian Companies',
    seoDescription:
      'Employees, attendance, leave, payroll and learning in one system, with PF, ESI and PT built in and a portal for every employee.',
    platforms: ['Web app', 'Employee portal'],
    logo: logo('wefik-hrms'),
    shots: [shot('wefik-hrms', 1, 'WEFIK HR sign-in page listing attendance, payroll, leave and learning', 'hr.wefik.in')],
    primaryLink: { label: 'Ask for a demo', href: '/contact' },
    links: [{ label: 'Sign in', href: 'https://hr.wefik.in/' }],
    problem:
      'Attendance lives in one spreadsheet, leave in email and payroll in a third place, so every month-end starts with matching them up by hand.',
    approach:
      'WEFIK HRMS keeps people, time and pay in one system, with Indian statutory rules built in and a portal where employees help themselves.',
    features: [
      { title: 'Attendance', body: 'Check-ins, shifts and overtime.' },
      { title: 'Payroll', body: 'PF, ESI, professional tax and payslips.' },
      { title: 'Leave', body: 'Policies, balances and approvals.' },
      { title: 'Learning', body: 'Courses, exams and certificates.' },
    ],
    facts: [
      { label: 'Statutory rules', value: 'PF, ESI, PT' },
      { label: 'Accounts', value: 'Created by your HR team' },
      { label: 'Access', value: 'Browser' },
    ],
    audience: 'Indian companies moving HR off spreadsheets.',
  },
  {
    slug: 'wekids',
    name: 'WeKids',
    category: CATEGORY.kids,
    stage: 'live',
    stageNote: 'Free in the browser, plus an Android app.',
    price: 'free',
    action: { verb: 'Play', note: 'Free, no ads' },
    steps: [
      'Play in the browser with nothing to install, or',
      'download the Android app, or',
      'on iPhone and iPad, open it in Safari and add it to the Home Screen.',
    ],
    tagline: 'A learning garden for ages 3 to 9. No ads, no accounts, works offline.',
    seoTitle: 'WeKids: Free Learning Games for Ages 3 to 9',
    seoDescription:
      '51 free learning games in five languages for children aged 3 to 9. No ads, no accounts, works offline, and progress stays on your device.',
    platforms: ['Web app', 'Android'],
    logo: logo('wekids'),
    shots: [
      shot('wekids', 1, 'WeKids welcome page: A learning garden that grows with your child', 'wekids.wefik.in'),
      shot('wekids', 2, 'WeKids home screen with maths, reading, science, puzzles, stories and music', 'The home screen children see'),
    ],
    primaryLink: { label: 'Play in the browser', href: 'https://wekids.wefik.in/?play' },
    links: [{ label: 'Get the Android app', href: 'https://wekids.wefik.in/get.html' }],
    problem:
      'Most free apps for small children are paid for with ads, purchases or data, and repeat the same questions until the child is bored.',
    approach:
      'WeKids makes each question fresh, at the child’s level. A right answer makes the next one a little harder and a tricky one makes it easier. Progress never leaves the device.',
    features: [
      { title: '51 games', body: 'Maths, reading, science, puzzles, stories, art and music.' },
      { title: 'Adjusts to the child', body: 'Difficulty moves up and down with each answer.' },
      { title: 'Five languages', body: 'English, Bengali, Spanish, French and Arabic.' },
      { title: 'Daily time limit', body: 'The game in hand finishes, then the mascot goes to sleep.' },
      { title: 'A weekly view for parents', body: 'Days played, minutes, strengths and what to practise.' },
      { title: 'Kind by design', body: 'A wrong answer gets a gentle “try again”. No streaks to lose.' },
    ],
    facts: [
      { label: 'Price', value: 'Free' },
      { label: 'Ads and purchases', value: 'None' },
      { label: 'Children per device', value: 'Up to 8' },
    ],
    audience: 'Parents, nurseries and early-years classrooms.',
  },
  {
    slug: 'wefu',
    name: 'WeFu',
    category: CATEGORY.business,
    stage: 'live',
    stageNote: 'Answering visitors on wefik.in today. We set it up for you.',
    price: 'unlisted',
    action: { verb: 'Enquire', note: 'Set up with us' },
    tagline: 'An AI assistant for your website that hands over to your team when needed.',
    seoTitle: 'WeFu: AI Chat Assistant for Your Website',
    seoDescription:
      'An AI assistant that answers website visitors from your own business information, at any hour, and hands over to your team when needed.',
    platforms: ['Website widget'],
    logo: logo('wefu'),
    shots: [shot('wefu', 1, 'WeFu chat window open on wefik.in with popular questions', 'WeFu on wefik.in')],
    primaryLink: { label: 'Ask about WeFu', href: '/contact' },
    links: [{ label: 'See it on wefik.in', href: 'https://www.wefik.in/products/wefu' }],
    problem:
      'Customers ask the same questions at eleven at night, and most small businesses cannot keep someone awake to answer them.',
    approach:
      'WeFu answers from your own business information, straight away, and passes the conversation to your team when it needs a person.',
    features: [
      { title: 'Instant answers', body: 'Replies to common questions at any hour.' },
      { title: 'Your content', body: 'Answers are grounded in your business information.' },
      { title: 'Human handoff', body: 'Visitors can switch from the assistant to your team.' },
      { title: 'Fits your site', body: 'Added to an existing website as a widget.' },
    ],
    facts: [
      { label: 'Setup', value: 'Done with the WEFIK team' },
      { label: 'Running on', value: 'wefik.in' },
    ],
    audience: 'Businesses that get the same questions every day.',
  },
  {
    slug: 'webill',
    name: 'WEBILL',
    category: CATEGORY.business,
    stage: 'building',
    stageNote: 'The app works. The public download is not open yet.',
    price: 'free',
    action: { verb: 'View', note: 'Not released yet' },
    tagline: 'GST invoices, quotations, stock and returns, on your own computer.',
    seoTitle: 'WEBILL: Offline GST Billing Software',
    seoDescription:
      'GST invoices, quotations, stock and returns on your own computer, with your data kept there. In progress: the public download is not open yet.',
    platforms: ['Desktop'],
    logo: logo('webill'),
    shots: [
      shot('webill', 1, 'WEBILL dashboard with getting-started steps and the sales, stock and reports menu', 'Dashboard, from a development build'),
      shot('webill', 2, 'WEBILL first-run screen asking what kind of business you run', 'Setup adapts to the kind of business'),
    ],
    links: [CONTACT],
    problem:
      'GST billing tools tend to be a monthly subscription that holds your books on someone else’s server.',
    approach:
      'WEBILL runs on your own computer and works offline. It picks the screens, print style and terms to suit the kind of business you run.',
    features: [
      { title: 'GST invoices', body: 'Tax worked out from the items and the client’s state.' },
      { title: 'Quotations', body: 'Own numbering and statuses, converted to an invoice in one step.' },
      { title: 'Stock and purchases', body: 'Products, purchases and suppliers beside your sales.' },
      { title: 'Returns and reports', body: 'GST returns, income tax, expenses and cash and bank.' },
    ],
    facts: [
      { label: 'Price', value: 'Free to use' },
      { label: 'Your data', value: 'Saved on your computer' },
      { label: 'Built on', value: 'Free GST Billing Software by DiceCodes (MIT)' },
    ],
    audience: 'Shops, freelancers and small manufacturers in India.',
  },
  {
    slug: 'wefikhire',
    name: 'wefikHire',
    category: CATEGORY.business,
    stage: 'building',
    stageNote: 'Works end to end in development. Not deployed yet.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Not released yet' },
    tagline: 'Post once, hire anywhere: a job marketplace, applicant tracker and careers widget.',
    seoTitle: 'wefikHire: Job Board & Applicant Tracker',
    seoDescription:
      'Post a job once and show it on a job board, your careers page and your own website, with one applicant pipeline. In progress, not yet public.',
    platforms: ['Web app', 'WordPress plugin'],
    logo: logo('wefikhire'),
    shots: [
      shot('wefikhire', 1, 'wefikHire home page: Find work near you. Hire without the hassle.', 'Home page, development build with demo jobs'),
      shot('wefikhire', 2, 'wefikHire job search results with pay shown', 'Job search with demo listings'),
    ],
    links: [CONTACT],
    problem:
      'A small employer posts the same job on three sites and tracks applicants in a notebook. A job seeker without an office background barely appears on any of them.',
    approach:
      'wefikHire puts the job board, the applicant pipeline and the careers page on one database, so a job posted once appears everywhere the employer needs it.',
    features: [
      { title: 'Jobs of every kind', body: 'Shop floor, delivery, office and remote work, with pay shown.' },
      { title: 'Applicant pipeline', body: 'Notes, scores, bulk moves and interviews for the whole team.' },
      { title: 'One profile', body: 'Candidates apply with one profile and track every application.' },
      { title: 'Embeds anywhere', body: 'A widget and a WordPress plugin show your jobs on your own site.' },
    ],
    facts: [
      { label: 'For job seekers', value: 'Always free' },
      { label: 'Next step', value: 'Public staging site' },
    ],
    audience: 'Small employers and local job seekers.',
  },
  {
    slug: 'weschool',
    name: 'WeSchool',
    category: CATEGORY.business,
    stage: 'building',
    stageNote: 'Built and tested. Waiting for WhatsApp approval and a pilot school.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Looking for a pilot school' },
    tagline: 'A teacher marks a child absent. Minutes later the parents are asked about it on WhatsApp.',
    seoTitle: 'WeSchool: Absence Alerts on WhatsApp',
    seoDescription:
      'When a teacher marks a child absent, WeSchool asks the parents about it on WhatsApp within minutes. Built and waiting for a pilot school.',
    platforms: ['Web app', 'WhatsApp'],
    logo: logo('weschool'),
    shots: [
      shot('weschool', 1, 'WeSchool home page: Marked absent at 4:00. Parents asked by 4:12.', 'Home page, development build'),
      shot('weschool', 2, 'WeSchool principal’s overview for a demo school', 'Principal’s overview with an invented demo school'),
    ],
    links: [CONTACT],
    problem:
      'A child leaves home for class and never arrives. The parent assumes they are in class, the teacher assumes they were kept home, and nobody checks until the day ends.',
    approach:
      'Twelve minutes after a register is sent, the family of each absent child is asked on WhatsApp. If the answer is unclear or nobody replies, the office gets the number to call. The system never guesses.',
    features: [
      { title: 'No app for parents', body: 'They answer on WhatsApp, with a tap or in their own words.' },
      { title: 'Unclear goes to a person', body: 'Silence never counts as an answer.' },
      { title: 'Registers on a phone', body: 'Teachers mark a class and see only their own children.' },
      { title: 'One office view', body: 'Calls, exams, fees and admissions in one dashboard.' },
    ],
    facts: [
      { label: 'Tested with', value: 'A demo school only' },
      { label: 'Next step', value: 'A real pilot school' },
    ],
    audience: 'Private schools and coaching centres.',
  },
  {
    slug: 'werank',
    name: 'WeRank',
    category: CATEGORY.developer,
    stage: 'building',
    stageNote: 'Command-line tools built and in use on our own sites. No public app yet.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Not released yet' },
    tagline: 'Checks whether AI search can read and cite your website, and says what to change.',
    seoTitle: 'WeRank: Check If AI Search Can Cite Your Site',
    seoDescription:
      'WeRank checks whether AI assistants can read and cite your website, and says what to change. In progress, with no public app yet.',
    platforms: ['Command line'],
    shots: [],
    links: [CONTACT],
    problem:
      'People now ask an assistant instead of scanning results. If your site is not among the few sources it cites you are invisible, and no keyword report shows it.',
    approach:
      'WeRank looks at what an assistant can fetch, which searches you are missing and which pages were found and then dropped, and turns that into a list of fixes.',
    features: [
      { title: 'Crawler readiness', body: 'Tests robots rules, sitemaps and pages against the AI crawlers.' },
      { title: 'Content gaps', body: 'Reads a Search Console export to find questions you do not answer.' },
      { title: 'Answer teardown', body: 'Shows which pages an answer used and which it dropped.' },
    ],
    facts: [
      { label: 'First users', value: 'WEFIK’s own websites' },
      { label: 'Not', value: 'A keyword rank tracker' },
    ],
    audience: 'Marketing teams and small business owners.',
  },
  {
    slug: 'dev-docs',
    name: 'WEFIK Dev Docs',
    category: CATEGORY.developer,
    stage: 'building',
    stageNote: 'The site is online. The first reference pages are still being written.',
    price: 'free',
    action: { verb: 'View', note: 'Early days' },
    tagline: 'A technical reference where every page says when it was checked and against which version.',
    seoTitle: 'WEFIK Dev Docs: Dated Technical Reference',
    seoDescription:
      'A free technical reference where every page says when it was checked and against which version. The first pages are being written.',
    platforms: ['Website'],
    logo: logo('dev-docs'),
    shots: [shot('dev-docs', 1, 'WEFIK Dev Docs home page listing its domains and coverage', 'dev.wefik.in')],
    primaryLink: { label: 'Open Dev Docs', href: 'https://dev.wefik.in/' },
    links: [{ label: 'Source on GitHub', href: 'https://github.com/WEFIK-INTERNATIONAL/Dev-Wefik-Docs' }],
    problem: 'Documentation ages quietly. A page can look authoritative and describe a version from years ago.',
    approach:
      'Every Dev Docs page carries its sources, the date it was last checked and the version it was checked against. Gaps in coverage are shown rather than hidden.',
    features: [
      { title: 'Dated pages', body: 'A page nobody has checked says so.' },
      { title: 'For people and machines', body: 'Structured so that tools can read it as easily as developers.' },
      { title: 'Open licences', body: 'Text under CC BY-SA 4.0, code samples under CC0 1.0.' },
    ],
    facts: [
      { label: 'Price', value: 'Free' },
      { label: 'Coverage', value: 'No reference pages published yet' },
    ],
    audience: 'Developers and the tools they use.',
  },
  {
    slug: 'zueat',
    name: 'ZuEat',
    category: CATEGORY.business,
    stage: 'planned',
    stageNote: 'Designed, not built yet. Talk to us if you want to help shape it.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Planned' },
    tagline: 'QR ordering and a kitchen screen for sit-down restaurants.',
    seoTitle: 'ZuEat: QR Ordering for Restaurants',
    seoDescription:
      'QR ordering, a kitchen screen and split bills for sit-down restaurants, planned to keep working when the internet drops. Not built yet.',
    platforms: ['Web app'],
    logo: logo('zueat'),
    shots: [],
    links: [CONTACT],
    problem:
      'Orders are taken on paper, shouted at the kitchen and lost. Guests wave for attention, and splitting the bill takes longer than dessert.',
    approach:
      'Guests will order from their own phone while the kitchen works from a screen. The plan runs on the restaurant’s own network, so service carries on when the internet drops.',
    features: [
      { title: 'Kitchen screen first', body: 'Tickets that are legible, timed and never lost.' },
      { title: 'Order from the table', body: 'A QR code opens the menu, bound to that table.' },
      { title: 'Split the bill', body: 'Evenly or by item, paid at the table.' },
    ],
    facts: [{ label: 'Status', value: 'Planning' }],
    audience: 'Single-location restaurants and cafes.',
  },
  {
    slug: 'wequeue',
    name: 'WeQueue',
    category: CATEGORY.business,
    stage: 'planned',
    stageNote: 'Designed, not built yet. Talk to us if you want to help shape it.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Planned' },
    tagline: 'The waiting room, moved to the customer’s phone.',
    seoTitle: 'WeQueue: Live Queue for Walk-in Businesses',
    seoDescription:
      'Let customers join a queue from a QR code and watch their place move. Planned for clinics, salons, barbershops and labs. Not built yet.',
    platforms: ['Web app'],
    shots: [],
    links: [CONTACT],
    problem: 'People sit on a bench with no idea when their turn is, get bored and leave.',
    approach:
      'Customers will join from a QR code and watch their place move. Waiting times will come only from that venue’s own measured visits, and stay hidden until there are enough to trust.',
    features: [
      { title: 'Live position', body: 'Your place in the line, updated as it moves.' },
      { title: 'Honest estimates', body: 'Always a range, never a guess.' },
      { title: 'Missed-call reply', body: 'A caller who rings out gets a message with the next free slot.' },
    ],
    facts: [{ label: 'Status', value: 'Planning' }],
    audience: 'Clinics, salons, barbershops and labs.',
  },
  {
    slug: 'weloyal',
    name: 'WeLoyal',
    category: CATEGORY.business,
    stage: 'planned',
    stageNote: 'Designed, not built yet. Talk to us if you want to help shape it.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Planned' },
    tagline: 'Loyalty cards that live in Apple Wallet and Google Wallet.',
    seoTitle: 'WeLoyal: Loyalty Cards in Phone Wallets',
    seoDescription:
      'Shop loyalty cards that live in Apple Wallet and Google Wallet, with no app to install. Planned for cafes, salons and gyms. Not built yet.',
    platforms: ['Apple Wallet', 'Google Wallet'],
    shots: [],
    links: [CONTACT],
    problem: 'Nobody installs an app for a cafe, and the paper stamp card is always at home.',
    approach:
      'A customer will scan a code and add the shop’s card to the wallet already on their phone. Staff scan it to add a stamp, and the card updates by itself.',
    features: [
      { title: 'No app to install', body: 'Scan, type a name, done.' },
      { title: 'Stamps, points or tiers', body: 'One clear scheme per shop.' },
      { title: 'Double-stamp protection', body: 'The same card cannot be stamped twice in a row.' },
    ],
    facts: [{ label: 'Status', value: 'Planning' }],
    audience: 'Cafes, bakeries, salons and gyms.',
  },
  {
    slug: 'weshots',
    name: 'WeShots',
    category: CATEGORY.business,
    stage: 'planned',
    stageNote: 'On paper only, and waiting on a privacy and legal review.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Planned' },
    tagline: 'Event photos delivered to the guests who are in them.',
    seoTitle: 'WeShots: Event Photo Galleries for Guests',
    seoDescription:
      'Branded event galleries that help guests find their own photos, only if they opt in. Planned, and waiting on a privacy review.',
    platforms: ['Web app'],
    shots: [],
    links: [CONTACT],
    problem: 'A wedding guest is in forty of ten thousand photos, and a shared drive link is no way to find them.',
    approach:
      'The first version is a branded gallery for photographers. Matching guests to their photos will be added only if the privacy review clears it, and only for guests who opt in.',
    features: [
      { title: 'Branded gallery', body: 'The photographer’s name and logo, instead of a drive link.' },
      { title: 'Opt-in only', body: 'No face is processed until a guest asks for it.' },
      { title: 'Book the photographer', body: 'One clear button for guests planning their own event.' },
    ],
    facts: [{ label: 'Status', value: 'Planning, pending review' }],
    audience: 'Wedding and event photographers.',
  },
  {
    slug: 'forge-gym-template',
    name: 'Forge',
    category: CATEGORY.templates,
    stage: 'live',
    stageNote: 'One-time payment. Try every page in the live preview first.',
    price: 'paid',
    priceInr: 99900,
    delivery: 'store',
    action: { verb: 'Buy', note: 'Website template' },
    steps: [
      'Open index.html to see the site. There is nothing to build or install.',
      'Change the text in the HTML files, and the colours in one block at the top of style.css.',
      'Upload the folder to any web host.',
    ],
    tagline: 'A bold five-page website for gyms and strength clubs.',
    seoTitle: 'Forge: Gym Website Template in HTML & CSS',
    seoDescription:
      'A five-page gym website template with a filterable class timetable, monthly and yearly prices and a free trial form. Plain HTML, CSS and JavaScript.',
    platforms: ['HTML', 'CSS', 'JavaScript'],
    logo: logo('forge-gym-template'),
    demoUrl: '/demos/gym/index.html',
    shots: [
      shot('forge-gym-template', 1, 'Forge gym template home page: Get strong. Stay strong.', 'Home'),
      shot('forge-gym-template', 2, 'Forge class timetable with filters', 'Class timetable'),
      shot('forge-gym-template', 3, 'Forge membership plans with a monthly and yearly switch', 'Memberships'),
      shot('forge-gym-template', 4, 'Forge coaches page', 'Coaches'),
    ],
    links: [],
    problem: 'Most gym sites hide the two things people look for, class times and prices, behind a contact form.',
    approach: 'Forge puts both one tap away. The timetable filters by type and time of day, prices switch between monthly and yearly, and every page leads to a free trial.',
    features: [
      { title: 'Filterable timetable', body: 'Visitors narrow classes by type, morning, evening or weekend.' },
      { title: 'Price switch', body: 'Show monthly and yearly prices in the same place.' },
      { title: 'Open now', body: 'Reads your hours and says whether the gym is open.' },
      { title: 'No framework', body: 'Plain HTML, CSS and JavaScript. No build step and no subscription.' },
      { title: 'Easy to recolour', body: 'Every colour and font sits in one block at the top of the stylesheet.' },
      { title: 'Checked for accessibility', body: 'Every page passes automated WCAG 2.1 AA checks, on phone and desktop.' },
    ],
    contents: [
      'Five pages: Home, Classes, Memberships, Coaches, Contact',
      'One stylesheet and one small script',
      'README with editing, form and launch steps',
      'Font files and their licences',
    ],
    facts: [
      { label: 'Libraries', value: 'None' },
      { label: 'Fonts', value: 'Included, under the SIL Open Font License' },
      { label: 'Photos', value: 'Not included. Drawings mark where yours go' },
    ],
    audience: 'Gyms, strength clubs and personal trainers.',
  },
  {
    slug: 'meadow-school-template',
    name: 'Meadow',
    category: CATEGORY.templates,
    stage: 'live',
    stageNote: 'One-time payment. Try every page in the live preview first.',
    price: 'paid',
    priceInr: 99900,
    delivery: 'store',
    action: { verb: 'Buy', note: 'Website template' },
    steps: [
      'Open index.html to see the site. There is nothing to build or install.',
      'Change the text in the HTML files, and the colours in one block at the top of style.css.',
      'Upload the folder to any web host.',
    ],
    tagline: 'A cheerful five-page website for schools and nurseries.',
    seoTitle: 'Meadow: School Website Template in HTML & CSS',
    seoDescription:
      'A cheerful five-page school website template with admissions steps, a fees table, a filterable calendar and a visit form. Plain HTML, CSS and JavaScript.',
    platforms: ['HTML', 'CSS', 'JavaScript'],
    logo: logo('meadow-school-template'),
    demoUrl: '/demos/school/index.html',
    shots: [
      shot('meadow-school-template', 1, 'Meadow school template home page with colourful tile illustrations', 'Home'),
      shot('meadow-school-template', 2, 'Meadow learning page with three stages', 'Learning'),
      shot('meadow-school-template', 3, 'Meadow admissions page with four steps and fees', 'Admissions'),
      shot('meadow-school-template', 4, 'Meadow school life page with clubs and calendar', 'School life'),
    ],
    links: [],
    problem: 'Parents visit a school website to find fees, dates and how to apply. They often leave with a PDF from two years ago.',
    approach: 'Meadow answers those questions on the page: four admission steps, one clear fees table, and a calendar parents can filter by terms, holidays or events.',
    features: [
      { title: 'Admissions in four steps', body: 'From first visit to first day, with the documents to bring.' },
      { title: 'Filterable calendar', body: 'Terms, holidays and events in one list.' },
      { title: 'Drawn from tiles', body: 'A set of illustrations you can recolour and rearrange.' },
      { title: 'No framework', body: 'Plain HTML, CSS and JavaScript. No build step and no subscription.' },
      { title: 'Easy to recolour', body: 'Every colour and font sits in one block at the top of the stylesheet.' },
      { title: 'Checked for accessibility', body: 'Every page passes automated WCAG 2.1 AA checks, on phone and desktop.' },
    ],
    contents: [
      'Five pages: Home, Learning, Admissions, School life, Contact',
      'One stylesheet and one small script',
      'README with editing, form and launch steps',
      'Font files and their licences',
    ],
    facts: [
      { label: 'Libraries', value: 'None' },
      { label: 'Fonts', value: 'Included, under the SIL Open Font License' },
      { label: 'Photos', value: 'Not included. Drawings mark where yours go' },
    ],
    audience: 'Schools, nurseries and coaching centres.',
  },
  {
    slug: 'tend-clinic-template',
    name: 'Tend',
    category: CATEGORY.templates,
    stage: 'live',
    stageNote: 'One-time payment. Try every page in the live preview first.',
    price: 'paid',
    priceInr: 99900,
    delivery: 'store',
    action: { verb: 'Buy', note: 'Website template' },
    steps: [
      'Open index.html to see the site. There is nothing to build or install.',
      'Change the text in the HTML files, and the colours in one block at the top of style.css.',
      'Upload the folder to any web host.',
    ],
    tagline: 'A calm five-page website for clinics and doctors.',
    seoTitle: 'Tend: Clinic Website Template in HTML & CSS',
    seoDescription:
      'A calm five-page clinic website template with services and fees, doctor profiles, opening hours and an appointment form. Plain HTML, CSS, JavaScript.',
    platforms: ['HTML', 'CSS', 'JavaScript'],
    logo: logo('tend-clinic-template'),
    demoUrl: '/demos/clinic/index.html',
    shots: [
      shot('tend-clinic-template', 1, 'Tend clinic template home page: A doctor who has time for you', 'Home'),
      shot('tend-clinic-template', 2, 'Tend services and fees page', 'Services and fees'),
      shot('tend-clinic-template', 3, 'Tend doctors page with filters', 'Doctors'),
      shot('tend-clinic-template', 4, 'Tend appointment request page', 'Appointments'),
    ],
    links: [],
    problem: 'Somebody who feels unwell should not have to hunt for a phone number, a price or whether you are open.',
    approach: 'Tend keeps the phone number, address and opening status right under the headline. Fees are listed openly, and the appointment form asks only what a receptionist needs.',
    features: [
      { title: 'Appointment requests', body: 'Day, time and doctor, without asking for symptoms online.' },
      { title: 'Doctor directory', body: 'Filter by speciality, with working days for each doctor.' },
      { title: 'Fees in the open', body: 'A clear list of visits, tests and prices.' },
      { title: 'No framework', body: 'Plain HTML, CSS and JavaScript. No build step and no subscription.' },
      { title: 'Easy to recolour', body: 'Every colour and font sits in one block at the top of the stylesheet.' },
      { title: 'Checked for accessibility', body: 'Every page passes automated WCAG 2.1 AA checks, on phone and desktop.' },
    ],
    contents: [
      'Five pages: Home, Services, Doctors, Appointments, Contact',
      'One stylesheet and one small script',
      'README with editing, form and launch steps',
      'Font files and their licences',
    ],
    facts: [
      { label: 'Libraries', value: 'None' },
      { label: 'Fonts', value: 'Included, under the SIL Open Font License' },
      { label: 'Photos', value: 'Not included. Drawings mark where yours go' },
    ],
    audience: 'Clinics, dentists, physiotherapists and small practices.',
  },
  {
    slug: 'crumb-cafe-template',
    name: 'Crumb',
    category: CATEGORY.templates,
    stage: 'live',
    stageNote: 'Free download. Use it on as many websites as you like.',
    price: 'free',
    delivery: 'store',
    action: { verb: 'Download', note: 'Free template' },
    steps: [
      'Open index.html to see the site. There is nothing to build or install.',
      'Change the text in the HTML files, and the colours in one block at the top of style.css.',
      'Upload the folder to any web host.',
    ],
    tagline: 'A free one-page website for cafes and bakeries.',
    seoTitle: 'Crumb: Free Cafe Website Template in HTML',
    seoDescription:
      'A free one-page cafe website template with a filterable menu, opening hours and a table booking form. Plain HTML, CSS and JavaScript, ready to edit.',
    platforms: ['HTML', 'CSS', 'JavaScript'],
    logo: logo('crumb-cafe-template'),
    demoUrl: '/demos/cafe/index.html',
    shots: [
      shot('crumb-cafe-template', 1, 'Crumb cafe template home page: There is always cake', 'The top of the page'),
      shot('crumb-cafe-template', 2, 'Crumb cafe menu with filters', 'The menu'),
    ],
    primaryLink: { label: 'Download the ZIP', href: '/downloads/crumb-cafe-template-1.0.0.zip' },
    links: [],
    problem: 'A small cafe needs a menu, opening hours and a way to book. It does not need a monthly website bill.',
    approach: 'Crumb fits all of it on one page you can edit in an afternoon. It is the same quality as our paid templates, so you can see how we work before you buy one.',
    features: [
      { title: 'Menu with filters', body: 'Drinks, bakes, plates and vegan dishes.' },
      { title: 'Table bookings', body: 'A short form that opens in your email, or posts to a form service.' },
      { title: 'Open now', body: 'Reads your hours and tells visitors whether to come.' },
      { title: 'No framework', body: 'Plain HTML, CSS and JavaScript. No build step and no subscription.' },
      { title: 'Easy to recolour', body: 'Every colour and font sits in one block at the top of the stylesheet.' },
      { title: 'Checked for accessibility', body: 'Every page passes automated WCAG 2.1 AA checks, on phone and desktop.' },
    ],
    contents: [
      'One page with menu, story, hours and bookings',
      'One stylesheet and one small script',
      'README with editing, form and launch steps',
      'Font files and their licences',
    ],
    facts: [
      { label: 'Libraries', value: 'None' },
      { label: 'Fonts', value: 'Included, under the SIL Open Font License' },
      { label: 'Photos', value: 'Not included. Drawings mark where yours go' },
    ],
    audience: 'Cafes, bakeries and food trucks.',
  },
  {
    slug: 'local-business-bundle',
    name: 'Local Business Bundle',
    category: CATEGORY.bundles,
    stage: 'live',
    stageNote: 'One-time payment. Each template also has its own live preview.',
    price: 'paid',
    priceInr: 249900,
    delivery: 'store',
    action: { verb: 'Buy', note: 'Three templates' },
    includes: ['forge-gym-template', 'meadow-school-template', 'tend-clinic-template'],
    tagline: 'The gym, school and clinic templates together, for less than buying each one.',
    seoTitle: 'Local Business Website Template Bundle',
    seoDescription:
      'Three HTML website templates in one bundle: Forge for gyms, Meadow for schools and Tend for clinics. Fifteen pages, one payment, no subscription.',
    platforms: ['HTML', 'CSS', 'JavaScript'],
    shots: [shot('local-business-bundle', 1, 'Home pages of the gym, school and clinic website templates', 'Tend, Meadow and Forge')],
    links: [],
    problem:
      'If you build websites for local businesses, every client is a different trade, and starting from a blank page each time eats the budget.',
    approach:
      'The bundle gives you three finished starting points with the same file structure. Learn one and you know them all, but no two of your clients end up with the same-looking site.',
    features: [
      { title: 'Fifteen pages', body: 'Five each for a gym, a school and a clinic.' },
      { title: 'Three separate licenses', body: 'Each template gets its own key, so you can use them for different clients.' },
      { title: 'One way of working', body: 'Same structure, same script, same way to change colours and forms.' },
    ],
    facts: [
      { label: 'Payment', value: 'Once' },
      { label: 'Download', value: 'Each template as its own ZIP, from your dashboard' },
    ],
    audience: 'Freelancers and agencies who build for local businesses.',
  },
  {
    slug: 'site-checkup-agency',
    name: 'Site Checkup Agency',
    category: CATEGORY.wordpress,
    stage: 'planned',
    stageNote: 'A paid add-on we are planning. The free plugin stays complete without it.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Pro add-on' },
    tagline: 'The Pro add-on to Site Checkup, for teams who look after many WordPress sites.',
    seoTitle: 'Site Checkup Agency: WordPress Security Pro',
    seoDescription:
      'A planned Pro add-on for Site Checkup: one dashboard for all client sites, automatic vulnerability alerts and reports with your own logo. Not out yet.',
    platforms: ['WordPress'],
    logo: logo('site-checkup'),
    shots: [],
    links: [{ label: 'See the free plugin', href: '/products/site-checkup' }],
    problem:
      'Site Checkup looks after one site at a time. An agency with forty clients still has to open forty dashboards, and send forty reports by hand.',
    approach:
      'The add-on will bring every client site into one place and do the repeating work on a schedule. It will be a separate plugin, so nothing in the free version is taken away or locked.',
    features: [
      { title: 'All sites in one view', body: 'Central management across your client sites.' },
      { title: 'Vulnerability alerts', body: 'Checks in the background, with email or Slack alerts.' },
      { title: 'Your logo on reports', body: 'White-label reports, sent to clients every week or month.' },
      { title: 'Your own checklist', body: 'Add the steps your agency always does, with your own notes.' },
    ],
    facts: [{ label: 'Status', value: 'Planning. Features may change before release' }],
    audience: 'Agencies and freelancers with WordPress care plans.',
  },
  {
    slug: 'agency-pack',
    name: 'Agency Pack',
    category: CATEGORY.bundles,
    stage: 'planned',
    stageNote: 'Opens for sale when Site Checkup Agency is ready.',
    price: 'unlisted',
    action: { verb: 'View', note: 'Pro bundle' },
    includes: ['site-checkup-agency', 'forge-gym-template', 'meadow-school-template', 'tend-clinic-template'],
    tagline: 'Build client sites and look after them: every paid template plus the Pro security add-on.',
    seoTitle: 'Agency Pack: Templates & WordPress Pro Bundle',
    seoDescription:
      'A planned bundle for web agencies: all three business website templates plus the Site Checkup Agency add-on for WordPress. Not on sale yet.',
    platforms: ['HTML', 'WordPress'],
    shots: [],
    links: [{ label: 'See the template bundle', href: '/products/local-business-bundle' }],
    problem: 'Agencies buy tools one at a time, from different sellers, with different license rules for each.',
    approach:
      'One purchase from one maker: the templates to start a client’s website, and the add-on to keep their WordPress site safe afterwards.',
    features: [
      { title: 'All paid templates', body: 'Forge, Meadow and Tend.' },
      { title: 'Site Checkup Agency', body: 'The Pro add-on, once it is released.' },
      { title: 'One license to read', body: 'The same terms for everything in the pack.' },
    ],
    facts: [{ label: 'Status', value: 'Planning. Price announced at release' }],
    audience: 'Web agencies and busy freelancers.',
  },
];

export const LIVE_CATALOG = WEFIK_CATALOG.filter((p) => p.stage === 'live');
export const UPCOMING_CATALOG = WEFIK_CATALOG.filter((p) => p.stage !== 'live');

export const STAGE_LABEL: Record<ProductStage, string> = {
  live: 'Live',
  building: 'In progress',
  planned: 'Coming soon',
};

export function getCatalogProduct(slug: string): WefikProduct | undefined {
  return WEFIK_CATALOG.find((p) => p.slug === slug);
}
