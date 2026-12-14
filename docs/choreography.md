# Motion choreography

![The rail at rest, a blue crest with lower shoulders, and its crossfall into gold](visuals/rail-choreography.svg)

The original fullscreen route remains the uninterrupted palette experience. This guide describes the independently packaged rail used in Color Studio and names the visual cues carried over from the supplied Swatch Wave recording. The illustration is a design study, not a screenshot or a frame-for-frame timing promise.

| Beat | What you see | What drives it |
| --- | --- | --- |
| Rest | Compressed, tilted paper cards, neutral orb and a low floor band. | Idle transforms; the rail sleeps after it settles. |
| Local crest | The pointed card rises closest to vertical. Near cards lift lower, turn away, and lag the leading card. | A continuous pointer position determines the crest; distance shapes each card's target and spring response. |
| Crossfall | A falling crest keeps its follow-through as the next rises. Tapered casts appear beneath the raised cards instead of moving the whole stage. | Per-card springs retain velocity separately; contact shadow stays grounded and the moving cast weakens on narrow screens. |
| Settle | Leaving closes the rail. A thumb sweep settles on a preview; pinning is a separate action. | Pointer intent unifies hover, touch and keyboard. Near-settled frames stop. |
| Reduced motion | The same state and color reach the same end pose without staged travel. | `prefers-reduced-motion` bypasses the springs; the orb paints the selected color directly. |

In the recording, the blue rise is easy to see near six seconds, and the dark-to-warm turn shows overlapping fall and rise around ten to twelve seconds. Studio intentionally gives the rail and orb separate panels. You can consume `wave-preview` to pair either with your own UI, but exact timings vary with input and hardware.

The orb separates base pigment, color mixing, specular sheen and rim lift. The Canvas is decorative; its output label carries the current hex. Pinning, exporting and color math do not depend on a spring finishing. See [architecture](architecture.md), [accessibility](accessibility.md), and the [live workbench](https://brajesh31-dev.github.io/swatch-wave-ui/studio/).
