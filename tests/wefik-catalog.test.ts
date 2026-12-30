import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { WEFIK_CATALOG, LIVE_CATALOG } from '../src/lib/data/wefik-catalog';
import { CLIENT_QUOTES } from '../src/lib/data/client-quotes';
import { withCatalog, isCatalogOnly, isStoreDelivered } from '../src/lib/data/catalog-products';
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
    assert.ok(p.primaryLink || p.price === 'paid', `${p.slug} needs a link or a price`);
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
  assert.equal(paid.action_label, 'Buy');
});

test('catalogue products carry no ratings and unlisted prices are never called free', () => {
  for (const p of withCatalog([])) assert.equal(p.rating_count + p.rating_avg + p.download_count, 0);
  const free = withCatalog([], { isFree: true }).map((p) => p.slug);
  assert.ok(free.includes('wekids'));
  assert.ok(!free.includes('wedesk'));
});

test('claiming and buying are only for products this shop delivers', () => {
  assert.equal(isStoreDelivered({ id: 'db-1', slug: 'site-checkup' }), false);
  assert.equal(isStoreDelivered({ id: 'db-1', slug: 'weclip' }), false);
  assert.equal(isStoreDelivered({ id: 'db-1', slug: 'forge-gym-template' }), true);
  assert.equal(isStoreDelivered({ id: 'catalog:forge-gym-template', slug: 'forge-gym-template' }), false);
  for (const p of WEFIK_CATALOG) {
    if (p.price === 'paid') assert.ok(p.delivery === 'store' && p.priceInr, `${p.slug} is paid but cannot be sold`);
    if (p.action.verb === 'Install' || p.action.verb === 'Download') assert.ok(p.steps, `${p.slug} needs steps`);
    if (p.demoUrl) assert.ok(inPublic(p.demoUrl), p.demoUrl);
    for (const slug of p.includes ?? []) assert.ok(WEFIK_CATALOG.some((x) => x.slug === slug), slug);
  }
});

test('a paid product goes on sale when its database row appears', () => {
  const before = withCatalog([]).find((p) => p.slug === 'forge-gym-template')!;
  assert.equal(before.on_sale, false);
  assert.equal(before.action_label, 'Preview');
  const dbRow = row({ slug: 'forge-gym-template', is_free: false, price_inr: 129900 });
  const after = withCatalog([dbRow]).find((p) => p.slug === 'forge-gym-template')!;
  assert.equal(after.on_sale, undefined);
  assert.equal(after.action_label, 'Buy');
  assert.equal(after.price_inr, 129900);
});

test('a bundle costs less than its parts', () => {
  for (const b of LIVE_CATALOG.filter((p) => p.includes)) {
    const parts = b.includes!.reduce((sum, slug) => sum + (WEFIK_CATALOG.find((p) => p.slug === slug)!.priceInr ?? 0), 0);
    assert.ok(b.priceInr! < parts, b.slug);
  }
});
