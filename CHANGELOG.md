# Changelog

All notable changes to the XPhage VS Code extension are documented
here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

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
