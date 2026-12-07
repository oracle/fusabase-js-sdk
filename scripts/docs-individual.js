// Copyright (c) 2015, 2026, Oracle and/or its affiliates.
//
// This software is dual-licensed to you under the Universal Permissive License
// (UPL) 1.0 as shown at https://oss.oracle.com/licenses/upl and Apache License
// 2.0 as shown at https://www.apache.org/licenses/LICENSE-2.0. You may choose
// either license.

import { spawnSync } from 'child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const typedocCli = path.join(root, 'node_modules', 'typedoc', 'bin', 'typedoc');

const packages = [
  'app',
  'app-trust',
  'auth',
  'auth-core',
  'fusabase-collections',
  'fusabase-relational',
  'logger',
  'oracledb',
  'relational',
  'storage',
  'ui'
];

function entryPointFor(packageName) {
  const sourceIndex = path.join(root, 'packages', packageName, 'src', 'index.ts');
  if (existsSync(sourceIndex)) return sourceIndex;

  const loggerEntryPoint = path.join(root, 'packages', packageName, 'LogLevel.ts');
  if (existsSync(loggerEntryPoint)) return loggerEntryPoint;

  throw new Error(`No TypeDoc entry point found for ${packageName}.`);
}

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(file) : entry.name.endsWith('.html') ? [file] : [];
  });
}

function individualImport(packageName, name) {
  const mapping = {
    '@fusabase/fusabase-collections/app': '@fusabase/app',
    '@fusabase/fusabase-collections/app-trust': '@fusabase/app-trust',
    '@fusabase/fusabase-collections/auth': '@fusabase/auth',
    '@fusabase/fusabase-collections/oracledb': '@fusabase/oracledb',
    '@fusabase/fusabase-collections/storage': '@fusabase/storage',
    '@fusabase/fusabase-relational': '@fusabase/relational'
  };
  return mapping[name] ?? name;
}

function rewriteExampleImports(output, packageName) {
  for (const file of htmlFiles(output)) {
    const original = readFileSync(file, 'utf8');
    const updated = original.replace(/<pre><code\b[^>]*>[\s\S]*?<\/pre>/g, block => {
      if (!/<span[^>]*>import<\/span>/.test(block)) return block;
      return Object.keys({
        '@fusabase/fusabase-collections/app-trust': true,
        '@fusabase/fusabase-collections/oracledb': true,
        '@fusabase/fusabase-collections/storage': true,
        '@fusabase/fusabase-collections/auth': true,
        '@fusabase/fusabase-collections/app': true,
        '@fusabase/fusabase-relational': true
      }).reduce((html, name) => html.replaceAll(name, individualImport(packageName, name)), block);
    });
    if (updated !== original) writeFileSync(file, updated, 'utf8');
  }
}

for (const packageName of packages) {
  const packageDirectory = path.join(root, 'packages', packageName);
  const readme = path.join(packageDirectory, 'README.md');
  const output = path.join(root, 'docs', `api-reference-individual-${packageName}`);
  const args = [
    '--entryPoints',
    entryPointFor(packageName),
    '--out',
    output,
    '--name',
    `@fusabase/${packageName} JavaScript SDK Reference`,
    '--includeVersion',
    '--excludePrivate',
    '--excludeProtected',
    '--excludeInternal',
    '--hideGenerator',
    '--readme',
    existsSync(readme) ? readme : 'none'
  ];

  console.log(`[docs] Generating scoped reference for @fusabase/${packageName}.`);
  const result = spawnSync(typedocCli, args, {
    cwd: root,
    stdio: 'inherit'
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
  if (!packageName.startsWith('fusabase-')) rewriteExampleImports(output, packageName);
}
