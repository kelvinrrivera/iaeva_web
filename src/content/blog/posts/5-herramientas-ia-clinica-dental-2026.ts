import type { Post } from '../types';

export const post: Post = {
  slug: '5-herramientas-ia-clinica-dental-2026',
  title: 'Las 5 herramientas de IA que toda clínica dental necesita en 2026',
  description:
    'Cinco usos de la IA en una clínica dental: citas por WhatsApp, recordatorios y lista de espera, apoyo en radiografías, transcripción clínica y análisis de agenda.',
  date: '2026-01-20',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Odontología',
  tags: ['IA dental', 'clínica dental', 'herramientas IA', 'odontología digital'],
  coverImage: '/images/blog/dental_ai_tools_futuristic.png',
  readingTime: '8 min de lectura',
  summary: [
    'La IA en odontología tiene dos frentes: la gestión (citas, recordatorios, agenda) y el apoyo clínico (radiografías, documentación).',
    'Las herramientas de gestión son las más fáciles de implantar y las que antes se notan en la agenda.',
    'Las de apoyo diagnóstico son productos sanitarios: deben tener marcado CE (en la UE) o el registro sanitario del país, y la decisión siempre es del odontólogo.',
    'Empieza por un problema medible: huecos vacíos, mensajes sin contestar o tiempo de documentación.',
  ],
  html: `
<h2 id="1-asistente">1. Asistente de citas por WhatsApp</h2>
<p>Da, cambia y cancela citas por WhatsApp a cualquier hora, con la agenda de cada profesional, y pasa a recepción las dudas clínicas y las urgencias. Es la herramienta con efecto más inmediato: recupera las primeras visitas que llegan fuera de horario. Cómo implantarlo: <a href="/blog/chatbot-whatsapp-clinica-dental">chatbot de WhatsApp para clínicas dentales</a>.</p>

<h2 id="2-recordatorios">2. Recordatorios con confirmación y lista de espera</h2>
<p>Los recordatorios son la medida con más evidencia para reducir ausencias: una revisión de 29 estudios encontró una reducción relativa media del 34 %. Si el recordatorio pide confirmación y la cancelación se ofrece a la lista de espera, el sillón no se queda vacío. Ver <a href="/blog/lista-de-espera-clinica-rellenar-huecos">cómo rellenar los huecos</a>.</p>

<h2 id="3-radiografias">3. Apoyo en la lectura de radiografías</h2>
<p>Existen sistemas de IA que señalan posibles caries, pérdida ósea o lesiones periapicales en radiografías para que el odontólogo las revise. Son <strong>productos sanitarios</strong>: en la UE deben tener marcado CE según el Reglamento (UE) 2017/745, y en Latinoamérica el registro de la autoridad sanitaria de cada país. Son una ayuda: el diagnóstico es del profesional.</p>

<h2 id="4-documentacion">4. Transcripción y documentación clínica</h2>
<p>Herramientas que transcriben lo que dicta el profesional y lo ordenan en la ficha. Ahorran tiempo de escritura, pero tratan datos de salud: revisa dónde se procesan, el contrato de encargo y que el profesional revise siempre el texto antes de guardarlo.</p>

<p>Si todavía trabajas en papel, puedes empezar por una <a href="/herramientas/historia-clinica-odontologica">historia clínica odontológica</a> y un <a href="/herramientas/odontograma">odontograma</a> que se rellenan en el navegador.</p>

<h2 id="5-agenda">5. Análisis de la agenda</h2>
<p>Ver qué franjas se llenan, qué servicios tienen más ausencias y qué profesionales tienen huecos ayuda a reorganizar horarios. No hace falta una herramienta compleja: muchos programas de gestión y asistentes de citas ofrecen estos datos.</p>

<h2 id="por-donde-empezar">Por dónde empezar</h2>
<ol>
  <li>Elige el problema que más te cuesta: huecos vacíos, mensajes sin contestar o tiempo de documentación.</li>
  <li>Mide la situación actual durante un mes.</li>
  <li>Implanta una sola herramienta y compara.</li>
</ol>
<p>Si el problema es la agenda, IAEVA cubre las dos primeras herramientas: asistente de WhatsApp, recordatorios y lista de espera. Más en <a href="/dental-clinic-assistant">asistente para clínicas dentales</a>.</p>
`,
  faqs: [
    {
      q: '¿La IA puede diagnosticar caries?',
      a: 'Hay sistemas que ayudan a detectar posibles caries en radiografías, pero son productos sanitarios de apoyo: el diagnóstico corresponde siempre al odontólogo.',
    },
    {
      q: '¿Qué herramienta de IA tiene más impacto en la agenda de una clínica dental?',
      a: 'Los recordatorios con confirmación combinados con la lista de espera, porque reducen ausencias y ocupan los huecos de las cancelaciones.',
    },
  ],
  sources: [
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
    { label: 'Reglamento (UE) 2017/745 sobre productos sanitarios', url: 'https://eur-lex.europa.eu/eli/reg/2017/745/oj' },
  ],
};
