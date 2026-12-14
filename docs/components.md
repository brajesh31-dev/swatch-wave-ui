# Component API and event contract

[Installation](installation.md) · [Application authoring](authoring.md) · [Custom Elements Manifest](../custom-elements.json)

All eight tags are browser-only custom elements. Import a leaf package to register its one tag, or import the umbrella to register all eight. Registrations are guarded against duplicate definitions. Assign component properties after registration; getters expose the current public state.

| Element | Input and output | When it emits |
| --- | --- | --- |
| `swatch-wave-rail` | `anchors`: up to 3 unique hex colors. Named module export `swatches`: immutable array of `{hex,name}` (69 entries). | `wave-preview` on a distinct hovered/scrubbed/focused swatch → `{hex,name}` (both `null` when cleared); `wave-anchor-change` on toggle → `{anchors,hex,name,selected}`; `wave-limit` on a fourth add → `{max:3}`. |
| `swatch-wave-color-orb` | `color` attribute/property: full hex or `null` for unselected. Setting the property does not rewrite the attribute. | No custom events. |
| `swatch-wave-anchor-tray` | `values`: up to 3 unique hex colors. | `wave-anchor-change` after adding, removing, or clearing → `{anchors}`. |
| `swatch-wave-palette-suggestions` | `anchors`, optional `alternate` companion, read-only `colors` (0 or 5). | `wave-export` after a copy attempt → `{text}`. Payload is the requested text, not a success flag. |
| `swatch-wave-palette-compare` | `palettes`: `[reference, candidate]`, each 1–10 colors. `split`: 0–100 percentage of candidate revealed. | `wave-compare` on range input → `{split}`. |
| `swatch-wave-contrast-checker` | `colors`: `{foreground,background}`. | `wave-contrast` after color input or Swap → `{ratio,normal,large,enhanced,foreground,background}`. |
| `swatch-wave-hue-strip` | `hue`: 0–359; read-only `color` (hex). The lightness input belongs to the component UI. | `wave-color` on range commit or copy control → `{hex}`. |
| `swatch-wave-gradient-editor` | `stops`: array of 2–5 colors; read-only `angle` (degrees), `css` (a CSS `linear-gradient(options)` string). | `wave-gradient` on native angle or stop commit → `{angle,stops,css}`. |

### Value rules

- Input colors use six-digit hex with a leading `#`, e.g. `#63A996`. Valid values are normalized to uppercase. The orb treats invalid colors as unselected; array tools discard invalid entries and enforce their length limits. Palette Compare and Gradient Editor keep the previous valid state if input does not meet their minimum.
- Input arrays are copied into component state; returned arrays can be changed without modifying the original state. Programmatic assignments are silent and do not steal focus. Event payloads are suitable for application handling, but should not be treated as authorization or proof of a successful save.
- Custom events bubble and cross shadow boundaries. Listen on an instance or delegate from a wrapper. If both rail and tray emit `wave-anchor-change`, `detail.anchors` is shared; only the rail provides `hex`, `name` and `selected`.
- Relative-luminance thresholds are AA normal text (`ratio >= 4.5`), AA large text (`ratio >= 3`), and AAA normal text (`ratio >= 7`). Use the unrounded numeric ratio for decisions and the human-readable display for UI. It tests one pair, not an entire website.
- Clipboard availability depends on context and permission. Components show status text and attempt a legacy copy fallback. Provide visible content users can still copy manually.

### State wiring

~~~js
const tray = document.querySelector('swatch-wave-anchor-tray');
const rail = document.querySelector('swatch-wave-rail');
const suggestions = document.querySelector('swatch-wave-palette-suggestions');

const updateAnchors = ({ detail: { anchors } }) => {
  rail.anchors = anchors;
  tray.values = anchors;
  suggestions.anchors = anchors;
};

rail.addEventListener('wave-anchor-change', updateAnchors);
tray.addEventListener('wave-anchor-change', updateAnchors);
~~~

The silent setters avoid a recursive event chain. See [a full authoring pattern](authoring.md), [keyboard and touch behavior](accessibility.md), and the [Studio implementation](../studio/studio.js).
