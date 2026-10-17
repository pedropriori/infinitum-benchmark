import { readFile, writeFile, mkdir, readdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(here, 'dist');
const modulePath = process.argv[2];
const { Marked, Renderer } = await import(modulePath ? pathToFileURL(path.resolve(modulePath)).href : 'marked');
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const slug = value => value.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '-');
async function walk(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'navegador' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(full));
    else if (/\.(md|json|txt)$/.test(entry.name)) result.push(full);
  }
  return result;
}
const files = (await walk(root)).sort();
const paths = new Set(files.map(file => path.relative(root, file).replaceAll('\\', '/')));
const docs = [];
const references = [];
for (const file of files) {
  const id = path.relative(root, file).replaceAll('\\', '/');
  const raw = (await readFile(file, 'utf8')).replace(/^\uFEFF/, '');
  const toc = [];
  const used = new Map();
  const renderer = new Renderer();
  renderer.html = token => escape(token.text);
  renderer.heading = function (token) {
    const text = this.parser.parseInline(token.tokens);
    const base = slug(token.text);
    const repeat = used.get(base) || 0;
    used.set(base, repeat + 1);
    const headingId = repeat ? `${base}-${repeat}` : base;
    toc.push({ id: headingId, depth: token.depth, title: token.text.replace(/[*`]/g, '') });
    return `<h${token.depth} id="${escape(headingId)}">${text}</h${token.depth}>`;
  };
  renderer.link = function (token) {
    const label = this.parser.parseInline(token.tokens);
    const href = token.href;
    if (/^https?:\/\//i.test(href)) return `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    if (/^mailto:/i.test(href)) return `<a href="${escape(href)}">${label}</a>`;
    const [pathname, fragment = ''] = href.split('#');
    let decoded;
    try { decoded = decodeURIComponent(pathname); } catch { decoded = pathname; }
    const resolved = pathname ? path.posix.normalize(path.posix.join(path.posix.dirname(id), decoded)) : id;
    if (paths.has(resolved)) return `<a href="#/doc/${encodeURIComponent(resolved)}${fragment ? '?s=' + encodeURIComponent(fragment) : ''}">${label}</a>`;
    references.push({ from: id, href, resolved });
    return `<button class="reference" type="button" data-reference="${escape(href)}" title="Referência fora do leitor; ver caminho original">${label}<span class="sr-only"> — referência fora do pacote</span></button>`;
  };
  renderer.image = token => `<p class="image-reference">Imagem da fonte: ${escape(token.text)} · <code>${escape(token.href)}</code></p>`;
  renderer.code = token => {
    if (token.lang === 'mermaid') return `<div class="diagram"><div class="mermaid" data-source="${escape(token.text)}">${escape(token.text)}</div><details><summary>Ver código do diagrama</summary><pre><code>${escape(token.text)}</code></pre></details></div>`;
    return `<pre><code>${escape(token.text)}</code></pre>`;
  };
  renderer.table = function (token) {
    const head = token.header.map(cell => `<th scope="col">${this.parser.parseInline(cell.tokens)}</th>`).join('');
    const rows = token.rows.map(row => `<tr>${row.map(cell => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join('')}</tr>`).join('');
    return `<div class="table-scroll" role="region" tabindex="0" aria-label="Tabela do documento"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  const parser = new Marked({ renderer, gfm: true, breaks: false });
  const isMarkdown = id.endsWith('.md');
  const title = isMarkdown ? (raw.match(/^#\s+(.+)$/m)?.[1] || path.basename(id)) : path.basename(id);
  const html = isMarkdown ? parser.parse(raw) : `<pre><code>${escape(raw)}</code></pre>`;
  const collection = id === 'README.md' ? 'guia' : id.split('/')[0];
  const plain = raw.replace(/\[[^\]]*\]\(([^)]+)\)/g, match => match.replace(/\]\(.+\)/g, '').replace(/^\[/, '')).replace(/[#*`|~>]/g, ' ');
  docs.push({ id, title, collection, raw, html, toc, text: plain, words: plain.split(/\s+/).length, sha256: createHash('sha256').update(raw).digest('hex') });
}
const comparison = docs.find(doc => doc.id === 'comparacao/comparacao-arquitetura-agentes.md');
const tables = [];
let heading = '';
for (const token of new Marked().lexer(comparison.raw)) {
  if (token.type === 'heading') heading = token.text;
  if (token.type === 'table') tables.push({ title: heading, section: slug(heading), header: token.header.map(cell => cell.text), rows: token.rows.map(row => row.map(cell => cell.text)) });
}
await mkdir(out, { recursive: true });
const corpus = { date: '17/10/2026', docs, tables, references, generatedAt: new Date().toISOString() };
await writeFile(path.join(out, 'data.js'), `window.RESEARCH = ${JSON.stringify(corpus).replaceAll('<', '\\u003c')};\n`);
for (const name of ['index.html', 'app.js', 'styles.css']) await copyFile(path.join(here, name), path.join(out, name));
await copyFile(path.resolve(here, '../../../../infinitum-identity/ui/src/styles/tokens.css'), path.join(out, 'tokens.css'));
const mermaidFile = path.join(here, 'vendor/mermaid.min.js');
try { await copyFile(mermaidFile, path.join(out, 'mermaid.min.js')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
const inlineScript = value => value.replace(/<\/script/gi, '<\\/script');
let standalone = await readFile(path.join(here, 'index.html'), 'utf8');
for (const filename of ['tokens.css', 'styles.css']) { const css = await readFile(path.join(out, filename), 'utf8'); standalone = standalone.replace(`<link rel="stylesheet" href="${filename}">`, () => `<style>${css}</style>`); }
const dataScript = await readFile(path.join(out, 'data.js'), 'utf8');
standalone = standalone.replace('<script src="data.js" defer></script>', () => `<script>${inlineScript(dataScript)}</script>`);
const mermaid = await readFile(mermaidFile, 'utf8');
standalone = standalone.replace('<script src="app.js" defer></script>', '');
const appScript = await readFile(path.join(out, 'app.js'), 'utf8');
standalone = standalone.replace('</body>', () => `<script>${inlineScript(mermaid)}</script><script>${inlineScript(appScript)}</script></body>`);
await writeFile(path.join(out, 'pesquisa-agentes.html'), standalone);
await writeFile(path.join(here, 'build-report.json'), JSON.stringify({ documents: docs.length, markdown: docs.filter(doc => doc.id.endsWith('.md')).length, tables: tables.length, externalCheckoutReferences: references.length, bytes: Buffer.byteLength(JSON.stringify(corpus)) }, null, 2));
console.log(`Gerados ${docs.length} documentos e ${tables.length} tabelas em ${out}`);
