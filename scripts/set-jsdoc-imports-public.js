// Copyright (c) 2015, 2026, Oracle and/or its affiliates.

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packagesDir = path.join(root, 'packages');
const sourceExtensions = new Set(['.ts', '.d.ts']);

async function sourceFiles(directory) {
  const files = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'dist' && entry.name !== 'node_modules') {
        files.push(...(await sourceFiles(fullPath)));
      }
    } else if (sourceExtensions.has(path.extname(entry.name)) || entry.name.endsWith('.d.ts')) {
      files.push(fullPath);
    }
  }
  return files;
}

const publicImports = new Map([
  ['@fusabase/app', '@fusabase/fusabase-collections/app'],
  ['@fusabase/app-trust', '@fusabase/fusabase-collections/app-trust'],
  ['@fusabase/auth', '@fusabase/fusabase-collections/auth'],
  ['@fusabase/auth-core', '@fusabase/fusabase-collections/auth'],
  ['@fusabase/oracledb', '@fusabase/fusabase-collections/oracledb'],
  ['@fusabase/storage', '@fusabase/fusabase-collections/storage'],
  ['@fusabase/relational', '@fusabase/fusabase-relational']
]);

function descriptionFor(operation) {
  const words = operation.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
  const descriptions = {
    abort: 'Cancels the operation.',
    abortSignal: 'Sets the abort signal used by the request.',
    commit: 'Commits the pending changes.',
    createSignedUrl: 'Creates a time-limited URL for a stored object.',
    createSignedUrls: 'Creates time-limited URLs for stored objects.',
    getMetadata: 'Retrieves the object metadata.',
    getPublicUrl: 'Returns the public URL for a stored object.',
    list: 'Lists the objects at a storage path.',
    pause: 'Pauses the operation.',
    resume: 'Resumes the operation.',
    snapshot: 'Returns the current operation snapshot.',
    start: 'Starts the operation.',
    update: 'Updates the resource.',
    uploadResumable: 'Uploads an object with resumable transfer support.',
    uploadToSignedUrl: 'Uploads an object through a signed URL.'
  };
  return descriptions[operation] ?? `Configures or runs the ${words} operation.`;
}

function removePlaceholderExamples(text) {
  return text.replace(/\/\*\*[\s\S]*?\*\//g, comment => {
    const updated = comment.replace(/Executes the ([A-Za-z_$][\w$]*) operation for this public SDK type\./g,
      (_, operation) => descriptionFor(operation));
    if (!/void result;/.test(updated)) return updated;
    // A placeholder snippet is worse than no snippet: it cannot be pasted,
    // refers to a made-up client, and teaches an unsupported package import.
    // Preserve the real prose and parameter documentation instead.
    return updated.replace(
      /\n\s*\*\s*@example\s*\n\s*\*\s*```(?:ts|typescript|js|javascript)?\s*\n[\s\S]*?\n\s*\*\s*```/,
      ''
    );
  });
}

function removeUnrelatedAuthExamples(text) {
  return text.replace(
    /\n\s*\* @example\s*\n\s*\* ```ts\s*\n\s*\* import \{ initializeApp \} from "@fusabase\/fusabase-collections\/app";\s*\n\s*\* import \{ getAuth, onAuthStateChanged \} from "@fusabase\/fusabase-collections\/auth";\s*\n\s*\* const app = initializeApp\(config\);\s*\n\s*\* const auth = getAuth\(app\);\s*\n\s*\* onAuthStateChanged\(auth, user => console\.log\(user\)\);\s*\n\s*\* ```/g,
    ''
  ).replace(
    /\n\s*\* @example\s*\n\s*\* ```ts\s*\n\s*\* import \{ createClient \} from "@fusabase\/fusabase-relational";\s*\n\s*\* const client = createClient\(config\.ords_host, config\);\s*\n\s*\* const \{ data: user, error \} = await client\.auth\.getUser\(\);\s*\n\s*\* ```/g,
    ''
  );
}

function setupForExample(file, code) {
  const declared = new Set([...code.matchAll(/\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)/g)].map(match => match[1]));
  const needs = name => new RegExp(`\\b${name}\\b`).test(code) && !declared.has(name);
  if (file.includes(`${path.sep}relational${path.sep}`) && ['client', 'auth', 'files', 'query', 'database'].some(needs)) return [
    'import { createClient } from "@fusabase/fusabase-relational";', '', 'const client = createClient(config.ords_host, config);'
  ];
  if ((file.includes(`${path.sep}auth${path.sep}`) || file.includes(`${path.sep}auth-core${path.sep}`)) && (needs('auth') || needs('app'))) return [
    'import { initializeApp } from "@fusabase/fusabase-collections/app";',
    'import { getAuth } from "@fusabase/fusabase-collections/auth";', '',
    'const app = initializeApp(config);', 'const auth = getAuth(app)'
  ];
  if (file.includes(`${path.sep}app${path.sep}`) && needs('app')) return [
    'import { initializeApp } from "@fusabase/fusabase-collections/app";', '', 'const app = initializeApp(config);'
  ];
  return null;
}

function addExampleSetup(text, file) {
  return text.replace(/\/\*\*[\s\S]*?\*\//g, comment => {
    if (!comment.includes('@example') || comment.includes('@internal')) return comment;
    return comment.replace(/(@example\s*\n\s*\*\s*```(?:ts|typescript|js|javascript)?\s*\n)([\s\S]*?)(\n\s*\*\s*```)/g, (block, opening, body, closing) => {
      const code = body.replace(/^\s*\* ?/gm, '').trim();
      if (/\bimport\b/.test(code)) return block;
      const setup = setupForExample(file, code);
      return setup ? `${opening}${setup.map(line => ` * ${line}`).join('\n')}\n${body}${closing}` : block;
    });
  });
}

let changedFiles = 0;
let replacements = 0;

for (const file of await sourceFiles(packagesDir)) {
  const original = await fs.readFile(file, 'utf8');
  let updated = original.replace(/^\s*(?:\*|\/\/\s*\*)\s+import\b.*$/gm, line => {
    for (const [from, to] of publicImports) {
      if (line.includes(from)) {
        replacements++;
        return line.replaceAll(from, to);
      }
    }
    return line;
  });
  if (process.argv.includes('--remove-placeholders')) updated = removePlaceholderExamples(updated);
  if (process.argv.includes('--remove-unrelated-auth-examples')) updated = removeUnrelatedAuthExamples(updated);
  if (process.argv.includes('--add-example-setup')) updated = addExampleSetup(updated, file);

  if (updated !== original) {
    await fs.writeFile(file, updated, 'utf8');
    changedFiles++;
  }
}

console.log(`[docs] Converted ${replacements} JSDoc import path(s) in ${changedFiles} file(s) to public package entry points.`);
