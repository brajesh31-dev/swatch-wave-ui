# Gradient Editor

Edit a CSS linear gradient with two to five color stops and a native angle slider.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/gradient-editor/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Change stop colors or angle, inspect the live preview, and copy the CSS. CSS remains visible for manual copying.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-gradient-editor`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/gradient-editor/gradient-editor.js"></script>
<swatch-wave-gradient-editor></swatch-wave-gradient-editor>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-gradient-editor';

const editor = document.querySelector('swatch-wave-gradient-editor');
editor.stops = ['#355981', '#63A996', '#E3C683'];
editor.addEventListener('wave-gradient', e => console.log(e.detail.css));
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. Stops are colors in visual order, not positioned-stop objects. Angle and the generated CSS are read-only consumer outputs.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
