# Palette Suggestions

Five styled suggestions ready to inspect and copy, driven by one to three pins.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/palette-suggestions/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Click or keyboard-activate a chip to copy one hex, or use Copy palette for all five. Hex strings remain visible if the browser blocks copy.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-palette-suggestions`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/palette-suggestions/palette-suggestions.js"></script>
<swatch-wave-palette-suggestions></swatch-wave-palette-suggestions>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-palette-suggestions';

const suggestions = document.querySelector('swatch-wave-palette-suggestions');
suggestions.anchors = ['#294489', '#63A996'];
console.log(suggestions.colors);
suggestions.addEventListener('wave-export', e => console.log(e.detail.text));
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. The export event reports the requested text, not a successful permission grant or proven clipboard write.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
