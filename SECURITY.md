# Security policy

## Reporting

If [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/swatch-wave-ui/security/advisories) is enabled, report security-sensitive findings there. Otherwise open a minimal issue asking the maintainer for a private reporting channel; do not include technical detail, personal information, credentials, or exploitable data in the public issue.

Include the affected tool, exact version/commit, use context and enough information for a private assessment. Do not assume older snapshots, forks, or third-party integrations receive patches; consult [published releases](https://github.com/brajesh31-dev/swatch-wave-ui/releases).

## Consumer guidance

The UI runs in the browser, ships no runtime dependencies, and accepts six-digit hex values for color properties. It does not store or send user palette data itself. Treat integration events as UI state, not a security boundary. Keep registry credentials in local/environment secret storage and verify the archive or registry integrity before installation. See [architecture](docs/architecture.md), [distribution](docs/distribution.md), and [verification](docs/verification.md).
