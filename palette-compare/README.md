# Palette Compare

An independent two-palette reveal that keeps each set unchanged.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/palette-compare/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Move the native reveal range with the keyboard or pointer. Percentage labels and both hex lists accompany the visual split.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-palette-compare`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/palette-compare/palette-compare.js"></script>
<swatch-wave-palette-compare></swatch-wave-palette-compare>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-palette-compare';

const compare = document.querySelector('swatch-wave-palette-compare');
compare.palettes = [['#303A39', '#C0CDBB'], ['#4F3758', '#F6D3C3']];
compare.split = 65;
compare.addEventListener('wave-compare', e => console.log(e.detail.split));
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. Use one to ten colors per palette. Invalid input leaves the previous pair unless both arrays remain valid.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
