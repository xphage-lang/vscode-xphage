# Changelog

All notable changes to the XPhage VS Code extension are documented
here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.1.3] - 2026-12-31

### Changed

- The UI framework is now **PhageUI** (formerly Fusion UI): the
  extension description, README, snippet descriptions and keywords
  use the new name, and the `.xui` app snippet links `"phageui"`.
  The `fusion` / `flux` `.xui` vocabulary itself is unchanged.
- README and release notes recommend XPhage compiler 0.3.4 or newer.

### Added

- Grammar highlighting for `vortex` / `catch` / `finally` and the
  PhageUI kit controls (`Card`, `Accordion`, `Select`, `Tooltip`,
  `Skeleton`, `Spinner`, `Segmented`, `Stepper`), plus the
  `.gradient` weave modifier.
- Snippets for `vortex`/`catch`/`finally` and a PhageUI kit card.

## [0.1.2] - 2026-12-15

### Changed

- README now links to The XPhage Book, Spore and the main
  xphage-lang/XPhage repository, includes a hello-world example,
  and recommends XPhage compiler 0.2.4 or newer.

## [0.1.1] - 2026-12-15

### Added

- PhageUI `.xui` vocabulary in the TextMate grammar: `fusion`,
  `flux`, `emit` / `absorb`, widgets (including `Scaffold`,
  `BeamBar`, `NavOrbit`, `Stream`, `Veil`, `Rise`, `Fan`,
  `TextField` and `Probe`), `weave()` modifiers, Scaffold slots,
  and theme/typography roles.
- Fusion `.xui` snippets for apps, cards, text/search fields, lazy
  lists, dialogs, sheets, menus, components and `flux` state.
- Folding and on-enter indentation rules for `.xui` blocks.

### Changed

- README now documents the current compiler integration
  (incremental LSP sync and document symbols) and recommends
  XPhage compiler 0.2.3 or newer.

### Added

- Release workflow publishes the packaged `.vsix` to Open VSX
  (namespace `xphage-lang`) using the `OVSX_PAT` repository secret,
  skipping versions that are already published. A manual dispatch
  can publish an existing release tag without recreating its
  GitHub Release.
- Extension 0.1.0 published on
  [Open VSX](https://open-vsx.org/extension/xphage-lang/vscode-xphage);
  README and the XPhage Book now link to it. Namespace ownership
  was granted by the Open VSX team, so the listing now shows as
  verified.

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
