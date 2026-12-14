# Verification

## Verify a checkout

Use Node 22+ and an environment with Playwright and Chromium for the browser suite. The repository itself has no runtime dependencies. Install test tools outside the checkout to avoid modifying its dependency tree:

~~~sh
qa_dir="$(mktemp -d)"
npm install --prefix "$qa_dir" --ignore-scripts playwright@1.62.1
"$qa_dir/node_modules/.bin/playwright" install chromium

npm test
npm run build
npm run pack
(cd artifacts && sha256sum --check SHA256SUMS)
NODE_PATH="$qa_dir/node_modules" npm run test:browser
~~~

Set `CHROMIUM_PATH` to an existing compatible Chromium binary when needed. On Linux runners without system dependencies, install them through Playwright's browser tooling or the runner image. Don't loosen verification because a browser is missing.

| Gate | Evidence |
| --- | --- |
| Preservation | The SHA-256 contract test compares the delivered root HTML, independent of Studio and documentation styling. |
| Source and layout | Module/demo/manifests match for all eight roots; each leaf registers one known tag and has an MIT license. |
| Static output | `dist/` contains the original, Studio, eight independent routes, and a commit SHA in `version.json`. |
| Motion and input | Chromium opens the original and Studio. It checks staged crest/crossfall and individual cast shadows, actual keyboard input, native touch scrub and tap, and reduced-motion static settling. |
| Color utilities | Anchor limit and removal, comparison range, contrast boundary checks (black on white and same color), gradient CSS and Clipboard, hue-to-orb wiring. |
| Independent delivery | All nine tarballs are checksum-listed and installed offline in a fresh directory. The browser checks isolated leaf registration and umbrella registration. |
| Accessible regression scope | 390px mobile emulation, visible semantics/status, keyboard and reduced motion. Does not attest formal WCAG, real-device Safari, screen readers, or cross-browser certification. |
| Publication | Test live Pages and exact SHA, release asset checksums, GitHub Packages exact versions/integrity, and public npm availability independently. |

For a manual Pages check, visit the [original](https://brajesh31-dev.github.io/swatch-wave-ui/), [Studio](https://brajesh31-dev.github.io/swatch-wave-ui/studio/), and all eight isolated routes. Tab through the rail at least once, pin three anchors, try cap rejection, clear, check an edited contrast pair and copy a gradient. Compare the SHA in [version.json](https://brajesh31-dev.github.io/swatch-wave-ui/version.json) with the commit you are verifying. Don't treat a dashboard badge alone as proof.
