#!/usr/bin/env node
/**
 * Builds the ZIP a customer downloads for each website template.
 *
 *   node scripts/package-templates.mjs
 *
 * Source: public/demos/<demo>. Output: dist-templates/<slug>-<version>.zip, which
 * is git-ignored. Upload the paid ones to the private `product-files` bucket and
 * never commit them. The free one is copied to public/downloads/.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const VERSION = '1.0.0';
const OUT = path.resolve('dist-templates');

const TEMPLATES = [
  { demo: 'gym', slug: 'forge-gym-template', name: 'Forge, gym website template', pages: 'Home, Classes, Memberships, Coaches, Contact' },
  { demo: 'school', slug: 'meadow-school-template', name: 'Meadow, school website template', pages: 'Home, Learning, Admissions, School life, Contact' },
  { demo: 'clinic', slug: 'tend-clinic-template', name: 'Tend, clinic website template', pages: 'Home, Services, Doctors, Appointments, Contact' },
  { demo: 'cafe', slug: 'crumb-cafe-template', name: 'Crumb, cafe landing page', pages: 'One page with menu, story, hours and bookings', free: true },
];

const readme = (t) => `${t.name.toUpperCase()}
Version ${VERSION}, by WEFIK. https://www.wefik.world/products/${t.slug}

START
1. Open index.html in your browser. Nothing to install or build.
2. Edit the text in the .html files with any code editor.
3. Upload everything in the "site" folder to your web host.

PAGES
${t.pages}

COLOURS AND FONTS
Open site/assets/css/style.css. The first block, :root, holds every colour and
font. Change a value there and the whole site follows.

PHOTOS
The drawings are placeholders for your own photos. Put your image in
assets/images and replace the <svg>...</svg> with:
  <img src="assets/images/your-photo.jpg" alt="Describe the photo" width="800" height="1000">

FORMS
Each form works in one of two ways. Set it on the <form> tag:
  data-mailto="you@yoursite.com"   opens the visitor's email app with the message
  data-endpoint="https://..."      sends to a form service or your own server
If both are set, data-endpoint is used.

OPENING HOURS
Find data-hours in the HTML. 0 is Sunday, 1 is Monday. Leave a day out if you
are closed. The table on the page is separate, so change both.

BEFORE YOU GO LIVE
[ ] Replace the name, address, phone number and email on every page
[ ] Replace sample prices, times and people. They are examples, not real
[ ] Change each page's <title> and description
[ ] Test the form on your phone

LICENCE
${t.free
  ? 'Free for personal and commercial websites, for as many sites as you like. Please do\nnot resell or share the template files themselves.'
  : 'Single-Site licence: one live website. Unlimited-Site licence: any number of your own\nor your clients\' websites. Do not resell or share the template files.\nFull terms: https://www.wefik.world/license'}

The fonts are free under the SIL Open Font License 1.1. See FONT-LICENCES.txt.

Help: https://www.wefik.world/contact
`;

const FONTS = {
  gym: ['Anton, (c) The Anton Project Authors, https://github.com/googlefonts/AntonFont', 'Archivo, (c) The Archivo Project Authors, https://github.com/Omnibus-Type/Archivo'],
  school: ['Bricolage Grotesque, (c) The Bricolage Grotesque Project Authors, https://github.com/ateliertriay/bricolage', 'Nunito Sans, (c) The Nunito Sans Project Authors, https://github.com/googlefonts/NunitoSans'],
  clinic: ['Newsreader, (c) The Newsreader Project Authors, https://github.com/productiontype/Newsreader', 'Public Sans, (c) The Public Sans Project Authors, https://github.com/uswds/public-sans'],
  cafe: ['DM Serif Display, (c) The DM Serif Project Authors, https://github.com/googlefonts/dm-fonts', 'DM Sans, (c) The DM Sans Project Authors, https://github.com/googlefonts/dm-fonts'],
};

fs.rmSync(OUT, { recursive: true, force: true });
for (const t of TEMPLATES) {
  const folder = path.join(OUT, t.slug);
  fs.cpSync(path.resolve('public/demos', t.demo), path.join(folder, 'site'), { recursive: true });
  fs.writeFileSync(path.join(folder, 'README.txt'), readme(t));
  fs.writeFileSync(
    path.join(folder, 'FONT-LICENCES.txt'),
    `These fonts are licensed under the SIL Open Font License, Version 1.1.\nFull text: https://openfontlicense.org\n\n${FONTS[t.demo].join('\n')}\n`
  );
  const zip = `${t.slug}-${VERSION}.zip`;
  execFileSync('zip', ['-rqX', zip, t.slug], { cwd: OUT });
  fs.rmSync(folder, { recursive: true });
  if (t.free) {
    fs.mkdirSync('public/downloads', { recursive: true });
    fs.copyFileSync(path.join(OUT, zip), path.join('public/downloads', zip));
  }
  console.log(`${zip}  ${Math.round(fs.statSync(path.join(OUT, zip)).size / 1024)} KB${t.free ? '  -> public/downloads' : ''}`);
}
