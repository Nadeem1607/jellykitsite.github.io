# ToolBox Desktop (Jellykit)

A standalone, Rust-powered desktop and mobile app for **ToolBox — 548+ free, offline, privacy-first tools**. The original web app lives in `clean-app/`; the native wrapper is built with **Tauri 2** and **Rust** and ships for **Windows, macOS, Linux and Android**.

Everything runs locally on your device: zero uploads, zero tracking, zero accounts. The app is an independent implementation inspired by [Abhinav Jha's Jellykit](https://jellykit.site/) and is unaffiliated with jellykit.site.

- **Version**: `1.0.0`
- **App identifier**: `com.toolbox.desktop`
- **Upstream source**: [jellykitsite/jellykitsite.github.io](https://github.com/jellykitsite/jellykitsite.github.io)
- **License**: [MIT](./LICENSE) (original © 2026 Vishal Arora; Rust/Tauri wrapper © 2026 Naddy)

---

## Credits

ToolBox was built by **Vishal Arora** ([`@arorabuilds`](https://x.com/arorabuilds) · `wickedcroc@gmail.com`):
all 548+ tools, the 22-locale translation system, the clean-room web frontend, the Chrome extension target and the original brand.

- **Original inspiration**: [Abhinav Jha's Jellykit](https://jellykit.site/) — independent project, unaffiliated with this app.
- **Rust / Tauri desktop & Android app, build tooling and release packaging**: Naddy.
- **Open-source dependencies**: Tauri, Rust, React, Vite, Tailwind CSS, PDF.js, BusyTeX (`@siglum/engine`), KaTeX, ExcelJS, Lucide and many more.

If you enjoy ToolBox, follow the original builder on X: [@arorabuilds](https://x.com/arorabuilds).

---

## Highlights

- **548+ local tools across 12 categories**:
  - **Images**: PNG/JPG/WebP/AVIF/BMP/ICO/GIF conversion, compression, cropping, filters, redaction, EXIF removal, mockups.
  - **PDF**: merge, split, organize, crop, flatten, compress, redact, sign, annotate, watermark, password protect/unlock, DOCX/HTML/Markdown/PPTX/images to PDF.
  - **Data**: JSON/CSV/TSV workbenches, schema validation, diffs, charts, SQL conversion, descriptive statistics.
  - **Developer**: encoders/decoders, formatters/minifiers, regex tester, JWT tools, CIDR calculators, cURL/Fetch/Axios/HTTPie generators, sandboxed playgrounds.
  - **Text**: counters, extractors, diffs, Markdown editor with KaTeX, and an offline LaTeX editor powered by BusyTeX WebAssembly.
  - **Design**: colour converters, WCAG contrast checker, colour-blindness simulator, CSS/SVG generators, local font inspector.
  - **Files**: ZIP archive tools, hex viewer, magic-byte file detector, duplicate finder, batch renamer.
  - **Utilities**: unit/scientific/finance calculators, timers, QR codes, barcodes.
  - **Media**: Web Audio DSP and Canvas/MediaRecorder video tools.
  - **Business**: invoices, purchase orders, quotes, receipts, expense reports and margin calculators.
  - **Security**: AES-256-GCM encryption, RSA/ECDSA/Ed25519/SSH key generators, TOTP 2FA, password generators, PII redactor.
  - **Social**: platform-sized graphics, caption/hashtag formatters and thread splitters.
- **22 locales with automatic RTL** — English plus 21 translations, including Arabic and Urdu RTL mirroring.
- **Native app shell** — Rust/Tauri 2 window, local embedded assets, desktop downloads to the system Downloads folder, external links opened in the default browser, drag-and-drop enabled, hash-based local routing that survives reloads.
- **Offline by default** — no CDN, no server, no telemetry. Preferences, favourites, recents and LaTeX projects stay in the local webview profile.

---

## Installers

Release artifacts are stored **outside the source tree** in [`../jellykitsite-releases/v1.0.0`](../jellykitsite-releases/v1.0.0). They are not committed to git.

| Platform | Installer | Size |
| --- | --- | --- |
| Windows 10/11 x64 | `windows/ToolBox_1.0.0_x64-setup.exe` (NSIS) | 46.8 MiB |
| macOS 11+ (universal: Apple Silicon + Intel) | `macos/ToolBox_1.0.0_universal.dmg` | 94.3 MiB |
| Linux x86_64 (Debian/Ubuntu) | `linux/ToolBox_1.0.0_amd64.deb` | 47.3 MiB |
| Linux x86_64 (Fedora/RHEL/openSUSE) | `linux/ToolBox-1.0.0-1.x86_64.rpm` | 47.3 MiB |
| Android 7.0+ (API 24+, universal) | `android/ToolBox_1.0.0_universal.apk` | 199 MiB |
| Android App Bundle (Google Play) | `android/ToolBox_1.0.0_universal.aab` | 190 MiB |

Full details, hashes and known limitations are in [`../jellykitsite-releases/v1.0.0/RELEASE_NOTES.md`](../jellykitsite-releases/v1.0.0/RELEASE_NOTES.md) and `SHA256SUMS`.

### Windows

Run `ToolBox_1.0.0_x64-setup.exe`. It installs per-user (no administrator rights required). The build is not code-signed, so Windows SmartScreen may warn the first time: choose **More info → Run anyway**.

### macOS

Open the `.dmg` and drag **ToolBox** into **Applications**. Requires macOS 11.0 or newer. The app bundle is ad-hoc signed but not notarized by Apple; on first launch use right-click → **Open**, or allow it under **System Settings → Privacy & Security**. If macOS quarantines the app:

```bash
xattr -dr com.apple.quarantine /Applications/ToolBox.app
```

### Linux

```bash
# Debian / Ubuntu
sudo apt install ./ToolBox_1.0.0_amd64.deb

# Fedora / RHEL / openSUSE
sudo dnf install ./ToolBox-1.0.0-1.x86_64.rpm
```

Then launch **ToolBox** from your application menu or run `toolbox`. The packages declare their WebKitGTK 4.1, GTK 3 and Ayatana appindicator dependencies.

### Android

Copy `ToolBox_1.0.0_universal.apk` to your device (or run `adb install android/ToolBox_1.0.0_universal.apk`) and allow installation from unknown sources when prompted. The APK supports `arm64-v8a`, `armeabi-v7a`, `x86` and `x86_64`.

- Package: `com.toolbox.desktop` · versionName `1.0.0` · versionCode `1000000`
- Signing certificate SHA-256: `a12c3bfcc6c557e0b3073ffba8b2e764a5e8bbd098a13893db4060a6013cebae`
- Release signing files live outside the release folder at [`../jellykitsite-releases/android-signing`](../jellykitsite-releases/android-signing). Keep that folder private and backed up: future updates must be signed with the same key.

The `.aab` is for uploading to Google Play Console. Play requires a signed bundle and handles per-device splits.

> **Android note**: the Android build uses the system WebView. Some browser-only export flows (automatic blob downloads) may behave differently depending on the device/OEM WebView. Desktop builds are recommended for heavy file-export workflows.

### Data and uninstalling

The app stores preferences and local data in its webview profile for `com.toolbox.desktop` (macOS: `~/Library/WebKit/com.toolbox.desktop`; other platforms use their standard webview app-data locations; Android uses app-private storage). Use **Settings → Clear local data** to erase preferences, favourites, recents and LaTeX projects. Uninstalling the app does not remove this local data on desktop unless you clear it first.

---

## What is different in the Rust app?

The web app in `clean-app/` is the upstream ToolBox codebase with small, guarded runtime hooks added:

- `isTauriRuntime()` detects the native webview; in Tauri the router switches to hash routing (`#/tools/...`) so reloads and deep links stay inside the bundled app.
- Service-worker registration is skipped inside Tauri (the app is already served from embedded local assets).
- External `http(s)`, `mailto:` and `tel:` links are intercepted and opened in the system browser through a Rust `open_external` command backed by `tauri-plugin-opener`; arbitrary URL schemes are rejected.
- `dragDropEnabled: false` keeps HTML5 drag-and-drop file handling working inside the webview.
- Desktop downloads use the webview's native download handler to the OS Downloads folder.
- LaTeX (BusyTeX WASM + TeX Live bundles) and PDF.js assets are staged and bundled into the app, so the offline LaTeX editor and PDF tools work without a network connection.
- App icons are generated from `clean-app/public/logo.png`; the Android project is generated by Tauri and configured for release signing outside the source tree.

The browser and Chrome-extension build commands remain available and unchanged.

---

## Project Structure

```text
jellykitsite/                         # Source tree (this folder)
├── README.md                         # This file
├── LICENSE                           # MIT (original + wrapper copyright)
├── clean-app/                        # Upstream ToolBox web app
│   ├── src/                          # React/TypeScript frontend (548+ tools, i18n, engines)
│   ├── public/                       # Icons, playground, staged pdfjs/ and tex/ assets
│   ├── scripts/                      # Upstream staging/prerender/i18n/progress scripts
│   ├── specs/                        # Canonical routes/locales
│   ├── package.json                  # Added build:desktop, typecheck and tauri scripts
│   └── src-tauri/                    # Rust/Tauri 2 native shell
│       ├── Cargo.toml                # Rust crate (toolbox / toolbox_lib)
│       ├── build.rs
│       ├── tauri.conf.json           # Window, bundle targets, identifier, icons
│       ├── capabilities/default.json # Tauri 2 ACL (core:default)
│       ├── icons/                    # Generated desktop/Android/iOS icons
│       ├── src/main.rs               # Binary entry point
│       ├── src/lib.rs                # Tauri builder + open_external command
│       └── gen/android/              # Generated Android Studio/Gradle project
└── .github/workflows/                # Upstream GitHub Pages workflow

../jellykitsite-releases/             # Release artifacts (outside source, not in git)
├── android-signing/                  # Private Android release keystore + properties
└── v1.0.0/
    ├── RELEASE_NOTES.md
    ├── LICENSE
    ├── SHA256SUMS
    ├── windows/ macos/ linux/ android/
```

---

## Development

### Prerequisites

- Node.js 20+ and npm
- Rust stable (1.77.2+; built here with 1.100)
- Tauri 2 prerequisites for your target platform:
  - **Windows**: WebView2 (included with current Windows) and NSIS for installers.
  - **macOS**: Xcode Command Line Tools; Rust targets `aarch64-apple-darwin` and `x86_64-apple-darwin` for a universal build.
  - **Linux (Debian/Ubuntu)**:
    ```bash
    sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev \
      libssl-dev libayatana-appindicator3-dev librsvg2-dev rpm
    ```
  - **Android**: JDK 17, Android SDK Platform 37 + Build-Tools 37, NDK `27.0.12077973`, and Rust Android targets:
    ```bash
    rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
    ```

### Commands

Run these from `clean-app/`:

```bash
npm ci
npm run dev          # Vite dev server in a browser
npm run typecheck    # TypeScript check
npm run check:progress
npm run check:i18n
npm run test:unit    # Vitest (on Node.js 26 use: NODE_OPTIONS=--no-experimental-webstorage npm run test:unit)
npm run test:e2e     # Playwright
npm run build:web    # GitHub Pages build (prerendered shells + service worker)
npm run build:desktop # Vite build used by Tauri (no service worker/prerender)

npm run tauri dev    # Run the native app in development
npm run tauri build  # Build native bundles for the current platform
cargo check --manifest-path src-tauri/Cargo.toml
```

The first Tauri build stages PDF.js and BusyTeX assets into `clean-app/public/pdfjs` and `clean-app/public/tex` (already gitignored). `build:desktop` copies them into `dist-web/`, which Tauri embeds into the app binary.

---

## Building Release Installers

Release builds were produced from this source tree on macOS (arm64 host) using the commands below.

### macOS universal `.dmg`

```bash
npx tauri build --target universal-apple-darwin --bundles app,dmg

# Ad-hoc sign the whole app bundle (binary-only linker signing is not enough)
APP=src-tauri/target/universal-apple-darwin/release/bundle/macos/ToolBox.app
codesign --force --deep --sign - --timestamp=none "$APP"
codesign --verify --deep --strict --verbose=2 "$APP"
```

The shipped DMG was rebuilt from the ad-hoc-signed `ToolBox.app` using the Tauri-generated `bundle_dmg.sh` in the same output folder (with `ToolBox.app` at 180,170 and the Applications drop link at 480,170 in a 660×400 window).

### Windows NSIS (cross-built from macOS)

```bash
PATH="$HOME/.cargo/bin:/opt/homebrew/opt/llvm/bin:/opt/homebrew/bin:$PATH" \
  npx tauri build --runner cargo-xwin --target x86_64-pc-windows-msvc --bundles nsis
```

Requires the `x86_64-pc-windows-msvc` Rust target, `cargo-xwin`, LLVM (`clang-cl`) and NSIS (`brew install nsis`). On Windows itself, `npx tauri build --bundles nsis` works with the standard Tauri prerequisites.

### Linux `.deb` + `.rpm`

On a Linux machine with the dependencies above:

```bash
npm ci
npx tauri build --bundles deb,rpm
```

The shipped Linux packages were built in a Debian 12 amd64 container with Rust, Node 22, the WebKitGTK/GTK dev packages and `rpm` installed.

### Android `.apk` + `.aab`

```bash
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
export ANDROID_HOME="$HOME/Library/Android/sdk"
export NDK_HOME="$ANDROID_HOME/ndk/27.0.12077973"
export PATH="$HOME/.cargo/bin:$JAVA_HOME/bin:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$PATH"

npx tauri android init --ci      # first time / refresh generated project
npx tauri android build --apk --aab
```

Release signing is read from `src-tauri/gen/android/keystore.properties` when present (gitignored), with this format:

```properties
password=<keystore password>
keyAlias=toolbox
storeFile=/absolute/path/to/toolbox-release.jks
```

Then copy the generated `app-universal-release.apk` and `app-universal-release.aab` to `../jellykitsite-releases/v1.0.0/android/` with the release names in the table above.

### Release folder

After builds, copy artifacts to `../jellykitsite-releases/v1.0.0/{windows,macos,linux,android}`, copy `LICENSE`, write `RELEASE_NOTES.md`, and generate checksums:

```bash
cd ../jellykitsite-releases/v1.0.0
shasum -a 256 windows/* macos/* linux/* android/* LICENSE > SHA256SUMS
```

---

## Publishing a Fork

The upstream repository is MIT-licensed; forks are welcome as long as the original copyright and builder credit are preserved. This source tree includes the Rust/Tauri wrapper and release setup ready to publish:

```bash
# From the source tree, after authenticating GitHub CLI
gh auth login
gh repo fork jellykitsite/jellykitsite.github.io --remote --remote-name fork
git add -A
git commit -m "Add Rust/Tauri desktop and Android app wrapper"
git push -u fork main
```

Keep `../jellykitsite-releases/android-signing/` private; never commit the keystore, `keystore.properties` or the release artifacts.

---

## Privacy & Offline Execution

All file inspection, conversion, encryption, rendering and compilation run locally on your device using web APIs and bundled WebAssembly. ToolBox does not upload files, does not use analytics and does not require a server. The Rust wrapper adds no telemetry and only exposes:

- `open_external(url)` — opens validated `http`, `https`, `mailto` or `tel` URLs in the system browser.
- Native webview downloads on desktop, saved to the OS Downloads folder.

Only optional UI preferences (`jk_theme`, `jk_locale`, `jk_sidebar_collapsed`, `jk_support_dismissed`), local quick-access lists (`jk_favorites`, `jk_recents`) and optional IndexedDB storage (`jellykit-local-db`, including LaTeX projects) are kept on your device.

---

## License

MIT — see [LICENSE](./LICENSE).

- Original ToolBox code and content: Copyright © 2026 Vishal Arora.
- Rust/Tauri desktop and Android wrapper, build and release tooling: Copyright © 2026 Naddy.

ToolBox is an independent browser toolbox inspired by Abhinav Jha's Jellykit and is unaffiliated with jellykit.site.
