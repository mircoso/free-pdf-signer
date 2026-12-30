# Android package (Google Play)

A small [Trusted Web Activity](https://developer.chrome.com/docs/android/trusted-web-activity)
that opens `https://free-pdf-signer.mircoso.com/` as an Android app. It contains no
application code: the app is the web app, so it updates together with the site.

- Package name: `io.github.mircoso.freepdfsigner`
- "Share" and "Open with" for PDF files are forwarded to the web app.

## Build

Requirements: JDK 17, Android SDK (platform 36), Gradle 9.3+ with Android Gradle Plugin 9.1.

```
gradle bundleRelease assembleRelease
```

Output: `app/build/outputs/bundle/release/app-release.aab` (for Google Play) and
`app/build/outputs/apk/release/app-release.apk` (for testing on a device).

Signing data is not in the repository. Set `FPS_KEYSTORE_PROPERTIES` to a properties file with
`storeFile`, `storePassword`, `keyAlias` and `keyPassword`; without it the build is unsigned.

Raise `versionCode` in `app/build.gradle` at every upload to Google Play.

## Full-screen mode

The address bar disappears only when `https://free-pdf-signer.mircoso.com/.well-known/assetlinks.json`
lists the SHA-256 fingerprint of the certificate that signs the installed app (the Play app
signing key for store installs).
