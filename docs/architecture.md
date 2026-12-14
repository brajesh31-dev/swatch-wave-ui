# Architecture and ownership

| Layer | Owns | Source |
| --- | --- | --- |
| Original fullscreen experience | The self-contained paper rail, Canvas orb and anchor tray faithful to the delivered reconstruction. It doesn't import Studio. | [Delivered root](../index.html) |
| Leaf elements | Local state, gesture mapping, rendering, native keyboard controls, and public custom events. Each registers only its own tag. | [Wave Rail source](../wave-rail/wave-rail.js) · [Color Orb source](../color-orb/color-orb.js) |
| Composition | Mirrors rail and tray anchors, sends previews to the orb, and uses suggested colors in the comparison, contrast example and gradient. | [Color Studio](../studio/index.html) · [Event wiring](../studio/studio.js) |
| Consumer application | Persistence, permissions, analytics, alternate views, and decisions made with the chosen colors. | [Authoring guide](authoring.md) |
| Delivery | Manifest and package names, isolated exports, static Pages, local pack/checksum, and verified release workflow. | [Build](../scripts/build.mjs) · [Packaging](../scripts/pack.mjs) · [Release](release.md) |

~~~mermaid
flowchart LR
  User --> Rail
  User --> Tray
  Rail -->|"preview hex"| Orb
  Rail -->|"anchor change"| Studio
  Tray -->|"anchor change"| Studio
  Studio -->|"silent property mirrors"| Rail
  Studio -->|"silent property mirrors"| Tray
  Studio --> Suggestions
  Suggestions -->|"read five colors"| Studio
  Studio --> Compare
  Studio --> Contrast
  Studio --> Gradient
~~~

## Motion lifecycle

The rail maps input to a fractional center and exposes a discrete preview name/hex. Each of the 69 cards retains its own drive, displacement and velocity; the crest leads, shoulders lag, and per-card cast shadows scale independently over a contact band. The rail stops frames when settled or hidden and disconnects observers/listeners on removal. The Canvas orb uses an intersection observer to stop offscreen drawing; it also avoids animation in reduced motion and has a visible hex label if the Canvas context cannot be created. Normal in-view orb motion is ambient. Read the [choreography study](choreography.md) before retuning either effect.

## Packaging boundaries

There is no canonical `src/` tree. The top-level tool folder is its package root and contains its standalone JavaScript, demo, docs and license. The [umbrella entry](../swatch-wave-ui.js) imports all eight; leaf imports don't depend on it or register sibling tools. The original fullscreen scene is separate and loaded directly from the repository root. The generated `dist/` tree is deployment output, not an authoring directory. It builds relative routes and records the selected commit in `version.json`. See [verification](verification.md) and [distribution status](distribution.md) to distinguish output from publication.

## Trust boundaries

Color values become native CSS/Canvas state only after validation. The toolkit does not upload assets, make remote requests at runtime, store business state, or require an account to run. Consumer callbacks decide whether a state change should start a save or another operation. Don't rely on animation completion, clipboard permissions, or a visual contrast preview for an application-level decision.
