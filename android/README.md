# WEFIK World for Android

A Trusted Web Activity (TWA): an Android app that opens https://www.wefik.world full screen, with
its own launcher icon, splash screen and shortcuts. `twa-manifest.json` is the Bubblewrap config,
in the same shape as the WeKids app's. The app itself has not been built yet.

## Before you publish

- **Package name.** `com.wefik.world` can never change once the app is on Google Play. Check it first.
- **Payments.** Google Play has its own billing rules for digital goods, and this site sells
  downloads through Razorpay. Read the current Play payments policy before you submit.

## Build

Needs Node, JDK 17 or newer and the Android SDK. Deploy the site first: Bubblewrap downloads the icons from it.

1. Create the upload key. Keep it and its passwords in a password manager, never in this repository.

   ```bash
   keytool -genkeypair -v -keystore wefik-world-upload.keystore -alias wefik-world -keyalg RSA -keysize 2048 -validity 10000
   ```

2. In this folder, generate the project and build it.

   ```bash
   npx @bubblewrap/cli update
   npx @bubblewrap/cli build
   ```

3. Get the SHA-256 fingerprint of the upload key (`keytool -list -v -keystore wefik-world-upload.keystore`)
   and of Google's own key (Play Console, App signing). Add both to `twa-manifest.json`:

   ```json
   "fingerprints": [
     { "name": "upload", "value": "AB:CD:…" },
     { "name": "play", "value": "12:34:…" }
   ]
   ```

4. Run `node scripts/android-assetlinks.mjs` from the repository root and deploy the site. Until
   then the app opens with an address bar.

## Store listing images

| Google Play asks for | File |
|---|---|
| App icon, 512 × 512 | `public/icons/play-store-512.png` |
| Feature graphic, 1024 × 500 | `public/brand/wefik-world-play-feature-1024x500.png` |

All icons are drawn by `node scripts/generate-brand-assets.mjs`. Do not edit them by hand.
