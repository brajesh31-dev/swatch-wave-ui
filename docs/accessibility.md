# Accessible interaction, motion and limits

Swatch Wave supports the same basic color choice with a pointer, a touch gesture, or the keyboard. The standalone tools use native color, range, and button controls. Color and motion are supplemented by labels or explicit numeric outputs.

| Interaction | Keyboard | Pointer or touch | Extra cue |
| --- | --- | --- | --- |
| Preview the Wave Rail | Tab into its single roving tab stop; Arrow keys step; Home/End jump; Escape clears preview. | Move across the cards; swipe horizontally to preview without pinning. | Each card includes name/hex. The orb displays the current hex in text. |
| Pin or remove an anchor | Space or Enter toggles the focused card; use the named Remove buttons in the tray. | Tap a card to toggle. Use Clear or the Remove buttons in the tray. | Pressed state, selected hex and focus recovery after removing a chip. |
| Compare / select hue / edit angle | Move the native range with Arrow/Home/End controls. | Drag the range input. | Numeric reveal, hue, lightness or angle. |
| Edit a color | Navigate to the native color input. The browser/OS provides its picker controls. | Tap/click the color input. | Visible label and text-based color/contrast/gradient outputs as appropriate. |
| Copy output | Focus the copy action, then Space or Enter. | Tap/click the copy action. | Status text; the visible hex or CSS can be copied manually when the browser blocks clipboard access. |

A vertical swipe can still scroll the page. The Studio rail ignores a touch sweep as a pin. The orb Canvas is hidden from assistive technologies because the relevant color is available as text. Reduced motion keeps all controls and states, snaps the rail directly, and permits a static orb render rather than scheduling a continuous animation. That setting belongs to the OS/browser; the original and standalone routes both consult it.

## When embedding

- Preserve visible focus, text labels and status text. Don't hide the only numeric indicator or communicate a decision through color alone.
- Give your wrapper its own instructions if the control is part of a larger process. Provide an alternate native input when a workflow needs simple direct entry or your testing finds a barrier.
- Test the actual application with keyboard, high zoom, forced colors if relevant, and assistive technologies your audience uses. Native color picker UI and touch behavior can vary by platform.
- The contrast checker evaluates relative luminance for one foreground/background pair. It does not analyze transparency, gradients, text size, visual hierarchies, or whole-page accessibility.

The documented browser checks cover Chromium desktop, mobile emulation, native keyboard activation, reduced motion and touch. Real-device coverage, formal screen-reader support, cross-engine behavior and WCAG certification are not asserted. See [verification](verification.md) and [support](../SUPPORT.md).
