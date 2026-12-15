# XPhage for VS Code

Official [XPhage](https://xphage-lang.github.io/) language support for
Visual Studio Code.

## Features

- Syntax highlighting for `.xp`, `.xh`, `.xui` and `.xp0` files
  (TextMate grammar, including `pulse` / `beam` / `probe` / `forge` /
  `Echo`, f-strings and `~link`)
- Live diagnostics from the compiler's real semantic analyzer, with the
  same `XP` codes the compiler prints
- Completion (keywords, standard library modules after `~link`, and the
  document's own declarations), hover signatures and go-to-definition
  via `xphage lsp`
- Document formatting via `xphage fmt` — the compiler's own idempotent
  formatter, in the standard library style
- Snippets for `pulse main`, `forge`, `probe`, `~link` and Echo

## Install

Install from
[Open VSX](https://open-vsx.org/extension/xphage-lang/vscode-xphage)
(verified `xphage-lang` namespace; search for
`xphage-lang.vscode-xphage` in VS Code-compatible
editors that use Open VSX), or download
`vscode-xphage-0.1.0.vsix` from the
[latest GitHub Release](https://github.com/xphage-lang/vscode-xphage/releases/latest)
and install it as below. The extension is not on the VS Code
Marketplace yet; that channel will be announced here when it is
live.

1. Download the `.vsix` from the release page above, or build it
   from source:

   ```sh
   git clone https://github.com/xphage-lang/vscode-xphage
   cd vscode-xphage
   npm ci
   npm run package   # builds vscode-xphage-0.1.0.vsix
   ```

2. Install the `.vsix`:

   ```sh
   code --install-extension vscode-xphage-0.1.0.vsix
   ```

   Or in VS Code: Extensions view → `...` menu → **Install from
   VSIX...** and pick the file.

3. Reload VS Code and open a `.xp` file.

## Requirements

**XPhage compiler 0.1.3 or newer** is required for the language
server and formatter: the extension drives `xphage lsp` and
`xphage fmt`, which first ship in v0.1.3. With an older compiler
(such as v0.1.2) on your `PATH`, syntax highlighting and
snippets work, but live diagnostics, completion, hover,
go-to-definition and formatting do not.

The extension drives the `xphage` compiler binary; it does not bundle
one. Install the compiler first, for example with
[xforge](https://github.com/xphage-lang/xforge) (which installs the
compiler and XPM together), or follow the
[install guide](https://xphage-lang.github.io/install/). In GitHub
Actions, use
[setup-xphage](https://github.com/xphage-lang/setup-xphage).

The binary must be on your `PATH` as `xphage`, or point the extension
at it with the `xphage.path` setting. If the binary cannot be found,
the extension says so clearly and highlighting/snippets keep working.

## Settings

| Setting | Default | Meaning |
|---|---|---|
| `xphage.path` | `xphage` | Path to the compiler binary (`xphage lsp` / `xphage fmt`) |
| `xphage.enableLsp` | `true` | Start the language server |
| `xphage.trace.server` | `off` | LSP protocol tracing |

Command: **XPhage: Restart Language Server**.

## Known limits

The language server uses full document sync, and hover /
go-to-definition resolve declarations in the current file. These are
compiler-side limits and improve with the compiler; the extension
needs no update to pick them up.

## Development

```sh
npm ci
npm run compile
npm run validate   # JSON contributions are well-formed
npm run package    # build a .vsix
```

Press `F5` in VS Code to launch an Extension Development Host.

## License

AGPL-3.0, like the rest of the XPhage ecosystem tools. By
[AeonCoreX](https://xphage-lang.github.io/) — *From Silicon to the
Stars*.
