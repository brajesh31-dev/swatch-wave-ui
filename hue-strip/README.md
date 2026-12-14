# Hue Strip

A native hue and lightness selector with a hex readout.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/hue-strip/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Adjust the ranges, then use the named hex copy button. Keyboard changes use the same range controls as the pointer.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-hue-strip`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/hue-strip/hue-strip.js"></script>
<swatch-wave-hue-strip></swatch-wave-hue-strip>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-hue-strip';

const strip = document.querySelector('swatch-wave-hue-strip');
strip.hue = 155;
strip.addEventListener('wave-color', e => showPreview(e.detail.hex));
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. Hue is 0–359. The lightness control is part of the element UI; consumers read the resulting color.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
