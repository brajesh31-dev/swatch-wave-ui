# Anchor Tray

A native color input and removable chip tray that holds up to three unique anchors.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/anchor-tray/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Add a color, remove a named chip, or clear the values. Focus returns to a neighboring chip or the native input after removal.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-anchor-tray`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/anchor-tray/anchor-tray.js"></script>
<swatch-wave-anchor-tray></swatch-wave-anchor-tray>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-anchor-tray';

const tray = document.querySelector('swatch-wave-anchor-tray');
tray.values = ['#294489', '#63A996'];
tray.addEventListener('wave-anchor-change', e => saveAnchors(e.detail.anchors));
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. The application can mirror the rail's anchors through this silent setter. It should persist the emitted array when needed.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
