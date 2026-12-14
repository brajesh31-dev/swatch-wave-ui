# Component API

The modules register native custom elements and have no runtime dependencies. Imports are idempotent. Import a leaf to register only its own tag. User-intent events bubble and cross shadow roots. Assigning properties is silent; observers need not defend against feedback loops.

| Tag | Properties and methods | User events |
| --- | --- | --- |
| `swatch-wave-rail` | `anchors`: array of up to 3 hex colors. Exports immutable `swatches`. | `wave-preview` → `{hex,name}`; `wave-anchor-change` → `{anchors,hex,name,selected}`; `wave-limit` → `{max:3}`. |
| `swatch-wave-color-orb` | `color` attribute/property: full hex or null for unselected. | None. |
| `swatch-wave-anchor-tray` | `values`: array of up to 3 hex colors. | `wave-anchor-change` → `{anchors}`. |
| `swatch-wave-palette-suggestions` | `anchors`, optional `alternate`, read-only `colors`. | `wave-export` → `{text}`, whether copied or shown for manual copy. |
| `swatch-wave-palette-compare` | `palettes`: exactly two arrays; `split`: 0–100. | `wave-compare` → `{split}`. |
| `swatch-wave-contrast-checker` | `colors`: `{foreground,background}`. | `wave-contrast` → `{ratio,normal,large,enhanced,foreground,background}`. |
| `swatch-wave-hue-strip` | `hue`: 0–359; read-only `color`. | `wave-color` → `{hex}`. |
| `swatch-wave-gradient-editor` | `stops`: standalone array of 2–5 hex values; read-only `angle`, `css`. | `wave-gradient` → `{angle,stops,css}`. |

All colors are full six-digit hex values with the leading `#`. Invalid values are discarded or leave prior state unchanged. Array getters return copies. Palette chips provide readable foreground text. Scale-independent contrasts use relative luminance and AA-normal (4.5:1), AA-large (3:1) and AAA-normal (7:1) gates.

## Interaction and accessibility

The wave rail is one tab stop with arrows, Home and End to explore; Enter and Space toggle, and Escape clears the preview. On touch screens, slide a thumb sideways to preview without pinning, or tap to pin exactly one color. Vertical gestures still scroll the page. The normal-motion rail staggers the local crest, shoulder cards and graded cast shadows; reduced motion takes the same state directly to its final pose. The orb is decorative Canvas with a text fallback and avoids frames when offscreen, hidden, disconnected or reduced motion is selected. Native ranges, color inputs and buttons remain operable across the remaining tools. Studio updates its status when anchors change. Programmatically setting new colors does not steal focus.
