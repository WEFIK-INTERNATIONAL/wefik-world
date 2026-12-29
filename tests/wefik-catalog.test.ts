import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { WEFIK_CATALOG, LIVE_CATALOG } from '../src/lib/data/wefik-catalog';
import { CLIENT_QUOTES } from '../src/lib/data/client-quotes';
import { withCatalog, isCatalogOnly } from '../src/lib/data/catalog-products';
import type { ProductData } from '../src/lib/data/fallback-products';

const css = fs.readFileSync('src/app/globals.css', 'utf8');
const inPublic = (path: string) => fs.existsSync(`public${path}`);

const row = (over: Partial<ProductData>): ProductData => ({
  id: 'db-1', title: 'DB title', slug: 'weclip', tagline: '', description: '', price_inr: 0, is_free: true,
  is_featured: true, is_bundle: false, thumbnail_url: '', tech_stack: [], rating_avg: 4.5, rating_count: 2,
  download_count: 0, ...over,
});

test('every product has a unique slug and files that exist', () => {
  assert.equal(new Set(WEFIK_CATALOG.map((p) => p.slug)).size, WEFIK_CATALOG.length);
  for (const p of WEFIK_CATALOG) {
    if (p.logo) {
      assert.ok(inPublic(p.logo), `${p.slug} logo`);
      assert.ok(css.includes(`[data-product="${p.slug}"]`), `${p.slug} has a logo but no brand colour`);
    }
    for (const s of p.shots) assert.ok(inPublic(s.src), s.src);
    for (const link of [p.primaryLink, ...p.links]) {
      if (link) assert.match(link.href, /^(https:\/\/|\/)/);
    }
  }
  for (const q of CLIENT_QUOTES) assert.ok(inPublic(q.photo), q.photo);
});

test('live products can be opened and seen; unreleased ones are not offered', () => {
  for (const p of LIVE_CATALOG) {
    assert.ok(p.primaryLink, `${p.slug} needs a link`);
    assert.ok(p.shots.length > 0, `${p.slug} needs a screenshot`);
  }
  const slugs = withCatalog([]).map((p) => p.slug);
  assert.deepEqual(slugs, LIVE_CATALOG.map((p) => p.slug));
});

test('the database keeps ids, prices and ratings', () => {
  const list = withCatalog([row({}), row({ id: 'db-2', slug: 'other', title: 'Other' })]);
  const weclip = list.find((p) => p.slug === 'weclip')!;
  assert.equal(weclip.id, 'db-1');
  assert.equal(weclip.rating_avg, 4.5);
  assert.equal(weclip.title, 'WeClip');
  assert.equal(isCatalogOnly(weclip), false);
  assert.equal(list.filter((p) => p.slug === 'weclip').length, 1);
  assert.equal(list.at(-1)!.slug, 'other');

  const paid = withCatalog([row({ is_free: false, price_inr: 99900 })]).find((p) => p.slug === 'weclip')!;
  assert.equal(paid.price_inr, 99900);
  assert.equal(paid.price_label, undefined);
  assert.equal(paid.footer_label, undefined);
});

test('catalogue products carry no ratings and unlisted prices are never called free', () => {
  for (const p of withCatalog([])) assert.equal(p.rating_count + p.rating_avg + p.download_count, 0);
  const free = withCatalog([], { isFree: true }).map((p) => p.slug);
  assert.ok(free.includes('wekids'));
  assert.ok(!free.includes('wedesk'));
});
