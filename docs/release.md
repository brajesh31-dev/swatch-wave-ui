# Release checklist

A release is a distinct step after the root, Studio and packages pass their own gates. Never replace an existing tag or set up a channel without authorization.

1. **Qualify the source.** Run [verification](verification.md) with the final checkout. Keep commits to a single file each. Confirm the original reconstruction checksum, source layout, static paths and package names.
2. **Triage project state.** Inspect Issues, PRs, Dependabot and Actions. Fix applicable issues, merge compatible and tested changes, and leave any genuine blocker visible. Empty Issues and PRs do not prove that security is clear.
3. **Verify same-commit deployment.** Confirm hosted CI and Pages on the final `main` SHA, then open the live original scene, Studio, independent demos and [version.json](https://brajesh31-dev.github.io/swatch-wave-ui/version.json). The candidate's SHA and the deployed SHA must agree before treating the deployment as current.
4. **Publish a new verified version.** Use the [verified publish workflow](../.github/workflows/publish.yml) with the exact SHA and version once authorized. It refuses a pre-existing tag, checks build/deployment status and open queues, verifies nine package tarballs, and checks remote GitHub Packages integrity. Inspect all nine packages and the checksum-bearing GitHub Release independently after execution.
5. **Verify optional channels separately.** Public npm needs its own authorization, account/registry access and exact-version verification. A GitHub Packages result doesn't establish npmjs.com public availability. Don't claim a CDN or registry pathway without evidence.
6. **Record the result.** Keep actual links and relevant workflow/commit proof with the release or project status. Do not reuse prior passing checks after a source change.

Current authoritative checks are linked from [distribution](distribution.md). For a routine patch that does not add controls, retain the current APIs and original artwork; changing docs or a workflow isn't a reason to silently rewrite a historical tag.
