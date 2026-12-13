import * as vscode from 'vscode';
import { spawn } from 'child_process';
import {
  LanguageClient,
  LanguageClientOptions,
  ServerOptions,
  TransportKind,
} from 'vscode-languageclient/node';

let client: LanguageClient | undefined;
let output: vscode.OutputChannel;

function xphagePath(): string {
  return vscode.workspace.getConfiguration('xphage').get<string>('path') || 'xphage';
}

function checkBinary(path: string): Promise<boolean> {
  return new Promise((resolve) => {
    const proc = spawn(path, ['--version'], { shell: false });
    proc.on('error', () => resolve(false));
    proc.on('close', (code) => resolve(code === 0));
  });
}

async function startServer(context: vscode.ExtensionContext): Promise<void> {
  const config = vscode.workspace.getConfiguration('xphage');
  if (!config.get<boolean>('enableLsp', true)) {
    return;
  }
  const command = xphagePath();
  if (!(await checkBinary(command))) {
    const choice = await vscode.window.showErrorMessage(
      `XPhage: could not run "${command} --version". Install the compiler (for example with xforge) ` +
        'or set "xphage.path" to the xphage binary. Syntax highlighting and snippets still work.',
      'Open Settings',
      'Install XPhage',
    );
    if (choice === 'Open Settings') {
      await vscode.commands.executeCommand('workbench.action.openSettings', 'xphage.path');
    } else if (choice === 'Install XPhage') {
      await vscode.env.openExternal(vscode.Uri.parse('https://xphage-lang.github.io/install/'));
    }
    return;
  }

  const serverOptions: ServerOptions = {
    command,
    args: ['lsp'],
    transport: TransportKind.stdio,
  };
  const clientOptions: LanguageClientOptions = {
    documentSelector: [{ scheme: 'file', language: 'xphage' }],
    outputChannel: output,
  };
  client = new LanguageClient('xphage', 'XPhage Language Server', serverOptions, clientOptions);
  context.subscriptions.push(client);
  await client.start();
}

/** Format with `xphage fmt` (stdin -> stdout), the compiler's own formatter. */
class XPhageFormatter implements vscode.DocumentFormattingEditProvider {
  async provideDocumentFormattingEdits(
    document: vscode.TextDocument,
  ): Promise<vscode.TextEdit[]> {
    const command = xphagePath();
    const original = document.getText();
    const formatted = await new Promise<string | undefined>((resolve) => {
      const proc = spawn(command, ['fmt'], { shell: false });
      let stdout = '';
      let stderr = '';
      proc.stdout.on('data', (d) => (stdout += d.toString()));
      proc.stderr.on('data', (d) => (stderr += d.toString()));
      proc.on('error', (err) => {
        output.appendLine(`xphage fmt failed to start: ${err.message}`);
        resolve(undefined);
      });
      proc.on('close', (code) => {
        if (code === 0) {
          resolve(stdout);
        } else {
          output.appendLine(`xphage fmt exited with ${code}: ${stderr}`);
          resolve(undefined);
        }
      });
      proc.stdin.end(original);
    });
    if (formatted === undefined || formatted === original) {
      return [];
    }
    const fullRange = new vscode.Range(
      document.positionAt(0),
      document.positionAt(original.length),
    );
    return [vscode.TextEdit.replace(fullRange, formatted)];
  }
}

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  output = vscode.window.createOutputChannel('XPhage');
  context.subscriptions.push(output);

  context.subscriptions.push(
    vscode.languages.registerDocumentFormattingEditProvider(
      { scheme: 'file', language: 'xphage' },
      new XPhageFormatter(),
    ),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('xphage.restartServer', async () => {
      if (client) {
        await client.stop();
        client = undefined;
      }
      await startServer(context);
    }),
  );

  await startServer(context);
}

export async function deactivate(): Promise<void> {
  if (client) {
    await client.stop();
    client = undefined;
  }
}
