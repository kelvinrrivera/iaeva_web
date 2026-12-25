/**
 * Verificación de SEO sobre el build (2026-09-23).
 *
 * Se ejecuta después de prerenderizar. Comprueba lo que se acaba de arreglar, para que
 * no vuelva en silencio: los defectos de metadatos no rompen el build ni dan error en
 * consola — se descubren semanas después mirando el CTR.
 *
 * Falla con código 1 si algo está mal, así que un despliegue automático se detiene.
 */

import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const problemas = [];

/** Recorre `dist/` buscando los HTML prerenderizados. */
async function htmlFiles(dir = DIST, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === 'assets' || e.name === 'images') continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) await htmlFiles(full, out);
    else if (e.name.endsWith('.html') && e.name !== '404.html') out.push(full);
  }
  return out;
}

const extract = (html, re) => html.match(re)?.[1]?.trim() ?? null;

async function main() {
  const files = await htmlFiles();
  const titles = new Map();
  const descs = new Map();

  for (const f of files) {
    const html = await readFile(f, 'utf-8');
    const ruta = '/' + f.replace(DIST, '').replace(/(index)?\.html$/, '');

    const title = extract(html, /<title[^>]*>(.*?)<\/title>/s);
    const desc = extract(html, /name="description"\s+content="(.*?)"/s);

    // 1. Cada página con título propio.
    if (/<html[^>]*data-cielo/.test(html)) problemas.push(`${ruta}: guarda data-cielo de la portada (menú transparente)`);
    if (!title) problemas.push(`${ruta}: sin <title>`);
    else titles.set(ruta, title);

    // 2. Y con descripción.
    if (!desc) problemas.push(`${ruta}: sin meta description`);
    else descs.set(ruta, desc);

    // 3. Una sola de cada: dos `meta description` hacen que Google lea la primera,
    //    que era el defecto original.
    const nDesc = (html.match(/name="description"/g) ?? []).length;
    if (nDesc > 1) problemas.push(`${ruta}: ${nDesc} meta description (debe haber 1)`);

    // 4. Contenido real, no una cáscara de SPA.
    const body = extract(html, /<body[^>]*>([\s\S]*?)<\/body>/);
    if (!body || body.length < 2000) {
      problemas.push(`${ruta}: body de ${body?.length ?? 0} caracteres — ¿prerenderizado?`);
    }

    // 5. El título de arranque no debe quedarse pegado en páginas interiores.
    if (ruta !== '/' && title?.includes('KelvinScale')) {
      problemas.push(`${ruta}: conserva el título por defecto de la home`);
    }

    // 6. Sin claves de traducción sin resolver, **también incrustadas**.
    //
    // La versión anterior anclaba con `^...$`, así que solo detectaba un título que
    // fuera exactamente una clave. Eso dejó pasar `IAEVA - … 🩺 | meta.siteName`, que
    // estuvo servido en producción: la clave existía en el código pero no en el JSON,
    // y `t()` devuelve la clave tal cual cuando no la encuentra.
    //
    // Se buscan los namespaces reales del proyecto para no marcar como fallo un texto
    // legítimo con un punto, como «IAEVA v2.0» o un dominio.
    const NS = '(meta|hero|nav|cta|common|home|blog|contact|solutions|tools|use_cases|roi_calculator|not_found|chat)';
    const claveSuelta = new RegExp(`\\b${NS}\\.[a-zA-Z_][a-zA-Z0-9_.]*`);

    for (const [campo, valor] of [['título', title], ['descripción', desc]]) {
      const m = valor?.match(claveSuelta);
      if (m) {
        problemas.push(
          `${ruta}: la ${campo} lleva una clave i18n sin resolver ("${m[0]}")`,
        );
      }
    }
  }

  // 10–13 (2026-12-13): canonical único, og:image real, JSON-LD válido y logo real.
  for (const f of files) {
    const html = await readFile(f, 'utf-8');
    const ruta = '/' + f.replace(DIST, '').replace(/(index)?\.html$/, '');

    const nCanon = (html.match(/rel="canonical"/g) ?? []).length;
    if (nCanon > 1) problemas.push(`${ruta}: ${nCanon} canonical (debe haber 1)`);

    // La og:image apuntaba a ficheros que nunca existieron y el servidor devolvía la
    // SPA con 200: las vistas previas en WhatsApp o LinkedIn salían sin imagen.
    for (const [, url] of html.matchAll(/(?:property="og:image"|name="twitter:image")\s+content="([^"]+)"/g)) {
      const local = url.replace(/^https:\/\/iaeva\.com/, '');
      if (local.startsWith('/') && !existsSync(join(DIST, local))) {
        problemas.push(`${ruta}: la imagen social ${local} no existe en dist`);
      }
    }

    for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      let data;
      try { data = JSON.parse(json); } catch {
        problemas.push(`${ruta}: JSON-LD que no se puede leer`);
        continue;
      }
      const logo = data?.logo?.url;
      if (logo && !existsSync(join(DIST, logo.replace(/^https:\/\/iaeva\.com/, '')))) {
        problemas.push(`${ruta}: el logo del JSON-LD (${logo}) no existe en dist`);
      }
    }
  }

  // 14. Página 404 real y sin fallback de la SPA (si no, las URL inventadas dan 200).
  const p404 = join(DIST, '404.html');
  if (!existsSync(p404)) problemas.push('falta 404.html');
  else {
    const h404 = await readFile(p404, 'utf-8');
    if (!/name="robots" content="noindex/.test(h404)) problemas.push('404.html sin noindex');
    if (/<title[^>]*>\s*404\./.test(h404)) problemas.push('404.html con el título sin traducir');
  }
  const redirects = existsSync(join(DIST, '_redirects')) ? await readFile(join(DIST, '_redirects'), 'utf-8') : '';
  if (/^\/\*\s+\/index\.html\s+200/m.test(redirects)) {
    problemas.push('_redirects mantiene el fallback /* → /index.html 200 (soft 404)');
  }

  // 7. Títulos únicos entre sí.
  const repetidos = [...titles.entries()].reduce((acc, [ruta, t]) => {
    (acc[t] ??= []).push(ruta);
    return acc;
  }, {});
  for (const [t, rutas] of Object.entries(repetidos)) {
    if (rutas.length > 1) {
      problemas.push(`título repetido en ${rutas.length} páginas: "${t.slice(0, 50)}"`);
    }
  }

  // 8. Ficheros que deben existir.
  for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt']) {
    if (!existsSync(join(DIST, f))) problemas.push(`falta ${f}`);
  }

  // 9. Ninguna valoración inventada en los datos estructurados.
  for (const f of files) {
    const html = await readFile(f, 'utf-8');
    if (/AggregateRating/i.test(html)) {
      problemas.push(
        `${f.replace(DIST, '/')}: declara AggregateRating. Solo puede estar si esas ` +
        'valoraciones existen de verdad.',
      );
    }
  }

  console.log(`\nSEO: ${files.length} páginas · ${titles.size} títulos · ${descs.size} descripciones`);

  if (problemas.length) {
    console.error(`\n✗ ${problemas.length} problemas:\n`);
    for (const p of problemas) console.error(`   ${p}`);
    process.exit(1);
  }

  console.log('✓ Sin problemas de SEO.\n');
}

main().catch((e) => { console.error(e); process.exit(1); });
