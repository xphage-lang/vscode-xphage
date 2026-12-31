# XPhage for VS Code

Official [XPhage](https://xphage-lang.github.io/) language support for
Visual Studio Code.

New to XPhage? Start with [The XPhage Book](https://xphage-lang.github.io/book/),
browse packages on [Spore](https://xphage-lang.github.io/Spore/), and see the
compiler itself at [xphage-lang/XPhage](https://github.com/xphage-lang/XPhage)
— a star there helps other developers find the language.

## Features

- Syntax highlighting for `.xp`, `.xh`, `.xui` and `.xp0` files
  (TextMate grammar, including `pulse` / `beam` / `probe` / `forge` /
  `Echo`, f-strings, `~link`, and the PhageUI `.xui` vocabulary:
  `fusion` / `flux` / `emit` / `absorb`, widgets such as `Vision`,
  `Trigger`, `Orbit`, `Scaffold`, `BeamBar`, `NavOrbit`, `Stream`,
  `Veil`, `Rise`, `Fan`, `TextField` and `Probe`, the kit controls
  (`Card`, `Accordion`, `Select`, `Tooltip`, `Skeleton`, `Spinner`,
  `Segmented`, `Stepper`), plus `weave()`
  modifiers and theme/typography roles)
- Live diagnostics from the compiler's real semantic analyzer, with the
  same `XP` codes the compiler prints
- Completion (keywords, standard library modules after `~link`, and the
  document's own declarations), hover signatures and go-to-definition
  via `xphage lsp`
- Document formatting via `xphage fmt` — the compiler's own idempotent
  formatter, in the standard library style
- Snippets for `pulse main`, `forge`, `probe`, `~link`, Echo, and
  PhageUI `.xui` apps, cards, text/search fields, lazy lists,
  dialogs, sheets, menus, components and `flux` state

## Try it

```xphage
pulse main() {
    beam "Hello from XPhage"
}
```

Save as `hello.xp` and run `xphage run hello.xp`.

## Install

Install from
[Open VSX](https://open-vsx.org/extension/xphage-lang/vscode-xphage)
(verified `xphage-lang` namespace; search for
`xphage-lang.vscode-xphage` in VS Code-compatible
editors that use Open VSX), or download
`vscode-xphage-0.1.3.vsix` from the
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
   npm run package   # builds vscode-xphage-0.1.3.vsix
   ```

2. Install the `.vsix`:

   ```sh
   code --install-extension vscode-xphage-0.1.3.vsix
   ```

   Or in VS Code: Extensions view → `...` menu → **Install from
   VSIX...** and pick the file.

3. Reload VS Code and open a `.xp` file.

## Requirements

**XPhage compiler 0.3.4 or newer** is recommended. The extension
drives `xphage lsp` and `xphage fmt` from the installed compiler,
so diagnostics, completion, hover, go-to-definition, document
symbols and formatting follow that compiler version. Syntax
highlighting and snippets work without a compiler.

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

## Compiler integration

The extension is a thin client: language features come from the
installed `xphage` binary (`xphage lsp` / `xphage fmt`), so updating
the compiler updates diagnostics and language features without an
extension update. Current compilers provide incremental document
sync, completion, hover, go-to-definition and document symbols.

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
