// Validate every JSON contribution the extension ships.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const files = [
  'package.json',
  'language-configuration.json',
  'syntaxes/xphage.tmLanguage.json',
  'snippets/xphage.json',
  'tsconfig.json',
];
for (const file of files) {
  JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  console.log(`ok ${file}`);
}
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const exts = pkg.contributes.languages[0].extensions;
for (const ext of ['.xp', '.xh', '.xui', '.xp0']) {
  if (!exts.includes(ext)) throw new Error(`missing extension ${ext}`);
}
if (!fs.existsSync(path.join(root, pkg.icon))) throw new Error('icon missing');
console.log('all contributions valid');
