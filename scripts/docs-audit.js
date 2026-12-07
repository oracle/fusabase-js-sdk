// Copyright (c) 2026, Oracle and/or its affiliates.
//
// Audits JSDoc examples before they are published by TypeDoc. This deliberately
// reads source comments rather than generated HTML so a bad example is caught
// even when only a subset of references is built.

import fs from 'fs/promises';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageNames = [
  'app', 'app-trust', 'auth', 'auth-core', 'fusabase-collections',
  'fusabase-relational', 'logger', 'oracledb', 'relational', 'storage', 'ui'
];
const sourcePackages = new Set(['app', 'app-trust', 'auth', 'auth-core', 'oracledb', 'relational', 'storage']);
const allowedConstructors = new Set([
  'AbortController', 'Blob', 'Date', 'EmailAuthProvider', 'FacebookAuthProvider',
  'FieldPath', 'GithubAuthProvider', 'GoogleAuthProvider', 'IdcsAuthProvider',
  'OAuthProvider', 'PhoneAuthProvider', 'RecaptchaVerifier', 'SAMLAuthProvider',
  'Timestamp'
]);
const keywords = new Set([
  'as', 'async', 'await', 'const', 'else', 'false', 'for', 'from', 'function',
  'if', 'import', 'in', 'let', 'new', 'null', 'of', 'return', 'true', 'undefined',
  'void', 'while'
]);
const publicImport = /^(?:@fusabase\/fusabase-collections(?:\/(?:app|app-trust|auth|oracledb|storage))?|@fusabase\/fusabase-relational)$/;

async function filesUnder(directory, matcher = file => /\.(?:ts|d\.ts)$/.test(file)) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async entry => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return filesUnder(target, matcher);
    return matcher(entry.name) ? [target] : [];
  }));
  return files.flat();
}

function examplesIn(text, file) {
  const examples = [];
  const comment = /\/\*\*[\s\S]*?\*\//g;
  for (const match of text.matchAll(comment)) {
    if (!match[0].includes('@example')) continue;
    const following = text.slice((match.index ?? 0) + match[0].length, (match.index ?? 0) + match[0].length + 600);
    const symbol = following.match(/(?:export\s+)?(?:declare\s+)?(?:abstract\s+)?(?:class|function|const|interface|type|enum)\s+([A-Za-z_$][\w$]*)|(?:^|\n)\s*(?:async\s+)?([A-Za-z_$][\w$]*)\s*\(/m);
    const line = text.slice(0, match.index).split('\n').length;
    const blocks = [...match[0].matchAll(/@example(?:\s*\n)?\s*\*?\s*```(?:ts|typescript|javascript|js)?\s*\n([\s\S]*?)\*\s*```/g)];
    for (const block of blocks) {
      const code = block[1].replace(/^\s*\* ?/gm, '').trim();
      examples.push({
        file: path.relative(root, file), line, symbol: symbol?.[1] ?? symbol?.[2] ?? '(unknown)',
        classification: /\/internal\b|\/internal\//.test(file) || /@internal\b/.test(match[0]) ? 'internal' : 'public',
        code
      });
    }
  }
  return examples;
}

function identifiers(code) {
  const declared = new Set();
  for (const match of code.matchAll(/\b(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)|\bimport\s+(?:\{([^}]+)\}|\*\s+as\s+([\w$]+)|([\w$]+))/g)) {
    for (const name of [match[1], match[3], match[4], ...(match[2]?.match(/[A-Za-z_$][\w$]*/g) ?? [])]) if (name) declared.add(name);
  }
  const known = new Set([...declared, ...allowedConstructors, ...keywords, 'console', 'Promise', 'Error']);
  const words = code.replace(/(['"`])(?:\\.|(?!\1)[\s\S])*\1/g, '').match(/[A-Za-z_$][\w$]*/g) ?? [];
  return [...new Set(words.filter(word => !known.has(word)))].filter(word => !['ts', 'javascript', 'js'].includes(word));
}

function imports(code) {
  return [...code.matchAll(/\bimport[\s\S]*?\sfrom\s+["']([^"']+)["']/g)].map(match => match[1]);
}

function constructors(code) {
  return [...code.matchAll(/\bnew\s+([A-Za-z_$][\w$]*)/g)].map(match => match[1]);
}

async function auditRenderedDocs(errors) {
  const docsRoot = path.join(root, 'docs');
  for (const packageName of ['auth', 'fusabase-collections', 'fusabase-relational']) {
    const directory = path.join(docsRoot, `api-reference-individual-${packageName}`);
    try {
      const html = await filesUnder(directory, file => file.endsWith('.html'));
      const text = await Promise.all(html.map(file => fs.readFile(file, 'utf8')));
      const expected = packageName === 'auth' ? '@fusabase/auth' : `@fusabase/${packageName}`;
      if (text.some(page => page.includes(expected))) continue;
      errors.push(`individual ${packageName}: generated examples do not contain ${expected} imports`);
    } catch { errors.push(`individual ${packageName}: generated reference directory is missing`); }
  }
  const complete = path.join(docsRoot, 'api-reference-complete-fusabase');
  try {
    const html = await filesUnder(complete, file => file.endsWith('.html'));
    const text = await Promise.all(html.map(file => fs.readFile(file, 'utf8')));
    const examples = text.join('\n').match(/<pre><code[\s\S]*?<\/pre>/g) ?? [];
    const importExamples = examples.filter(block => /<span[^>]*>import<\/span>/.test(block));
    if (importExamples.some(block => block.includes('@fusabase/'))) errors.push('complete-fusabase: scoped @fusabase/ import found in a rendered example');
    if (!importExamples.some(block => /fusabase\//.test(block))) {
      errors.push('complete-fusabase: rendered examples do not contain unscoped fusabase/ imports');
    }
  } catch { errors.push('complete-fusabase: generated reference directory is missing'); }
}

async function main() {
  const errors = [];
  const inventory = [];
  for (const packageName of sourcePackages) {
    const directory = path.join(root, 'packages', packageName, 'src');
    for (const file of await filesUnder(directory)) {
      const text = await fs.readFile(file, 'utf8');
      if (/void result;/.test(text)) errors.push(`${path.relative(root, file)}: generated void result placeholder`);
      if (/Executes the [A-Za-z_$][\w$]* operation for this public SDK type\./.test(text)) {
        errors.push(`${path.relative(root, file)}: generated operation-summary placeholder`);
      }
      for (const example of examplesIn(text, file)) {
        const imported = imports(example.code);
        const constructed = constructors(example.code);
        const generic = /\bvalue\b|\bargument\d+\b|["']example["']|\{\s*title\s*:\s*["']Example["']\s*\}/.test(example.code);
        const badConstructors = constructed.filter(name => !allowedConstructors.has(name));
        inventory.push({ ...example, imports: imported, constructors: constructed, undefinedVariables: identifiers(example.code), genericValues: generic });
        if (generic) errors.push(`${example.file}:${example.line} ${example.symbol}: generic example value`);
        if (badConstructors.length) errors.push(`${example.file}:${example.line} ${example.symbol}: forbidden constructor(s): ${badConstructors.join(', ')}`);
        if (imported.some(name => !publicImport.test(name))) {
          errors.push(`${example.file}:${example.line} ${example.symbol}: example import must use a public Fusabase package entry point: ${imported.join(', ')}`);
        }
      }
    }
  }
  await fs.mkdir(path.join(root, 'docs'), { recursive: true });
  await fs.writeFile(path.join(root, 'docs', 'example-inventory.json'), `${JSON.stringify(inventory, null, 2)}\n`);
  if (process.argv.includes('--rendered')) await auditRenderedDocs(errors);
  console.log(`[docs:audit] wrote inventory for ${inventory.length} JSDoc example block(s).`);
  if (errors.length) {
    console.error(`[docs:audit] ${errors.length} violation(s):\n${errors.map(error => `- ${error}`).join('\n')}`);
    process.exit(1);
  }
}

main().catch(error => { console.error(error); process.exit(1); });
