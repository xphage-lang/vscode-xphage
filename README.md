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

## Requirements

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
