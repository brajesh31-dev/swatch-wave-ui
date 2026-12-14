# Release checklist

1. Verify the root reconstruction checksum, Node contracts, browser interactions, independent tarball installs and Pages build.
2. Push one file per commit and confirm exact-main CI and Pages Actions run green. Check live root, studio, isolated demos and exact SHA in `version.json`. Resolve open issues, PRs and applicable dependency alerts first.
3. Use the verified release workflow for a new tag only; never overwrite a release. Confirm release checksums and package assets.
4. Verify GitHub Packages separately for all eight leaves and the umbrella. Public npmjs.com is separate; use its trusted publisher with correct registry access only once separately authorized and available.
5. Add completed evidence to the release notes or status; a green package dry run is not publish evidence.
