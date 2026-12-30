import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { withCatalog } from '../src/lib/data/catalog-products';
import { WEFIK_CATALOG } from '../src/lib/data/wefik-catalog';
import { getIndexablePagePaths, getPageMetadata, getPageProducts } from '../src/lib/seo/programmatic-pages';
import { CATEGORY_HUBS, USE_CASE_PAGES } from '../src/lib/seo/programmatic-data';
import { SEED_POSTS } from '../src/lib/sanity/seed-posts';

const products = withCatalog([]);
const read = (path: string) => fs.readFileSync(path, 'utf8');

test('only landing pages with real products are indexable', () => {
  assert.deepEqual(getIndexablePagePaths(products).sort(), [
    '/collections/essential-wordpress-plugins-for-agencies',
    '/free/html-templates',
    '/free/wordpress-plugins',
    '/html-templates',
    '/wordpress-plugins',
    '/wordpress-plugins/for-security',
  ]);
  const themes = getPageMetadata(CATEGORY_HUBS['wordpress-themes'], '/wordpress-themes', products);
  assert.deepEqual(themes.robots, { index: false, follow: true });
  const plugins = getPageMetadata(CATEGORY_HUBS['wordpress-plugins'], '/wordpress-plugins', products);
  assert.equal(plugins.robots, undefined);
});

test('a hub becomes indexable as soon as its first product exists', () => {
  const theme = { ...products[0], slug: 'new-theme', category: { name: 'WordPress Themes', slug: 'wordpress-themes' } };
  assert.ok(getIndexablePagePaths([...products, theme]).includes('/wordpress-themes'));
});

test('a narrow page never fills itself with unrelated products', () => {
  assert.deepEqual(getPageProducts(USE_CASE_PAGES['wordpress-plugins-for-speed'], products), []);
});

test('every product has its own search title and description', () => {
  assert.equal(new Set(WEFIK_CATALOG.map((p) => p.seoTitle)).size, WEFIK_CATALOG.length);
  assert.equal(new Set(WEFIK_CATALOG.map((p) => p.seoDescription)).size, WEFIK_CATALOG.length);
  for (const p of WEFIK_CATALOG) {
    assert.ok(p.seoTitle.length <= 50, p.slug);
    assert.ok(p.seoDescription.length >= 100 && p.seoDescription.length <= 160, p.slug);
  }
});

test('the root layout sets no canonical, which every page would inherit', () => {
  assert.doesNotMatch(read('src/app/layout.tsx'), /canonical\s*:/);
});

test('blog posts link only to products that exist', () => {
  const slugs = new Set(WEFIK_CATALOG.map((p) => p.slug));
  for (const post of SEED_POSTS) {
    for (const [, slug] of post.content.matchAll(/\]\(\/products\/([\w-]+)/g)) assert.ok(slugs.has(slug), `${post.slug}: ${slug}`);
  }
});
