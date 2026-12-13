# Changelog

All notable changes to the XPhage VS Code extension are documented
here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Release workflow publishes the packaged `.vsix` to Open VSX
  (namespace `xphage-lang`) using the `OVSX_PAT` repository secret,
  skipping versions that are already published. A manual dispatch
  can publish an existing release tag without recreating its
  GitHub Release.
- Extension 0.1.0 published on
  [Open VSX](https://open-vsx.org/extension/xphage-lang/vscode-xphage);
  README and the XPhage Book now link to it. Namespace ownership
  verification is pending with the Open VSX team, so the listing
  currently shows as unverified.

## [0.1.0] - 2026-12-13

### Added

- Language registration for `.xp`, `.xh`, `.xui` and `.xp0` with a
  TextMate grammar and language configuration (brackets, comments,
  auto-close).
- Language server client launching `xphage lsp`: live diagnostics,
  completion, hover and go-to-definition, with a clear error and
  install guidance when the compiler binary is not found.
- Document formatting through `xphage fmt`.
- Snippets for `pulse main`, `forge`, `probe`, `~link` and Echo.
- `xphage.path`, `xphage.enableLsp` and `xphage.trace.server`
  settings, plus an **XPhage: Restart Language Server** command.
- CI that compiles the extension, validates the JSON contributions
  and packages a `.vsix` artifact.
