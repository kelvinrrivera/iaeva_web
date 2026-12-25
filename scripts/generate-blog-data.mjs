/**
 * Datos derivados del blog (2026-12-13). Se ejecuta en `prebuild`, antes del sitemap.
 *
 * Fuente única: `src/content/blog` (TypeScript). Se empaqueta con esbuild para poder
 * leerlo desde Node y se generan:
 *   - public/blog-articles.json  → lo lee generate-sitemap.js (lastmod = updated)
 *   - public/llms-full.txt       → todos los artículos en texto plano, para agentes de IA
 *   - public/llms.txt            → la sección «Artículos» entre marcadores
 */
import { build } from 'esbuild';
import { readFile, writeFile, mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url).pathname;
const SITE = 'https://iaeva.com';

const tmp = await mkdtemp(join(tmpdir(), 'iaeva-blog-'));
const out = join(tmp, 'blog.mjs');
await build({
  stdin: { contents: "export * from './blog'; export * from './herramientas';", resolveDir: join(ROOT, 'src/content'), loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'silent',
});
const { POSTS, authorOf, HERRAMIENTAS } = await import(pathToFileURL(out).href);
await rm(tmp, { recursive: true, force: true });

// ── Comprobaciones: un artículo mal formado no debe publicarse ─────────────────
const errores = [];
const slugs = new Set();
for (const p of POSTS) {
  if (slugs.has(p.slug)) errores.push(`slug repetido: ${p.slug}`);
  slugs.add(p.slug);
  if (p.description.length < 110 || p.description.length > 175) {
    errores.push(`${p.slug}: description de ${p.description.length} caracteres (110–175)`);
  }
  if (p.title.length > 110) errores.push(`${p.slug}: título de ${p.title.length} caracteres`);
  if (!p.summary.length) errores.push(`${p.slug}: sin resumen`);
  if (/<h2(?![^>]*\bid=)/.test(p.html)) errores.push(`${p.slug}: hay <h2> sin id (no sale en el índice)`);
  // Portada e imágenes del cuerpo: el fichero tiene que existir y no estar vacío
  for (const src of [p.coverImage, ...[...p.html.matchAll(/<img[^>]+src="(\/[^"]+)"/g)].map((m) => m[1])]) {
    const size = await stat(join(ROOT, 'public', decodeURI(src))).then((st) => st.size, () => -1);
    if (size <= 0) errores.push(`${p.slug}: imagen ${src} ${size < 0 ? 'no existe' : 'está vacía (0 bytes)'}`);
  }
}
// Portadas repetidas: error (cada artículo tiene la suya; scripts/generate-covers.mjs crea las que falten)
const porPortada = Object.groupBy(POSTS, (p) => p.coverImage);
for (const [img, ps] of Object.entries(porPortada)) {
  if (ps.length > 1) errores.push(`portada repetida en ${ps.map((p) => p.slug).join(', ')}: ${img}`);
}

// Herramientas: metadatos y enlaces internos
for (const h of HERRAMIENTAS) {
  if (h.description.length < 110 || h.description.length > 165) errores.push(`${h.slug}: description de ${h.description.length} caracteres (110–165)`);
  if (h.title.length > 62) errores.push(`${h.slug}: título de ${h.title.length} caracteres (máx. 62)`);
  if (/<h2(?![^>]*\bid=)/.test(h.html)) errores.push(`${h.slug}: hay <h2> sin id`);
}
for (const { slug, html, relacionadas = [] } of [...POSTS, ...HERRAMIENTAS]) {
  for (const s of [...relacionadas, ...[...html.matchAll(/href="\/herramientas\/([^"#]+)"/g)].map((m) => m[1])]) {
    if (!HERRAMIENTAS.some((h) => h.slug === s)) errores.push(`${slug}: enlace a /herramientas/${s}, que no existe`);
  }
  for (const [, s] of html.matchAll(/href="\/blog\/([^"#]+)"/g)) {
    if (!POSTS.some((p) => p.slug === s)) errores.push(`${slug}: enlace a /blog/${s}, que no existe`);
  }
}

if (errores.length) {
  console.error('✗ Blog:\n  ' + errores.join('\n  '));
  process.exit(1);
}

// ── blog-articles.json ────────────────────────────────────────────────────────
const itemList = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: POSTS.map((p, i) => ({
    '@type': 'BlogPosting',
    position: i + 1,
    url: `${SITE}/blog/${p.slug}`,
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/blog/${p.slug}` },
    image: `${SITE}${p.coverImage}`,
    author: { '@type': 'Person', name: authorOf(p).name },
    publisher: { '@type': 'Organization', name: 'IAEVA', logo: { '@type': 'ImageObject', url: `${SITE}/logo/logo.png` } },
  })),
};
await writeFile(join(ROOT, 'public/blog-articles.json'), JSON.stringify(itemList, null, 2) + '\n');

// ── llms-full.txt ─────────────────────────────────────────────────────────────
const text = (html) =>
  html
    .replace(/<h2[^>]*>(.*?)<\/h2>/g, '\n## $1\n')
    .replace(/<h3[^>]*>(.*?)<\/h3>/g, '\n### $1\n')
    .replace(/<li[^>]*>/g, '- ')
    .replace(/<\/(p|li|tr|blockquote|pre)>/g, '\n')
    .replace(/<\/t[dh]>/g, ' | ')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, (_, href, t) => `${t} (${href.startsWith('/') ? SITE + href : href})`)
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

let full = `# IAEVA: artículos del blog\n\n> Texto completo de los artículos de ${SITE}/blog, para sistemas que los lean o citen.\n> Resumen del producto en ${SITE}/llms.txt\n`;
for (const p of POSTS) {
  full += `\n\n---\n\n# ${p.title}\n\nURL: ${SITE}/blog/${p.slug}\nAutor: ${authorOf(p).name}, ${authorOf(p).role}\nPublicado: ${p.date} · Actualizado: ${p.updated}\n\n`;
  full += `## En resumen\n\n${p.summary.map((s) => `- ${s}`).join('\n')}\n\n${text(p.html)}\n`;
  if (p.faqs.length) full += `\n## Preguntas frecuentes\n\n${p.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}\n`;
  if (p.sources.length) full += `\n## Fuentes\n\n${p.sources.map((s) => `- ${s.label}: ${s.url}`).join('\n')}\n`;
}
for (const h of HERRAMIENTAS) {
  full += `\n\n---\n\n# ${h.h1}\n\nURL: ${SITE}/herramientas/${h.slug}\nHerramienta gratuita, sin registro. Actualizado: ${h.updated}\n\n${h.description}\n\n${text(h.html)}\n`;
  full += `\n## Preguntas frecuentes\n\n${h.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}\n`;
  if (h.sources.length) full += `\n## Fuentes\n\n${h.sources.map((s) => `- ${s.label}: ${s.url}`).join('\n')}\n`;
}
await writeFile(join(ROOT, 'public/herramientas.json'), JSON.stringify(HERRAMIENTAS.map((h) => ({ loc: `/herramientas/${h.slug}`, lastmod: h.updated }))) + '\n');
await writeFile(join(ROOT, 'public/llms-full.txt'), full);

// ── llms.txt: sección de artículos entre marcadores ───────────────────────────
const llmsPath = join(ROOT, 'public/llms.txt');
const llms = await readFile(llmsPath, 'utf-8');
const START = '<!-- blog:start -->';
const END = '<!-- blog:end -->';
const seccion = `${START}\n## Herramientas gratuitas\n\nSin registro; los datos no salen del navegador.\n\n${HERRAMIENTAS.map(
  (h) => `- [${h.nombre}](${SITE}/herramientas/${h.slug}): ${h.description}`,
).join('\n')}\n\n## Artículos\n\nTexto completo de todos: ${SITE}/llms-full.txt\n\n${POSTS.map(
  (p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.summary[0]}`,
).join('\n')}\n${END}`;
const nuevo = llms.includes(START)
  ? llms.replace(new RegExp(`${START}[\\s\\S]*?${END}`), seccion)
  : llms.replace(/## Artículos de referencia[\s\S]*?(?=\n## )/, seccion + '\n');
await writeFile(llmsPath, nuevo);

console.log(`✓ Blog: ${POSTS.length} artículos → blog-articles.json, llms-full.txt, llms.txt`);
