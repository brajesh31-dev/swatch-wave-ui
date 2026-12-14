# Architecture

`index.html` is the original, deliberately unchanged reconstruction. `studio/index.html` is the separate production workspace; `studio.js` connects the rail, orb, tray, palette suggestion, comparison, contrast and gradient tools via DOM events. Hue Strip previews on the orb without mutating the anchors. Every tool has one top-level package and an isolated demo; no canonical `src/` tree is used.

The rail and orb reuse the reconstruction’s native perspective and shading approach. The rail has one roving tab stop and springs settle to zero work; the orb schedules no hidden or offscreen work. Other tools use native browser input controls, CSS color and synchronous math. Build output is a static Pages directory with relative URLs and exact commit in `version.json`. The umbrella re-exports the eight side-effect modules without changing their API. Each leaf is a self-contained ESM file and metadata.
