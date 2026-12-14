# Color Orb

A Canvas preview with separate pigment, sheen and rim shading, plus a textual hex equivalent.

[Open standalone demo](https://brajesh31-dev.github.io/swatch-wave-ui/color-orb/) · [Full API](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/components.md) · [Installation](https://github.com/brajesh31-dev/swatch-wave-ui/blob/main/docs/installation.md)

## Interaction

Set a color from your application or the isolated demo's native picker. Reset clears the preview. Reduced motion retains color with one static pose.

## Use on the client

Once the package version is verified in your registry, install `@brajesh31-dev/swatch-wave-ui-color-orb`. A checksum-verified local archive works without registry access. For a browser preview without npm:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/swatch-wave-ui/color-orb/color-orb.js"></script>
<swatch-wave-color-orb></swatch-wave-color-orb>
~~~

With the package installed, replace the script URL with a client-side module import:

~~~js
import '@brajesh31-dev/swatch-wave-ui-color-orb';

const orb = document.querySelector('swatch-wave-color-orb');
orb.color = '#63A996';
// Or clear it:
orb.color = null;
~~~

Consumer callbacks such as `showPreview` and `saveAnchors` are application functions, not package exports. The Canvas is decorative. No custom event fires; the host receives color values from the application.

Original code and artwork © 2026 Brajesh Kumar · [MIT](LICENSE).
