# Contrast Checker

A focused check of WCAG contrast thresholds for one solid text/background pair.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/contrast-checker/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Pick foreground and background or Swap them. The ratio is accompanied by AA-normal, AA-large and AAA-normal pass/fail text.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-contrast-checker`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/contrast-checker/contrast-checker.js"></script>
<swatch-wave-contrast-checker></swatch-wave-contrast-checker>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-contrast-checker';

const checker = document.querySelector('swatch-wave-contrast-checker');
checker.colors = { foreground: '#303227', background: '#F2F0E6' };
checker.addEventListener('wave-contrast', e => console.log(e.detail.ratio));
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. Use the numeric event ratio for thresholds. This is not an accessibility audit of your interface or a check of gradient backgrounds.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
