# Swatch Wave UI

![Swatch Wave UI: a pigmented paper fan, soft cast shadows and a luminous orb](docs/visuals/swatch-wave-hero.svg)

[![Open the live studio](https://img.shields.io/badge/Demo-Color%20studio-237a83)](https://brajesh31-dev.github.io/swatch-wave-ui/studio/) [![GitHub Release v1.0.0](https://img.shields.io/badge/Release-v1.0.0-64455e)](https://github.com/brajesh31-dev/swatch-wave-ui/releases/tag/v1.0.0) [![GitHub Packages: 8 standalone](https://img.shields.io/badge/GitHub%20Packages-8%20standalone-233e5d)](https://github.com/brajesh31-dev/swatch-wave-ui/packages) [![MIT license](https://img.shields.io/badge/License-MIT-95684c)](LICENSE)

**Color palettes · Web Components · CSS gradients · Contrast**

**A color studio you can touch.** Sweep through 69 paper swatches, pin up to three colors, and turn those anchors into a palette you can compare, test, and reuse. Built by [Brajesh Kumar](https://github.com/brajesh31-dev) with native Web Components and no runtime dependencies.

[Original scene](https://brajesh31-dev.github.io/swatch-wave-ui/) · [Color Studio](https://brajesh31-dev.github.io/swatch-wave-ui/studio/) · [Quickstart](#quickstart) · [Documentation](docs/README.md) · [Release v1.0.0](https://github.com/brajesh31-dev/swatch-wave-ui/releases/tag/v1.0.0) · [Distribution status](docs/distribution.md)

| **69 swatches** | **8 independent tools** | **9 package manifests** | **No runtime dependencies** |
| :---: | :---: | :---: | :---: |
| A native 3D paper rail | Eight isolated browser demos | Eight leaf packages and one umbrella | Use through HTTP or a client-side module |

## Try the experience

The **original scene** is the full-screen reconstruction: paper cards and an orb above a compact anchor tray. **Color Studio** is the companion workbench. It keeps the original route intact and adds comparison, contrast, hue, and gradient tools on its own route.

![Three illustrated rail poses: flat at rest, a cobalt crest, and a dark-to-ochre crossfall](docs/visuals/rail-choreography.svg)

*Original vector studies, not screenshots or claims of frame-perfect playback. See [motion choreography](docs/choreography.md) for what each layer does.*

Move across the rail, or scrub it with your thumb. A crest opens where you point, its neighbors follow, and the color blooms in the orb. Tap or press Enter to pin a swatch. In Color Studio, pinned colors update the working palette, comparison, contrast sample, and gradient. [Try the connected workbench](https://brajesh31-dev.github.io/swatch-wave-ui/studio/).

## Eight independent components

| Tool | What it does | Live demo | Package |
| --- | --- | --- | --- |
| [Wave Rail](wave-rail/README.md) | Sweep a deck of 69 cards; pin colors with touch, pointer or keyboard. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/wave-rail/) | `@brajesh31-dev/swatch-wave-ui-wave-rail` |
| [Color Orb](color-orb/README.md) | Preview material color in a layered Canvas orb with a text equivalent. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/color-orb/) | `@brajesh31-dev/swatch-wave-ui-color-orb` |
| [Anchor Tray](anchor-tray/README.md) | Add, remove, and clear up to three hex anchors. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/anchor-tray/) | `@brajesh31-dev/swatch-wave-ui-anchor-tray` |
| [Palette Suggestions](palette-suggestions/README.md) | Generate and copy five related colors from one to three anchors. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/palette-suggestions/) | `@brajesh31-dev/swatch-wave-ui-palette-suggestions` |
| [Palette Compare](palette-compare/README.md) | Slide a reveal boundary between two palettes without editing either. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/palette-compare/) | `@brajesh31-dev/swatch-wave-ui-palette-compare` |
| [Contrast Checker](contrast-checker/README.md) | Check WCAG contrast thresholds for a selected foreground/background pair. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/contrast-checker/) | `@brajesh31-dev/swatch-wave-ui-contrast-checker` |
| [Hue Strip](hue-strip/README.md) | Choose a hue and lightness, then copy the resulting hex value. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/hue-strip/) | `@brajesh31-dev/swatch-wave-ui-hue-strip` |
| [Gradient Editor](gradient-editor/README.md) | Adjust the angle and colors, preview the result, and copy CSS. | [Try](https://brajesh31-dev.github.io/swatch-wave-ui/gradient-editor/) | `@brajesh31-dev/swatch-wave-ui-gradient-editor` |

## Quickstart

### Try one tool without a package manager

Save this in a page served over HTTP. The Pages URL follows the deployed preview; pin a reviewed commit or verify a release artifact before using it for production.

~~~html
<script type="module"
  src="https://brajesh31-dev.github.io/swatch-wave-ui/wave-rail/wave-rail.js"></script>
<swatch-wave-rail></swatch-wave-rail>
~~~

### Install from GitHub Packages

After configuring [GitHub Packages authentication](docs/installation.md#option-c-scoped-github-packages), install just the rail:

~~~sh
npm install @brajesh31-dev/swatch-wave-ui-wave-rail@1.0.0
~~~

### Install without registry credentials

From the source checkout, run `npm run pack`. In your consumer project, replace the path with the archive you built or a checksum-verified release download:

~~~sh
npm install ./artifacts/brajesh31-dev-swatch-wave-ui-wave-rail-1.0.0.tgz
~~~

In the browser entry point:

~~~js
import '@brajesh31-dev/swatch-wave-ui-wave-rail';
~~~

The umbrella package registers all eight tools; its subpath exports also allow individual imports. [Install commands for all eight tools](docs/installation.md) · [How to verify package availability](docs/distribution.md).

## Build a small color workflow

The rail emits a new preview only when the current swatch changes. The orb paints that color; it does not own the selection. Wire the two in your application without importing the whole Studio:

~~~js
const rail = document.querySelector('swatch-wave-rail');
const orb = document.querySelector('swatch-wave-color-orb');
rail.addEventListener('wave-preview', ({ detail }) => {
  orb.color = detail.hex;
});
~~~

Use `wave-anchor-change` for committed anchors. The application owns persistence and validation. See [all properties, events and callbacks](docs/components.md) and the [authoring guide](docs/authoring.md).

## Documentation

| Use it | Understand it | Maintain it |
| --- | --- | --- |
| [Documentation index](docs/README.md) | [Architecture](docs/architecture.md) | [Verification](docs/verification.md) |
| [Installation](docs/installation.md) | [Motion choreography](docs/choreography.md) | [Release checklist](docs/release.md) |
| [API and events](docs/components.md) | [Accessibility and limitations](docs/accessibility.md) | [Distribution status](docs/distribution.md) |
| [Application authoring](docs/authoring.md) | [Custom Elements Manifest](custom-elements.json) | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) |

## Develop from source

~~~sh
npm test
npm run build
npm run pack
npm run test:browser
~~~

Use Node 22 or newer. The browser suite requires Playwright and Chromium in the test environment; [verification](docs/verification.md) shows how to run it. Chromium checks are not a claim of formal WCAG, screen-reader, or cross-engine certification. See [accessible use and scope](docs/accessibility.md).

[GitHub Release v1.0.0](https://github.com/brajesh31-dev/swatch-wave-ui/releases/tag/v1.0.0) provides checksummed downloads. Its [release run](https://github.com/brajesh31-dev/swatch-wave-ui/actions/runs/49296657000) verified all nine [GitHub Packages](https://github.com/brajesh31-dev/swatch-wave-ui/packages) installs. Public npm availability is separate and is not confirmed.

Original artwork and code © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev). [MIT License](LICENSE) · [Asset provenance](NOTICE).
