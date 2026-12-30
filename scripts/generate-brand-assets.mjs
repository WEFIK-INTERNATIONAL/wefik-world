#!/usr/bin/env node
/**
 * Draws every WEFIK World icon, logo and banner from one definition of the mark.
 *
 *   node scripts/generate-brand-assets.mjs
 *
 * Writes:
 *   src/app/{favicon.ico,icon.svg,apple-icon.png}   browser tabs, search results, iPhone home screen
 *   public/logo.svg, public/icons/*                 web manifest, Android app (TWA), notifications
 *   public/brand/*                                  the downloads on /brand-assets, and the ZIP kit
 *
 * Never edit those files by hand: change this script and run it again.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const LIME = '#A3E635';
const GREEN = '#3F6212';
const INK = '#191817';
const NIGHT = '#151413';
const TILE = '#161514';
const CREAM = '#FBF8F3';
const TEXT = JSON.parse(fs.readFileSync('scripts/brand-outlines.json', 'utf8'));

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`;
const n = (v) => Number(v.toFixed(3));

/** The W and its dot, `width` wide, centred on cx, cy. In its own 24-unit grid it spans 18.5 × 15.75 around (12, 11.375). */
function mark(cx, cy, width, color, stroke = 2.5) {
  const s = width / (16 + stroke);
  return `<g transform="translate(${n(cx - 12 * s)} ${n(cy - 11.375 * s)}) scale(${n(s)})"><path d="M4 6L8 18L12 9L16 18L20 6" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="5" r="${stroke * 0.6}" fill="${color}"/></g>`;
}
const text = (t, x, y, size, color) =>
  `<path transform="translate(${n(x)} ${n(y)}) scale(${n(size / 1000)})" fill="${color}" d="${t.d}"/>`;
const textWidth = (t, size) => (t.width * size) / 1000;
const tile = (x, y, size, { fill = TILE, border = '', radius = 0.24 } = {}) =>
  `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${n(size * radius)}" fill="${fill}"${border ? ` stroke="${border}" stroke-width="${n(size / 40)}"` : ''}/>`;

/** wefik.world, starting at x on the baseline y. */
function wordmark(x, y, size, main, accent) {
  return text(TEXT.wefik, x, y, size, main) + text(TEXT.world, x + textWidth(TEXT.wefik, size) - size * 0.025, y, size, accent);
}
const wordmarkWidth = (size) => textWidth(TEXT.wefik, size) - size * 0.025 + textWidth(TEXT.world, size);

const TONES = {
  dark: { main: INK, accent: GREEN, tile: { fill: TILE } }, // dark artwork, for light backgrounds
  light: { main: CREAM, accent: LIME, tile: { fill: '#211F1D', border: '#423D38' } }, // for dark backgrounds
  onLime: { main: '#0E1208', accent: '#0E1208', tile: { fill: '#0E1208' } },
};

/** Tile and wordmark side by side, `h` tall, top-left at x, y. */
function lockup(x, y, h, tone) {
  const size = h * 0.72;
  return tile(x, y, h, tone.tile) + mark(x + h / 2, y + h / 2, h * 0.52, LIME) + wordmark(x + h * 1.26, y + h * 0.735, size, tone.main, tone.accent);
}
const lockupWidth = (h) => h * 1.26 + wordmarkWidth(h * 0.72);

const png = (source, width) => sharp(Buffer.from(source), { density: 300 }).resize({ width }).png({ compressionLevel: 9 }).toBuffer();
const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};

/** An .ico file that holds one PNG per size. */
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size % 256, at);
    head.writeUInt8(size % 256, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map((i) => i.data)]);
}

/* ── Icons ─────────────────────────────────────────────────────────── */
const icon = svg(512, 512, tile(0, 0, 512) + mark(256, 256, 330, LIME, 2.7));
const tiny = svg(512, 512, tile(0, 0, 512, { radius: 0.2 }) + mark(256, 256, 400, LIME, 3)); // 16 to 32px: bigger, heavier W
const fullBleed = (width) => svg(512, 512, `<rect width="512" height="512" fill="${TILE}"/>` + mark(256, 256, width, LIME, 2.7));
const maskable = fullBleed(250); // stays inside the circle Android may crop to
const monochrome = svg(512, 512, mark(256, 256, 250, '#FFFFFF', 2.7));
const badge = svg(96, 96, mark(48, 48, 84, '#FFFFFF', 3));

write('src/app/icon.svg', icon);
write('public/logo.svg', icon);
write('src/app/apple-icon.png', await png(fullBleed(310), 180));
const favicon = ico(
  await Promise.all([16, 32, 48, 256].map(async (size) => ({ size, data: await png(size < 48 ? tiny : icon, size) })))
);
write('src/app/favicon.ico', favicon);

for (const size of [48, 72, 96, 128, 144, 152, 192, 256, 384, 512]) write(`public/icons/icon-${size}.png`, await png(icon, size));
for (const size of [192, 512]) {
  write(`public/icons/maskable-${size}.png`, await png(maskable, size));
  write(`public/icons/monochrome-${size}.png`, await png(monochrome, size));
}
write('public/icons/badge-96.png', await png(badge, 96));
write('public/icons/play-store-512.png', await png(fullBleed(310), 512)); // Google Play rounds the corners itself

for (const [name, glyph] of Object.entries({ marketplace: 'store', templates: 'layout-template', freebies: 'gift', library: 'library' })) {
  const { __iconData } = await import(path.resolve(`node_modules/lucide-react/dist/esm/icons/${glyph}.mjs`));
  const shapes = __iconData.node
    .map(([tag, { key: _key, ...attrs }]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`)
    .join('');
  const art = `<circle cx="48" cy="48" r="48" fill="${TILE}"/><g transform="translate(24 24) scale(2)" fill="none" stroke="${LIME}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes}</g>`;
  write(`public/icons/shortcut-${name}.png`, await png(svg(96, 96, art), 96));
}

/* ── Logos ─────────────────────────────────────────────────────────── */
const brand = 'public/brand';
fs.rmSync(brand, { recursive: true, force: true });
const save = async (name, source, width) => {
  write(`${brand}/${name}.svg`, source);
  write(`${brand}/${name}.png`, await png(source, width));
};

for (const tone of ['dark', 'light']) {
  const t = TONES[tone];
  const pad = 4; // room for the tile's border
  await save(`wefik-world-logo-horizontal-${tone}`, svg(Math.ceil(lockupWidth(160)) + pad * 2, 160 + pad * 2, lockup(pad, pad, 160, t)), 2048);

  const w = Math.ceil(wordmarkWidth(120)) + pad * 2;
  const stacked = tile(w / 2 - 110, pad, 220, t.tile) + mark(w / 2, 114, 220 * 0.52, LIME) + wordmark(pad, 350, 120, t.main, t.accent);
  await save(`wefik-world-logo-stacked-${tone}`, svg(w, 362, stacked), 1024);

  const word = svg(Math.ceil(wordmarkWidth(200)) + 8, 168, wordmark(4, 156, 200, t.main, t.accent));
  await save(`wefik-world-wordmark-${tone}`, word, 2048);
}
for (const [name, color] of Object.entries({ lime: LIME, black: INK, white: '#FFFFFF' })) {
  await save(`wefik-world-mark-${name}`, svg(512, 440, mark(256, 220, 500, color)), 1024);
}
await save('wefik-world-app-icon', icon, 1024);
write(`${brand}/wefik-world-favicon.ico`, favicon);

/* ── Banners ───────────────────────────────────────────────────────── */
function dots(w, h, color, opacity) {
  return `<defs><pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.3" fill="${color}" fill-opacity="${opacity}"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#d)"/>`;
}
/** Lockup with one line under it, centred. */
function banner(w, h, size, line, look) {
  const { bg, dot, tone, sub } = look;
  const lineSize = size * 0.3;
  const top = h / 2 - (size + lineSize * 1.9) / 2;
  return svg(w, h,
    `<rect width="${w}" height="${h}" fill="${bg}"/>${dots(w, h, dot, 0.16)}` +
      lockup((w - lockupWidth(size)) / 2, top, size, tone) +
      text(line, (w - textWidth(line, lineSize)) / 2, top + size + lineSize * 1.75, lineSize, sub));
}
const LOOKS = {
  dark: { bg: NIGHT, dot: CREAM, tone: TONES.light, sub: '#B8AFA6' },
  light: { bg: CREAM, dot: INK, tone: TONES.dark, sub: '#5C5650' },
  lime: { bg: LIME, dot: '#0E1208', tone: TONES.onLime, sub: '#0E1208' },
};
for (const look of ['dark', 'light', 'lime']) {
  write(`${brand}/wefik-world-banner-1200x630-${look}.png`, await png(banner(1200, 630, 140, TEXT.tagline, LOOKS[look]), 1200));
}
write(`${brand}/wefik-world-header-1500x500.png`, await png(banner(1500, 500, 130, TEXT.tagline, LOOKS.dark), 1500));
write(`${brand}/wefik-world-play-feature-1024x500.png`, await png(banner(1024, 500, 120, TEXT.tagline, LOOKS.lime), 1024));
write(`${brand}/wefik-world-profile-1080x1080.png`,
  await png(svg(1080, 1080, `<rect width="1080" height="1080" fill="${NIGHT}"/>${dots(1080, 1080, CREAM, 0.16)}${mark(540, 540, 500, LIME)}`), 1080));

/* ── Downloads ─────────────────────────────────────────────────────── */
write(`${brand}/README.txt`, `WEFIK WORLD BRAND KIT
https://www.wefik.world/brand-assets

"dark" files are dark artwork for light backgrounds.
"light" files are light artwork for dark backgrounds.

You may use these files to refer to WEFIK World in articles, directories,
partner pages and presentations. Please do not change them. They do not imply
a partnership or an endorsement.

Questions: hello@wefik.world
`);
const iconFiles = fs.readdirSync('public/icons').filter((f) => f.endsWith('.png'));
execFileSync('zip', ['-qXj', path.resolve(brand, 'wefik-world-icons.zip'), ...iconFiles.map((f) => `public/icons/${f}`), 'src/app/favicon.ico', 'src/app/icon.svg', 'src/app/apple-icon.png']);
execFileSync('zip', ['-qrX', 'wefik-world-brand-kit.zip', '.', '-x', '*.zip'], { cwd: brand });
fs.rmSync(`${brand}/README.txt`);

const size = (f) => Math.round(fs.statSync(f).size / 1024);
console.log(`${iconFiles.length} icons, ${fs.readdirSync(brand).length} brand files, kit ${size(`${brand}/wefik-world-brand-kit.zip`)} KB, icon pack ${size(`${brand}/wefik-world-icons.zip`)} KB`);
