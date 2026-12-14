# Installation

Choose the source that matches your deployment requirements. The Web Components run in the browser and have no runtime dependencies. Node 22+ is required for repository commands, not for the static browser demo.

## Option A: browser module

Use a copied, reviewed module from this repository or the current Pages preview:

~~~html
<script type="module"
  src="https://brajesh31-dev.github.io/swatch-wave-ui/contrast-checker/contrast-checker.js"></script>
<swatch-wave-contrast-checker></swatch-wave-contrast-checker>
~~~

Local development needs HTTP rather than `file://`:

~~~sh
git clone https://github.com/brajesh31-dev/swatch-wave-ui.git
cd swatch-wave-ui
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Visit `http://127.0.0.1:8000/` for the original scene or `/studio/` for the connected workbench. Keep the applicable MIT notice with vendored copies. The changing Pages route is not an immutable release artifact.

## Option B: original checkout or checksum-verified release tarball

Run `npm run pack` from a reviewed checkout. All nine archives and `SHA256SUMS` are written under `artifacts/`. Verify before installation:

~~~sh
(cd artifacts && sha256sum --check SHA256SUMS)
npm install ./artifacts/brajesh31-dev-swatch-wave-ui-contrast-checker-1.0.0.tgz
~~~

If using a release download, verify the checksum from that same [v1.0.0 GitHub Release](https://github.com/brajesh31-dev/swatch-wave-ui/releases/tag/v1.0.0), then use the file's actual location. The leaf registers only `swatch-wave-contrast-checker`. The umbrella `@brajesh31-dev/swatch-wave-ui` registers all eight; `@brajesh31-dev/swatch-wave-ui/contrast-checker` imports the corresponding umbrella subpath if the umbrella is installed.

## Option C: scoped GitHub Packages

All nine v1.0.0 packages were published and installed with authentication in the [verified release run](https://github.com/brajesh31-dev/swatch-wave-ui/actions/runs/49296657000). These commands use GitHub Packages, not npmjs.com. If you can't authenticate, use the verified release tarballs above. Configure a package-read credential through the local environment or CI secrets. Never commit a credential:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com/
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
~~~

Install one independent package:

~~~sh
npm install @brajesh31-dev/swatch-wave-ui-wave-rail@1.0.0
npm install @brajesh31-dev/swatch-wave-ui-color-orb@1.0.0
npm install @brajesh31-dev/swatch-wave-ui-anchor-tray@1.0.0
npm install @brajesh31-dev/swatch-wave-ui-palette-suggestions@1.0.0
npm install @brajesh31-dev/swatch-wave-ui-palette-compare@1.0.0
npm install @brajesh31-dev/swatch-wave-ui-contrast-checker@1.0.0
npm install @brajesh31-dev/swatch-wave-ui-hue-strip@1.0.0
npm install @brajesh31-dev/swatch-wave-ui-gradient-editor@1.0.0
~~~

The lines are independent choices, not a required sequence. For all eight, install `@brajesh31-dev/swatch-wave-ui@1.0.0` instead. Import in a browser/client entry; importing during SSR would evaluate browser-only custom element definitions. See [distribution](distribution.md) before choosing a remote registry or CDN.
