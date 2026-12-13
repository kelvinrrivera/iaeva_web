/**
 * Avisa a IndexNow (Bing, Yandex, Seznam, Naver…) de las URL del sitemap tras cada despliegue.
 * Bing alimenta la búsqueda de ChatGPT y Copilot: cuanto antes indexa, antes pueden citarnos.
 *
 * La clave no es secreta: IndexNow la comprueba leyendo https://iaeva.com/<clave>.txt.
 * Uso: node scripts/indexnow.mjs   (lo ejecuta `npm run deploy` después de wrangler)
 */
import { readFile } from 'node:fs/promises';

const HOST = 'iaeva.com';
const KEY = '5aed703415258f33dd43e088812002f9';
const ROOT = new URL('..', import.meta.url).pathname;

const sitemap = await readFile(ROOT + 'dist/sitemap.xml', 'utf-8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// La clave tiene que estar ya publicada; si no, IndexNow rechaza el envío con 403.
const keyRes = await fetch(`https://${HOST}/${KEY}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`✗ IndexNow: https://${HOST}/${KEY}.txt no devuelve la clave (¿falta desplegar?)`);
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
// 200 = recibido; 202 = recibido, clave pendiente de validar
if (res.status !== 200 && res.status !== 202) {
  console.error(`✗ IndexNow respondió ${res.status}: ${await res.text()}`);
  process.exit(1);
}
console.log(`✓ IndexNow: ${urlList.length} URL enviadas (HTTP ${res.status})`);
