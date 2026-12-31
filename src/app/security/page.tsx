import { Metadata } from 'next';
import Link from 'next/link';
import { SecurityReportForm } from '@/components/security/security-report-form';
import { AFFECTED_ASSETS } from '@/lib/security-assets';
import { RESPONSE_TARGETS, SECURITY_EMAIL } from '@/lib/security-report';
import { LIVE_CATALOG } from '@/lib/data/wefik-catalog';

export const metadata: Metadata = {
  title: 'Report a Security Issue',
  description:
    "Wefik World's vulnerability disclosure policy: scope, testing rules, safe harbour and response times, with a form to report a security issue in the marketplace or any WEFIK product.",
  alternates: { canonical: 'https://www.wefik.world/security' },
};

const H2 = 'scroll-mt-24 text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl';
const H3 = 'text-base font-semibold text-[var(--text)]';
const LIST = 'list-disc space-y-2 pl-5';
const LINK = 'font-medium text-[var(--text)] underline underline-offset-2 hover:text-deep-green dark:hover:text-lime';

const SECTIONS = [
  { id: 'commitment', title: '1. Our commitment' },
  { id: 'scope', title: '2. Scope' },
  { id: 'out-of-scope', title: '3. Out of scope' },
  { id: 'rules', title: '4. Rules of engagement' },
  { id: 'safe-harbour', title: '5. Safe harbour' },
  { id: 'process', title: '6. What happens next' },
  { id: 'disclosure', title: '7. Disclosure and credit' },
  { id: 'data', title: '8. How we handle your report' },
  { id: 'report', title: '9. Submit a report' },
];

const OUT_OF_SCOPE = [
  'Denial-of-service, load or stress testing.',
  'Social engineering or phishing of WEFIK staff, customers or partners.',
  'Physical attacks on offices or devices.',
  'Scanner output without a working proof of concept.',
  'Missing security headers, cookie flags or TLS settings with no demonstrated impact.',
  'Missing or weak SPF, DKIM or DMARC records.',
  'Clickjacking on pages with no sensitive actions, and CSRF on logout.',
  'Self-XSS, or issues that need a victim to paste code into their own browser.',
  'Rate limiting on non-authentication endpoints, and email enumeration with no further impact.',
  'Issues only in outdated or unsupported browsers.',
  'Vulnerabilities in third-party services we rely on, such as our payment processor, hosting, database or email provider. Report those to the vendor directly.',
  'Real purchases made to test checkout, or using stolen payment details. Use the test flow only.',
];

const DO = [
  'Use only accounts you own or test accounts you create yourself.',
  'Stop as soon as you have confirmed the issue, and report it straight away.',
  'Access only the minimum data needed to prove the issue, and delete anything you obtained once reported.',
  'Keep your testing to a pace that does not affect other customers.',
  'Give us reasonable time to fix the issue before you share anything.',
];

const DONT = [
  "Access, change or keep other customers' data, orders or licence keys.",
  'Download paid products you have not bought, or share licence keys.',
  'Run tests that could interrupt a service, or send spam.',
  'Upload malware, open backdoors, or keep access after finding an issue.',
  'Demand payment or threaten disclosure. That is extortion, not research.',
  'Break any applicable law, including the Information Technology Act, 2000 (India).',
];

export default function SecurityPage() {
  const productNames = LIVE_CATALOG.map((p) => p.name).join(', ');
  return (
    <div className="w-full min-h-screen pt-[calc(var(--header-height)+2rem)] pb-20 bg-[var(--bg)] border-b border-[var(--border)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs text-[var(--muted)] mb-8">
          <Link href="/" className="hover:text-[var(--text)] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[var(--text)] font-semibold">Security</span>
        </nav>

        <div className="cf-card p-8 sm:p-12 mb-10">
          <span className="eyebrow text-[var(--brand)]">Security</span>
          <h1 className="text-[36px] sm:text-[52px] leading-[1.05] font-medium text-[var(--text)] tracking-[-0.035em] mt-1">
            Report a Security Issue
          </h1>
          <p className="text-[var(--muted)] mt-4 text-[16px] leading-relaxed">
            Found a vulnerability in Wefik World or one of our products? Thank you for telling us. This page explains what
            you may test, how to do it safely, and what you can expect from us.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#report" className="inline-flex h-11 items-center rounded-xl bg-[var(--text)] px-6 text-[15px] font-semibold text-[var(--bg)]">
              Submit a report
            </a>
            <a href="/.well-known/security.txt" className="inline-flex h-11 items-center rounded-xl border border-[var(--border)] px-6 text-[15px] font-medium text-[var(--text)] hover:border-[var(--muted)]">
              security.txt
            </a>
          </div>
          <p className="text-[var(--muted)] mt-6 text-[15px]">
            Last updated: <span className="font-semibold text-[var(--text)]">December 31, 2026</span>
          </p>
        </div>

        <div className="cf-card p-6 mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text)] mb-3">On this page</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="text-[var(--muted)] hover:text-deep-green dark:hover:text-lime transition-colors">
                {s.title}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-14 text-[16px] text-[var(--muted)] leading-[1.75]">
          <section className="space-y-3">
            <h2 id="commitment" className={H2}>1. Our commitment</h2>
            <p>
              Wefik World is the marketplace of Wefik Agency (wefik.in), where people buy, download and license our
              products. Keeping their accounts, payments and licences safe matters to us. We welcome good-faith reports
              from researchers, customers and anyone else, and treat every one seriously and respectfully. By testing or
              sending a report, you agree to follow this policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id="scope" className={H2}>2. Scope</h2>
            <ul className={LIST}>
              <li><strong className="text-[var(--text)]">wefik.world</strong>: the marketplace, accounts, checkout, licences and downloads.</li>
              <li><strong className="text-[var(--text)]">Subdomains of wefik.world</strong> that we operate.</li>
              <li><strong className="text-[var(--text)]">Our products</strong>: {productNames}, including the code you download or install.</li>
            </ul>
            <p>
              Issues on wefik.in, our agency site, are handled under its own policy at{' '}
              <a href="https://www.wefik.in/security" className={LINK}>wefik.in/security</a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id="out-of-scope" className={H2}>3. Out of scope</h2>
            <ul className={LIST}>
              {OUT_OF_SCOPE.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 id="rules" className={H2}>4. Rules of engagement</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <h3 className={H3}>Please do</h3>
                <ul className={LIST}>{DO.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="space-y-2">
                <h3 className={H3}>Please don&apos;t</h3>
                <ul className="list-disc space-y-2 pl-5 marker:text-rose-500">{DONT.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 id="safe-harbour" className={H2}>5. Safe harbour</h2>
            <p>If you make a good-faith effort to follow this policy, we will consider your research authorised, and:</p>
            <ul className={LIST}>
              <li>we will not take legal action against you, or ask law enforcement to, for that research;</li>
              <li>we will not treat it as a breach of our Terms, to the extent they would otherwise forbid it;</li>
              <li>if a third party acts against you for research that followed this policy, we will make it known that you acted with our authorisation.</li>
            </ul>
            <p>
              Safe harbour covers only the systems in scope, and only while you follow the rules above. If you&apos;re
              unsure whether something is allowed, ask first at{' '}
              <a href={`mailto:${SECURITY_EMAIL}`} className={LINK}>{SECURITY_EMAIL}</a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 id="process" className={H2}>6. What happens next</h2>
            <p>Every report gets a reference number. These are the times we aim for:</p>
            <div className="overflow-hidden rounded-xl border border-[var(--border)]">
              <table className="w-full text-left text-[15px]">
                <caption className="sr-only">Response time targets</caption>
                <thead className="bg-[var(--surface-2)] text-[var(--text)]">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Step</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Target</th>
                  </tr>
                </thead>
                <tbody>
                  {RESPONSE_TARGETS.map(([step, time]) => (
                    <tr key={step} className="border-t border-[var(--border)]">
                      <td className="px-4 py-3">{step}</td>
                      <td className="px-4 py-3 font-medium text-[var(--text)]">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 id="disclosure" className={H2}>7. Disclosure and credit</h2>
            <p>
              We follow coordinated disclosure. Please keep the details private until we confirm a fix, or 90 days after
              your report, whichever comes first. If we need longer, we will explain why and agree a date with you.
            </p>
            <p>
              We don&apos;t run a paid bug bounty at the moment, and nothing here promises a reward. With your permission,
              we are happy to thank you publicly once the issue is fixed.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id="data" className={H2}>8. How we handle your report</h2>
            <p>
              Reports are seen only by the people working on them. We use your contact details only to discuss your report
              and, if you ask, to credit you. See our <Link href="/privacy" className={LINK}>Privacy Policy</Link> for more.
            </p>
          </section>

          <section className="space-y-5">
            <div className="space-y-3">
              <h2 id="report" className={H2}>9. Submit a report</h2>
              <p>
                Fields marked * are required. Don&apos;t include other people&apos;s personal data. Prefer email? Write to{' '}
                <a href={`mailto:${SECURITY_EMAIL}`} className={LINK}>{SECURITY_EMAIL}</a> with &ldquo;Security&rdquo; in the subject.
              </p>
            </div>
            <SecurityReportForm assets={AFFECTED_ASSETS} />
          </section>
        </div>
      </div>
    </div>
  );
}
