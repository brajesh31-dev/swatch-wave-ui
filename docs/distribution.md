# Distribution and publication status

Each distribution channel requires separate evidence. Version `1.0.0` is declared in the nine manifests; this is a build input, not proof of a release or registry publication.

| Channel | What to trust | Where to check |
| --- | --- | --- |
| GitHub Pages | A working route and the commit in the live version file. Pages is a moving preview, not an immutable download. | [Original scene](https://brajesh31-dev.github.io/swatch-wave-ui/) · [Color Studio](https://brajesh31-dev.github.io/swatch-wave-ui/studio/) · [Version](https://brajesh31-dev.github.io/swatch-wave-ui/version.json) |
| Local package artifacts | `npm run pack` produces nine checksum-listed tarballs. The browser suite tests offline installs and registration, not a remote registry. | [Installation](installation.md) · [Verification](verification.md) |
| GitHub Release | An actual tag plus matching archive and checksum attachments. No publication is inferred from Actions or package manifests. | [Releases](https://github.com/brajesh31-dev/swatch-wave-ui/releases) |
| GitHub Packages | Package listings and authenticated install evidence for the exact versions. No anonymous installation claim. | [Repository packages](https://github.com/brajesh31-dev/swatch-wave-ui/packages) |
| Public npm | The exact package/version shown by npmjs.com or its REST registry. Public npm publication is not confirmed here. | [Public npm package page](https://www.npmjs.com/package/@brajesh31-dev/swatch-wave-ui) |
| CDN or shadcn | No verified npm CDN, versioned GitHub CDN, or shadcn distribution is claimed for this project. | Use a reviewed source module or a verified release archive. |

Verify the channel your project will actually use. To query a registry directly, run `npm view @brajesh31-dev/swatch-wave-ui-wave-rail@1.0.0 version --registry=https://registry.npmjs.org`, or replace that registry with the authenticated GitHub Packages endpoint for its counterpart. The two answers are independent. Never bypass a registry account hold or change an existing tag to make an install command work.
