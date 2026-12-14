# Wave Rail

A 69-card paper deck with a continuously moving crest and independent springs. Pin up to three swatches.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/wave-rail/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Hover or thumb-scrub to preview. A tap pins one card. Use Tab, then Arrow/Home/End to navigate; Enter or Space toggles and Escape clears preview.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-wave-rail`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/wave-rail/wave-rail.js"></script>
<swatch-wave-rail></swatch-wave-rail>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-wave-rail';

const rail = document.querySelector('swatch-wave-rail');
rail.anchors = ['#294489'];
rail.addEventListener('wave-preview', e => showPreview(e.detail.hex));
rail.addEventListener('wave-anchor-change', e => saveAnchors(e.detail.anchors));
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. Preview can clear with a null hex. Keep hover callbacks lightweight and write to your store only on an anchor change.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
