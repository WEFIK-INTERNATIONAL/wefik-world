'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Download, ExternalLink, Link2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SafeImage } from '@/components/ui/safe-image';
import { Frame } from '@/components/layout/frame';
import {
  ASSET_GROUPS,
  BRAND_COLOURS,
  BRAND_HEX,
  BRAND_RULES,
  PRODUCT_LOGOS,
  TYPEFACES,
  type BrandAsset,
} from '@/lib/brand';

const SITE = 'https://www.wefik.world';
const COPIED_MS = 1800;

type CopyFn = (id: string, text: string, said: string) => Promise<void>;
interface CopyState {
  copiedId: string | null;
  copy: CopyFn;
}

/** One copy state for the page: the last thing copied shows "Copied" and is announced once. */
function useCopy() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy: CopyFn = async (id, text, said) => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setMessage(`${said} copied`);
    } catch {
      setCopiedId(null);
      setMessage(`Your browser blocked copying. The value is: ${text}`);
    }
    timer.current = setTimeout(() => setCopiedId(null), COPIED_MS);
  };

  return { copiedId, message, copy };
}

function CopyButton({ id, text, said, icon: Icon = Copy, children, copiedId, copy }: CopyState & {
  id: string;
  text: string | (() => Promise<string>);
  said: string;
  icon?: typeof Copy;
  children: React.ReactNode;
}) {
  const done = copiedId === id;
  return (
    <Button
      variant="outline"
      size="sm"
      aria-label={`Copy ${said}`}
      onClick={async () => copy(id, typeof text === 'string' ? text : await text(), said)}
    >
      {done ? <Check aria-hidden="true" /> : <Icon aria-hidden="true" />}
      {done ? 'Copied' : children}
    </Button>
  );
}

function AssetCard({ asset, ...state }: CopyState & { asset: BrandAsset }) {
  const svg = asset.files.find((f) => f.href.endsWith('.svg'));
  const stage = asset.tone === 'dark' ? 'bg-[var(--logo-tile-dark)]' : 'bg-[var(--logo-tile)]';

  return (
    <li id={asset.id} className="cf-card scroll-mt-24 flex flex-col overflow-hidden">
      <div className={`flex items-center justify-center border-b border-[var(--border)] ${asset.opaque ? 'relative aspect-[1200/630] bg-[var(--surface-2)]' : `h-48 p-8 ${stage}`}`}>
        <SafeImage
          src={asset.preview}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          unoptimized={asset.preview.endsWith('.svg')}
          sizes="(min-width: 1024px) 600px, 92vw"
          className={asset.opaque ? 'absolute inset-0 w-full h-full object-contain' : 'max-h-full w-auto max-w-full object-contain'}
        />
      </div>
      <div className="p-4 flex flex-1 flex-col gap-4">
        <div>
          <h3 className="font-medium text-[var(--text-primary)]">{asset.name}</h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{asset.use}</p>
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {asset.files.map((file) => (
            <Button key={file.href} asChild size="sm">
              <a href={file.href} download aria-label={`Download ${asset.name} as ${file.label}`}>
                <Download aria-hidden="true" />
                {file.label}
              </a>
            </Button>
          ))}
          {svg && (
            <CopyButton {...state} id={`${asset.id}-svg`} said={`${asset.name} SVG code`} text={async () => (await fetch(svg.href)).text()}>
              SVG code
            </CopyButton>
          )}
          <CopyButton {...state} id={`${asset.id}-link`} said={`${asset.name} file address`} icon={Link2} text={`${SITE}${asset.files[0].href}`}>
            Link
          </CopyButton>
        </div>
      </div>
    </li>
  );
}

function Section({ id, title, note, children }: { id: string; title: string; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.035em] text-[var(--text-primary)]">{title}</h2>
      {note && <p className="mt-2 max-w-[65ch] text-[var(--text-secondary)]">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

const NAV = [
  ...ASSET_GROUPS.map(({ id, title }) => ({ id, title })),
  { id: 'colours', title: 'Colours' },
  { id: 'type', title: 'Typography' },
  { id: 'products', title: 'Product logos' },
  { id: 'rules', title: 'Rules' },
];

export function BrandAssetsView() {
  const { copiedId, message, copy } = useCopy();
  const state = { copiedId, copy };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-16 sm:space-y-20">
      <div className="space-y-8">
        <nav aria-label="On this page" className="flex flex-wrap justify-center gap-2">
          {NAV.map((item) => (
            <Button key={item.id} asChild variant="secondary" size="sm">
              <a href={`#${item.id}`}>{item.title}</a>
            </Button>
          ))}
        </nav>
        <Frame className="cells grid md:grid-cols-2">
          <div className="p-6 sm:p-8">
            <h2 className="font-medium text-lg text-[var(--text-primary)]">Using these files</h2>
            <p className="mt-2 text-[var(--text-secondary)]">
              You may use them to refer to WEFIK World in articles, directories, partner pages and presentations, as long as you do not
              change them. They do not imply a partnership or an endorsement.
            </p>
          </div>
          <div className="p-6 sm:p-8">
            <h2 className="font-medium text-lg text-[var(--text-primary)]">Writing about WEFIK?</h2>
            <p className="mt-2 text-[var(--text-secondary)]">
              This page covers the marketplace. The agency behind it has its own logo, in the{' '}
              <a
                href="https://www.wefik.in/legal/brand-assets"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--brand)]"
              >
                WEFIK asset library
              </a>
              .
            </p>
          </div>
        </Frame>
      </div>

      {ASSET_GROUPS.map((group) => (
        <Section key={group.id} id={group.id} title={group.title} note={group.note}>
          <Frame className="cf-tray">
            <ul className="grid gap-2 md:grid-cols-2">
              {group.assets.map((asset) => (
                <AssetCard key={asset.id} asset={asset} {...state} />
              ))}
            </ul>
          </Frame>
        </Section>
      ))}

      <Section id="colours" title="Colours" note="Select any code to copy it. CMYK is a plain conversion, so ask your printer for a proof.">
        <Frame className="cf-tray">
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND_COLOURS.map((colour) => (
              <li key={colour.id} className="cf-card overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => copy(`${colour.id}-hex`, colour.hex, `${colour.name} ${colour.hex}`)}
                  aria-label={`Copy ${colour.name} hex code ${colour.hex}`}
                  style={{ background: colour.hex, color: colour.onDark ? BRAND_HEX.cream : BRAND_HEX.ink }}
                  className="h-28 w-full p-4 flex items-end justify-between font-mono text-sm cursor-pointer border-b border-[var(--border)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
                >
                  {copiedId === `${colour.id}-hex` ? 'Copied' : colour.hex}
                  {copiedId === `${colour.id}-hex` ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                </button>
                <div className="p-4 flex flex-1 flex-col">
                  <h3 className="font-medium text-[var(--text-primary)]">{colour.name}</h3>
                  <p className="mt-1 mb-4 text-sm text-[var(--text-secondary)]">{colour.role}</p>
                  <dl className="mt-auto space-y-1 text-xs">
                    {([['RGB', colour.rgb], ['HSL', colour.hsl], ['CMYK', colour.cmyk]] as const).map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between gap-2">
                        <dt className="text-[var(--text-secondary)]">{label}</dt>
                        <dd>
                          <button
                            type="button"
                            onClick={() => copy(`${colour.id}-${label}`, value, `${colour.name} ${label} value`)}
                            aria-label={`Copy ${colour.name} ${label} value ${value}`}
                            className="min-h-6 font-mono text-[var(--text-primary)] cursor-pointer hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--brand)]"
                          >
                            {copiedId === `${colour.id}-${label}` ? 'Copied' : value}
                          </button>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </Frame>
      </Section>

      <Section id="type" title="Typography" note="Both are free under the SIL Open Font License. The logo files are outlines, so they need no font.">
        <Frame className="cf-tray">
          <ul className="grid gap-2 md:grid-cols-2">
            {TYPEFACES.map((face) => (
              <li key={face.id} className="cf-card p-6 flex flex-col gap-4">
                <p className={`text-3xl sm:text-4xl text-[var(--text-primary)] ${face.mono ? 'font-mono' : 'font-display font-medium tracking-[-0.035em]'}`}>
                  {face.sample}
                </p>
                <div>
                  <h3 className="font-medium text-[var(--text-primary)]">{face.name}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {face.role}. {face.note}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Button asChild size="sm">
                    <a href={face.href} target="_blank" rel="noopener noreferrer" aria-label={`Get ${face.name} from Google Fonts`}>
                      <ExternalLink aria-hidden="true" />
                      Get the font
                    </a>
                  </Button>
                  <CopyButton {...state} id={`${face.id}-css`} said={`${face.name} CSS`} text={face.css}>
                    CSS
                  </CopyButton>
                </div>
              </li>
            ))}
          </ul>
        </Frame>
      </Section>

      <Section id="products" title="Product logos" note="Each product has its own mark. Follow its name for what it does.">
        <Frame className="cf-tray">
          <ul className="grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {PRODUCT_LOGOS.map((logo) => (
              <li key={logo.slug} className="cf-card overflow-hidden flex flex-col">
                <div className="h-28 p-6 flex items-center justify-center bg-[var(--logo-tile)] border-b border-[var(--border)]">
                  <SafeImage src={logo.href} alt={`${logo.name} logo`} width={128} height={64} unoptimized className="h-full w-auto max-w-full object-contain" />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <Link href={`/products/${logo.slug}`} className="text-sm font-medium text-[var(--text-primary)] hover:underline underline-offset-4">
                    {logo.name}
                  </Link>
                  <Button asChild variant="outline" size="sm">
                    <a href={logo.href} download={`${logo.slug}-logo.${logo.href.split('.').pop()}`} aria-label={`Download the ${logo.name} logo`}>
                      <Download aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Frame>
      </Section>

      <Section id="rules" title="Do and don’t">
        <Frame className="cells grid md:grid-cols-2">
          {([['Do', BRAND_RULES.do, Check], ['Don’t', BRAND_RULES.dont, X]] as const).map(([title, rules, Icon]) => (
            <div key={title} className="p-6 sm:p-8">
              <h3 className="font-medium text-lg text-[var(--text-primary)]">{title}</h3>
              <ul className="mt-4 space-y-3">
                {rules.map((rule) => (
                  <li key={rule} className="flex gap-3 text-[var(--text-secondary)]">
                    <Icon className={`mt-1 w-4 h-4 shrink-0 ${title === 'Do' ? 'text-[var(--brand)]' : 'text-[var(--text-primary)]'}`} aria-hidden="true" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Frame>
        <p className="mt-8 text-[var(--text-secondary)]">
          Need another format, or approval to use the logo another way? Email{' '}
          <a href="mailto:hello@wefik.world" className="text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--brand)]">
            hello@wefik.world
          </a>
          .
        </p>
      </Section>

      <p className="sr-only" role="status">{message}</p>
    </div>
  );
}
