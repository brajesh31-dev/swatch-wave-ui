# Swatch Wave UI

[Original scene](https://brajesh31-dev.github.io/swatch-wave-ui/) · [Color Studio](https://brajesh31-dev.github.io/swatch-wave-ui/studio/) · [API](docs/components.md) · [Release checklist](docs/release.md)

Swatch Wave opens as a full-screen, paper-toned palette picker with live card tilt, a changing color orb, anchors and suggestions. The original scene is kept byte-for-byte at the repository root. The separately linked Color Studio connects eight browser-native components, each independently importable.

| Tool | Try it | Independent package |
| --- | --- | --- |
| Wave Rail | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/wave-rail/) | `@brajesh31-dev/swatch-wave-ui-wave-rail` |
| Color Orb | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/color-orb/) | `@brajesh31-dev/swatch-wave-ui-color-orb` |
| Anchor Tray | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/anchor-tray/) | `@brajesh31-dev/swatch-wave-ui-anchor-tray` |
| Palette Suggestions | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/palette-suggestions/) | `@brajesh31-dev/swatch-wave-ui-palette-suggestions` |
| Palette Compare | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/palette-compare/) | `@brajesh31-dev/swatch-wave-ui-palette-compare` |
| Contrast Checker | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/contrast-checker/) | `@brajesh31-dev/swatch-wave-ui-contrast-checker` |
| Hue Strip | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/hue-strip/) | `@brajesh31-dev/swatch-wave-ui-hue-strip` |
| Gradient Editor | [Demo](https://brajesh31-dev.github.io/swatch-wave-ui/gradient-editor/) | `@brajesh31-dev/swatch-wave-ui-gradient-editor` |

## Install

Once the package version is published, use the GitHub Packages channel:

```sh
npm install @brajesh31-dev/swatch-wave-ui-wave-rail --registry=https://npm.pkg.github.com
```

GitHub Packages installations require authorized registry credentials. Do not commit tokens. The same package name can be installed from npmjs.com without the registry flag only after that separate channel shows the published version. The umbrella package is `@brajesh31-dev/swatch-wave-ui`.

```js
import '@brajesh31-dev/swatch-wave-ui-wave-rail';
```
```html
<swatch-wave-rail></swatch-wave-rail>
```

Each tool also works as a standalone module over HTTP without installing a package, for example `<script type="module" src="./wave-rail/wave-rail.js"></script>`. See [component API and events](docs/components.md).

## Verify locally

Use Node 22+. No runtime dependency install is required. For automated browser tests, install Playwright and Chromium in your tooling environment (CI supplies these).

```sh
npm test
npm run build
npm run pack
npm run test:browser
```

For a manual check serve the directory over HTTP, open the root scene, and visit `/studio/`. Every tool has an independent demo and respects native keyboard controls. Use `CHROMIUM_PATH` to point the browser test to an existing Chromium binary.

Original code and art © 2026 Brajesh Kumar. [MIT License](LICENSE).
