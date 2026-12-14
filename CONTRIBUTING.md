# Contributing to Swatch Wave UI

The original fullscreen reconstruction is a preserved reference experience; author new interactions in the Studio or the matching standalone folder, not in the root scene.

1. Read the [architecture](docs/architecture.md), [choreography](docs/choreography.md) and relevant [component contract](docs/components.md).
2. Describe which behavior changes. Keep the component independently usable and accept keyboard, pointer or touch equivalents where relevant. Preserve native focus, reduced motion, and existing property/event behavior unless a breaking change is intentional and documented.
3. Use original code and assets or record the applicable rights in [NOTICE](NOTICE). Release and package credentials do not belong in source, screenshots or discussions.
4. Run [verification](docs/verification.md). Test the isolated entry point, not only the connected workbench. For a motion change include evidence from normal and reduced-motion modes.
5. Keep **one file per commit**. Use the pull request to summarize the implementation, limitations, exact checks and unaffected routes. Resolve review or technical blockers before qualifying a release.

Need help? Use [support](SUPPORT.md); report vulnerabilities privately via [security](SECURITY.md).
