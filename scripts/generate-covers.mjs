/**
 * Portadas del blog con fal.ai: una imagen propia y realista por artículo.
 *
 *   node --env-file=/Users/kelvin/Desktop/IAEVA-SAAS/iaeva-app/.env scripts/generate-covers.mjs --only=slug
 *     (la clave está en el .env de la app, como FAL_API_KEY; solo se generan las portadas que pidas)
 *   FAL_KEY=… node scripts/generate-covers.mjs              → genera las que falten
 *   FAL_KEY=… node scripts/generate-covers.mjs --force      → las rehace todas
 *   FAL_KEY=… node scripts/generate-covers.mjs --only=slug  → solo esa (admite varias, separadas por coma)
 *   FAL_MODEL=fal-ai/flux/dev …                             → cambia de modelo
 *
 * Cada imagen se guarda en public/images/blog/covers/<slug>.webp (1200 px, calidad 80)
 * y el script apunta a ella el `coverImage` del artículo. Las imágenes no llevan texto,
 * cifras ni logotipos: ni marcas de terceros ni números sin fuente en una portada.
 */
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT_DIR = join(ROOT, 'public/images/blog/covers');
const MODEL = process.env.FAL_MODEL || 'fal-ai/flux-pro/v1.1-ultra';
// La clave puede venir con distintos nombres (FAL_KEY, FAL_API_KEY, FALAI_TOKEN…); nunca se imprime su valor
const KEY_NAME = Object.keys(process.env).find((k) => /fal/i.test(k) && /key|token|secret/i.test(k));
const KEY = KEY_NAME && process.env[KEY_NAME];

const STYLE =
  'Editorial documentary photograph, natural window light, shot on a 35mm lens, shallow depth of field, ' +
  'realistic skin and materials, modern bright private clinic in Spain or Latin America, calm and professional mood, ' +
  'soft teal and white palette. Absolutely no text, no letters, no numbers, no logos, no brand names, no watermarks; ' +
  'any phone or computer screen shows only soft abstract blurred shapes.';

/** Escena de cada portada, ligada al tema del artículo. */
const SCENES = {
  'whatsapp-business-api':
    'Small business owner at a bright modern office desk connecting a smartphone to a laptop, a cable and a coffee cup nearby, both screens turned away from the camera, calm focused mood',
  'precios-agendapro-doctoralia-dentalink-kommo':
    'A clinic owner at a wooden desk comparing several printed brochures and a notebook with a pen, a closed laptop beside them, thoughtful decision-making mood, papers show no readable text',
  'whatsapp-para-clinicas':
    'A receptionist at a clean clinic front desk smiling while reading a chat conversation on a smartphone, a patient waiting softly out of focus in the background',
  'whatsapp-business-app-o-api-clinica':
    'Close-up of two hands on a clinic desk: one holding a single smartphone, next to a laptop showing an abstract dashboard, symbolising choosing between a phone app and a connected system',
  'cuanto-cuesta-whatsapp-api-clinica':
    'Clinic manager reviewing monthly costs on a tablet at a tidy office desk with a calculator and a coffee cup, overhead three-quarter angle',
  'plantillas-whatsapp-recordatorio-citas':
    'A single woman alone at home in the evening sitting on a sofa, smiling as she reads an appointment reminder on her smartphone held in both of her own hands, warm interior light, only one person in the frame',
  'chatbot-whatsapp-clinica-dental':
    'Bright modern dental clinic treatment room with a dental chair, a dentist in the background, and in the foreground a smartphone resting on the reception counter',
  'lista-de-espera-clinica-rellenar-huecos':
    'A patient walking into a clinic waiting room with a few empty chairs, a receptionist welcoming him, morning light, sense of a freed slot being filled',
  'integrar-whatsapp-software-gestion-clinica':
    'Tidy clinic administration desk seen from a low three-quarter angle with no people: the back of a desktop monitor, a smartphone lying next to the keyboard, a neat bundle of cables connecting the devices, a small plant, blurred bright clinic corridor behind',
  'whatsapp-pacientes-proteccion-datos':
    'A doctor in a white coat holding a smartphone carefully, a closed medical folder and a small padlock object on the desk, conveying privacy and confidentiality',
  'coste-ausencias-pacientes-calculo':
    'An empty consultation room with an unoccupied patient chair and a doctor checking the time, quiet afternoon light, feeling of a missed appointment',
  'que-puede-hacer-chatbot-clinica':
    'A nurse at a clinic reception desk talking in person with an elderly patient while a smartphone lies on the counter, human care in the foreground',
  'mejores-chatbots-whatsapp-clinicas':
    'Two clinic managers comparing options on a laptop in a small meeting room, notebook and pen on the table, collaborative decision-making',
  'guia-2026-reducir-no-show':
    'A full, well-organised clinic waiting room with patients arriving on time, a receptionist checking them in, bright and orderly',
  'automatizacion-reduce-ausencias-clinicas':
    'A receptionist calmly working at a clean desk while a smartphone shows an abstract confirmation tick, a relaxed clinic in the background',
  'cumplir-ai-act-2026-clinicas':
    'A clinic director reading printed regulation documents at a desk with a laptop, European setting, serious and thoughtful mood',
  'colaboracion-ia-humanos-salud':
    'A doctor and a receptionist reviewing the day schedule together on a tablet, teamwork in a modern clinic corridor',
  'clinica-pierde-dinero-telefono-2026':
    'A busy clinic reception with a ringing desk phone and a receptionist attending a patient in person, slightly hectic atmosphere',
  'ia-vs-call-center-costes-2026':
    'A small clinic reception team of two people working comfortably at a front desk, one on a headset, the other helping a patient',
  '5-herramientas-ia-clinica-dental-2026':
    'A dentist reviewing a dental X-ray on a monitor in a modern dental office, the screen image softly blurred, clean clinical light',
  'caso-practico-optimizacion-agenda-medica-ia':
    'A medical center manager looking at a large wall calendar and a laptop in a bright office, organised and productive mood',
  'ventajas-asistente-virtual-ia-gestion-citas':
    'A young patient booking an appointment on her smartphone while sitting on a park bench, a modern clinic building blurred behind',
};

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.find((a) => a.startsWith('--only='))?.slice(7).split(',');

if (!KEY) {
  console.error('✗ Falta FAL_KEY en el entorno.');
  process.exit(1);
}
await mkdir(OUT_DIR, { recursive: true });

const exists = (p) => stat(p).then((s) => s.size > 0, () => false);
let hechas = 0;

for (const [slug, scene] of Object.entries(SCENES)) {
  if (only && !only.includes(slug)) continue;
  const postPath = join(ROOT, 'src/content/blog/posts', `${slug}.ts`);
  if (!(await exists(postPath))) {
    console.error(`✗ ${slug}: el artículo no existe`);
    process.exitCode = 1;
    continue;
  }
  const outPath = join(OUT_DIR, `${slug}.webp`);
  if (!force && (await exists(outPath))) {
    console.log(`· ${slug}: ya tiene portada`);
  } else {
    const res = await fetch(`https://fal.run/${MODEL}`, {
      method: 'POST',
      headers: { Authorization: `Key ${KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `${scene}. ${STYLE}`,
        aspect_ratio: '16:9', // modelos «ultra»
        image_size: 'landscape_16_9', // resto de modelos FLUX
        num_images: 1,
        output_format: 'jpeg',
        enable_safety_checker: true,
      }),
    });
    if (!res.ok) {
      console.error(`✗ ${slug}: fal.ai respondió ${res.status}: ${(await res.text()).slice(0, 300)}`);
      process.exitCode = 1;
      continue;
    }
    const url = (await res.json()).images?.[0]?.url;
    if (!url) {
      console.error(`✗ ${slug}: fal.ai no devolvió imagen`);
      process.exitCode = 1;
      continue;
    }
    const tmp = join(tmpdir(), `cover-${slug}.jpg`);
    await writeFile(tmp, Buffer.from(await (await fetch(url)).arrayBuffer()));
    execFileSync('cwebp', ['-quiet', '-q', '80', '-resize', '1200', '0', tmp, '-o', outPath]);
    hechas++;
    console.log(`✓ ${slug}`);
  }
  // Apuntar el artículo a su portada
  const src = await readFile(postPath, 'utf-8');
  const next = src.replace(/coverImage: '[^']*'/, `coverImage: '/images/blog/covers/${slug}.webp'`);
  if (next !== src) await writeFile(postPath, next);
}

console.log(`Portadas generadas: ${hechas} (modelo ${MODEL}, clave ${KEY_NAME})`);
