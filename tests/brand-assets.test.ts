import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';
import manifest from '../src/app/manifest';
import { ALL_ASSETS, BRAND_HEX, BRAND_KIT, ICON_PACK, PRODUCT_LOGOS, colourCodes } from '../src/lib/brand';

const exists = (href: string) => fs.existsSync(`public${href}`);

test('favicon.ico holds the sizes browsers and Google ask for', () => {
  const ico = fs.readFileSync('src/app/favicon.ico');
  const sizes = Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico.readUInt8(6 + 16 * i) || 256);
  assert.deepEqual(sizes, [16, 32, 48, 256]);
});

test('the iPhone icon is 180px with no transparency, which iOS would fill with black', async () => {
  const { width, height } = await sharp('src/app/apple-icon.png').metadata();
  assert.deepEqual([width, height], [180, 180]);
  assert.ok((await sharp('src/app/apple-icon.png').stats()).isOpaque);
});

test('every manifest icon exists at the size it claims', async () => {
  const m = manifest();
  const icons = [...(m.icons ?? []), ...(m.shortcuts ?? []).flatMap((s) => s.icons ?? [])];
  for (const icon of icons) {
    const { width, height } = await sharp(`public${icon.src}`).metadata();
    assert.equal(`${width}x${height}`, icon.sizes, icon.src);
  }
  for (const purpose of ['any', 'maskable', 'monochrome']) {
    assert.ok(m.icons?.some((i) => i.purpose === purpose && i.sizes === '512x512'), purpose);
  }
  assert.ok((await sharp('public/icons/maskable-512.png').stats()).isOpaque);
});

test('the Android app config uses icons that exist', () => {
  const twa = JSON.parse(fs.readFileSync('android/twa-manifest.json', 'utf8'));
  const urls = [twa.iconUrl, twa.maskableIconUrl, twa.monochromeIconUrl, ...twa.shortcuts.map((s: { chosenIconUrl: string }) => s.chosenIconUrl)];
  for (const url of urls) assert.ok(exists(new URL(url).pathname), url);
});

test('every download on the brand page exists, and banners match their stated size', async () => {
  for (const asset of ALL_ASSETS) {
    for (const href of [asset.preview, ...asset.files.map((f) => f.href)]) assert.ok(exists(href), href);
    const { width, height } = await sharp(`public${asset.preview}`).metadata();
    assert.deepEqual([width, height], [asset.width, asset.height], asset.id);
  }
  for (const href of [BRAND_KIT, ICON_PACK, ...PRODUCT_LOGOS.map((p) => p.href)]) assert.ok(exists(href), href);
  assert.equal(new Set(ALL_ASSETS.map((a) => a.id)).size, ALL_ASSETS.length);
});

test('published colours match the site and convert correctly', () => {
  const css = fs.readFileSync('src/app/globals.css', 'utf8');
  for (const hex of Object.values(BRAND_HEX)) assert.ok(css.includes(hex), hex);
  assert.equal(colourCodes('#A3E635').rgb, 'rgb(163, 230, 53)');
  assert.equal(colourCodes('#A3E635').hsl, 'hsl(83, 78%, 55%)');
});
