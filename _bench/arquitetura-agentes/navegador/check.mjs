import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { runInNewContext, Script } from 'node:vm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.resolve(here, '..');
const context = { window: {} };
runInNewContext(await readFile(path.join(here, 'dist/data.js'), 'utf8'), context);
const { docs, tables } = context.window.RESEARCH;
const ids = new Set(docs.map(doc => doc.id));
let markdown = 0;
async function checkCoverage(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'navegador' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await checkCoverage(full);
    else if (/\.(md|json|txt)$/.test(entry.name)) { assert(ids.has(path.relative(source, full).replaceAll('\\', '/')), `Fonte ausente do leitor: ${full}`); if (entry.name.endsWith('.md')) markdown++; }
  }
}
await checkCoverage(source);
const issues = [];
for (const doc of docs) {
  const original = (await readFile(path.join(source, doc.id), 'utf8')).replace(/^\uFEFF/, '');
  assert.equal(doc.raw, original, `Texto divergente: ${doc.id}`);
  assert.equal(doc.sha256, createHash('sha256').update(original).digest('hex'), `Hash divergente: ${doc.id}`);
  assert.equal(new Set(doc.toc.map(heading => heading.id)).size, doc.toc.length, `ID duplicado: ${doc.id}`);
  for (const match of doc.html.matchAll(/href="#\/doc\/([^"?]+)(?:\?s=([^"&]+))?"/g)) {
    const target = docs.find(item => item.id === decodeURIComponent(match[1]));
    assert(target, `Link sem documento: ${doc.id} -> ${match[1]}`);
    if (match[2] && !target.toc.some(heading => heading.id === decodeURIComponent(match[2]))) issues.push({ from: doc.id, target: target.id, fragment: decodeURIComponent(match[2]) });
  }
}
const quality = tables.find(table => table.header[1] === 'Verificação objetiva');
assert(quality && quality.rows.some(row => row[0] === 'Pesquisa' && row[1].includes('Fontes existem')), 'Régua de qualidade não corresponde à fonte');
const app = await readFile(path.join(here, 'app.js'), 'utf8');
for (const match of app.matchAll(/docLink\('([^']+)'/g)) assert(ids.has(match[1]), `Entrada editorial aponta para documento inexistente: ${match[1]}`);
const standalone = await readFile(path.join(here, 'dist/pesquisa-agentes.html'), 'utf8');
const markup = standalone.replace(/<script>[\s\S]*?<\/script>/g, '');
assert.equal((markup.match(/<html\b/g) || []).length, 1, 'Arquivo portátil contém estrutura de documento duplicada');
assert(!/<script[^>]+src=/.test(standalone), 'Arquivo portátil depende de script externo');
const scripts = [...standalone.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 3, 'Corpus, Mermaid e interface precisam estar incorporados');
for (const [index, script] of scripts.entries()) new Script(script[1], { filename: `standalone-script-${index}.js` });
console.log(JSON.stringify({ documents: docs.length, markdown, comparisonTables: tables.length, sourceTextAndHashes: 'ok', documentTargets: 'ok', standaloneStructureAndScriptSyntax: 'ok', historicalAnchorIssues: issues }, null, 2));
