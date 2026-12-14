# Authoring with Swatch Wave

## Compose on the client

Import only the controls you render. Place their markup in the same route and wait for the custom definitions before setting properties. In SSR frameworks, put the imports in a client-only effect or dynamically import them in the browser; the modules reference browser APIs when evaluated.

~~~html
<swatch-wave-rail></swatch-wave-rail>
<swatch-wave-color-orb></swatch-wave-color-orb>
<p id="palette-status" role="status">No anchors pinned.</p>
~~~

~~~js
import '@brajesh31-dev/swatch-wave-ui-wave-rail';
import '@brajesh31-dev/swatch-wave-ui-color-orb';

await Promise.all([
  customElements.whenDefined('swatch-wave-rail'),
  customElements.whenDefined('swatch-wave-color-orb'),
]);

const rail = document.querySelector('swatch-wave-rail');
const orb = document.querySelector('swatch-wave-color-orb');
const status = document.querySelector('#palette-status');
const listeners = new AbortController();
const options = { signal: listeners.signal };

function previewColor({ detail }) {
  orb.color = detail.hex;
}

function recordSelection({ detail }) {
  // This callback is the right place to update your own store.
  const anchors = [...detail.anchors];
  status.textContent = anchors.length
    ? 'Pinned colors: ' + anchors.join(', ')
    : 'No anchors pinned.';
}

rail.addEventListener('wave-preview', previewColor, options);
rail.addEventListener('wave-anchor-change', recordSelection, options);

// Call on component route teardown:
// listeners.abort();
~~~

Preview events are transient; do not save or submit a business action for every hover. Commit events are the reliable input for saving anchors. If your application accepts concurrent edits, own synchronization and validation in your application model. The component only provides local values and feedback. Programmatic assignments do not dispatch changes. Use `textContent` for user-visible text, not markup concatenation.

## Extend a local component

1. Add an isolated demo or reproduction first. Compare the original scene and workbench to make sure your changes belong in the intended layer.
2. Preserve the published tags, payload names and timing boundaries. If you add a new event, describe whether it fires during input, on commit, or merely after an attempt.
3. Separate semantics from motion. The next tool should get its event even when a transition is bypassed. Match pointer, touch, keyboard and reduced-motion behavior.
4. Disconnect frame loops, observers and listeners when the component is removed. Prefer original vector, browser paint or CSS assets; document asset rights in [NOTICE](../NOTICE).
5. Verify the isolated demo and tarball in a clean consumer. Commit one file at a time. See [contributing](../CONTRIBUTING.md), [API contract](components.md), and [verification](verification.md).
