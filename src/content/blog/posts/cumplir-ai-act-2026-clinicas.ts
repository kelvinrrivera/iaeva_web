import type { Post } from '../types';

export const post: Post = {
  slug: 'cumplir-ai-act-2026-clinicas',
  title: 'IA en atención médica: cumplir el AI Act en clínicas europeas (actualizado tras el Ómnibus Digital)',
  description:
    'Qué exige el AI Act a una clínica que usa IA: transparencia del artículo 50 desde agosto de 2026, alto riesgo, el aplazamiento del Ómnibus Digital y las multas.',
  date: '2026-02-01',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Legal',
  tags: ['AI Act', 'artículo 50', 'Ómnibus Digital', 'alto riesgo', 'AESIA', 'chatbot clínica'],
  coverImage: '/images/blog/ia-medicine-cover.jpg',
  readingTime: '11 min de lectura',
  summary: [
    'Desde el 2 de agosto de 2026, cualquier clínica de la UE que use un chatbot o asistente con IA debe avisar al paciente de que habla con una IA desde el primer contacto (artículo 50).',
    'Las obligaciones para sistemas de alto riesgo, como el triaje de urgencias, se aplazaron a diciembre de 2027 con el Ómnibus Digital (Reglamento UE 2026/1744).',
    'Un asistente que solo gestiona citas es de riesgo limitado: su obligación principal es la transparencia.',
    'Incumplir el artículo 50 puede costar hasta 15 millones de euros o el 3 % de la facturación mundial; en España supervisa la AESIA.',
  ],
  html: `
<p><em>Artículo actualizado el 13 de diciembre de 2026 para reflejar el Ómnibus Digital. Es información general, no asesoramiento jurídico.</em></p>

<h2 id="que-es">Qué es el AI Act y a quién afecta</h2>
<p>El Reglamento (UE) 2024/1689, conocido como AI Act o Reglamento de Inteligencia Artificial (RIA), regula los sistemas de IA según su riesgo. Afecta tanto a quien desarrolla un sistema (proveedor) como a quien lo usa en su actividad profesional (responsable del despliegue). Una clínica que usa un asistente con IA para atender a pacientes es responsable del despliegue.</p>

<h2 id="niveles">Los niveles de riesgo, aplicados a una clínica</h2>
<table>
  <thead><tr><th>Nivel</th><th>Ejemplos en sanidad</th><th>Obligaciones</th></tr></thead>
  <tbody>
    <tr><td>Prohibido</td><td>Manipulación subliminal, puntuación social</td><td>No se puede usar</td></tr>
    <tr><td>Alto riesgo</td><td>Triaje de urgencias, priorización de pacientes, IA en productos sanitarios</td><td>Gestión de riesgos, documentación, registro, supervisión humana</td></tr>
    <tr><td>Riesgo limitado</td><td>Asistente que da citas, chatbot de información</td><td>Transparencia: avisar de que es una IA</td></tr>
    <tr><td>Riesgo mínimo</td><td>Filtros de spam, correctores</td><td>Ninguna específica</td></tr>
  </tbody>
</table>

<h2 id="articulo-50">La obligación que ya aplica: el artículo 50</h2>
<p>Desde el <strong>2 de agosto de 2026</strong>, los sistemas de IA que interactúan con personas deben diseñarse para que esas personas sepan que hablan con una IA, salvo que sea evidente. Según la hoja informativa de la AESIA, el aviso debe ser claro, accesible y darse en la primera interacción, y el sistema tiene prohibido fingir que es humano.</p>
<p>Para una clínica, eso significa:</p>
<ul>
  <li>El primer mensaje del asistente dice que es una IA.</li>
  <li>Si el paciente pregunta «¿eres una persona?», la respuesta es clara.</li>
  <li>Hay una forma sencilla de hablar con una persona.</li>
  <li>Revisa también los contratos con tu proveedor para saber cómo lo garantiza.</li>
</ul>
<p>La Comisión Europea aprobó directrices no vinculantes sobre la aplicación del artículo 50 en julio de 2026.</p>

<h2 id="omnibus">Qué cambió con el Ómnibus Digital</h2>
<p>El Reglamento (UE) 2026/1744, conocido como Ómnibus Digital, entró en vigor el 27 de julio de 2026 y <strong>aplazó las obligaciones de los sistemas de alto riesgo</strong>: las del anexo III, como el triaje, pasan a aplicarse desde el 2 de diciembre de 2027. <strong>No aplazó la transparencia de los chatbots</strong>, que se aplica desde agosto de 2026. Hay además un periodo transitorio para el marcado técnico del contenido sintético (artículo 50.2), que afecta a sistemas que generan imágenes, audio o vídeo, no a un asistente de citas.</p>

<h2 id="alto-riesgo">Cuándo un sistema de la clínica sería de alto riesgo</h2>
<p>El anexo III incluye los sistemas destinados a evaluar y clasificar llamadas de emergencia o a establecer prioridades en la atención sanitaria de urgencia. Un chatbot que decide si un paciente debe ir a urgencias o quién se atiende antes entra ahí. También los sistemas de IA que forman parte de un producto sanitario. Por eso un asistente de citas prudente <strong>no hace triaje</strong>: deriva a una persona. Lo explicamos en <a href="/blog/que-puede-hacer-chatbot-clinica">qué puede y qué no puede hacer un chatbot en una clínica</a>.</p>

<h2 id="multas">Multas</h2>
<table>
  <thead><tr><th>Infracción</th><th>Multa máxima</th></tr></thead>
  <tbody>
    <tr><td>Prácticas prohibidas</td><td>35 millones de euros o el 7 % de la facturación mundial</td></tr>
    <tr><td>Otras obligaciones, incluida la transparencia del artículo 50</td><td>15 millones de euros o el 3 % de la facturación mundial</td></tr>
    <tr><td>Información incorrecta a las autoridades</td><td>7,5 millones de euros o el 1 % de la facturación mundial</td></tr>
  </tbody>
</table>
<p>Para pymes se aplica la cuantía menor de cada par. En España, la autoridad de supervisión es la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA).</p>

<h2 id="checklist">Lista de comprobación para la clínica</h2>
<ol>
  <li>Haz inventario de los sistemas de IA que usas y con quién interactúan.</li>
  <li>Comprueba que el asistente se presenta como IA en el primer mensaje.</li>
  <li>Comprueba que no valora síntomas ni prioriza pacientes.</li>
  <li>Asegura que una persona puede intervenir en cualquier conversación.</li>
  <li>Revisa la protección de datos: ver <a href="/blog/whatsapp-pacientes-proteccion-datos">WhatsApp y protección de datos de pacientes</a>.</li>
  <li>Forma al equipo sobre qué hace y qué no hace la IA.</li>
</ol>

<h2 id="iaeva">Cómo cumple IAEVA</h2>
<p>IAEVA es un asistente de riesgo limitado: avisa de que es una IA en el primer mensaje, sin que la clínica pueda desactivarlo; no hace triaje ni diagnostica; y una persona puede tomar el control en cualquier momento. El detalle está en <a href="/cumplimiento-normativo">cumplimiento normativo</a>.</p>
`,
  faqs: [
    {
      q: '¿Desde cuándo tiene que decir un chatbot que es una IA?',
      a: 'En la Unión Europea, desde el 2 de agosto de 2026, por el artículo 50 del Reglamento de Inteligencia Artificial. El Ómnibus Digital no aplazó esta obligación.',
    },
    {
      q: '¿Un chatbot de citas es de alto riesgo?',
      a: 'No, si solo gestiona citas e información administrativa. Sería de alto riesgo si hiciera triaje o priorizara pacientes en urgencias, o si formara parte de un producto sanitario.',
    },
    {
      q: '¿Quién sanciona en España?',
      a: 'La Agencia Española de Supervisión de la Inteligencia Artificial (AESIA) es la autoridad de supervisión del AI Act en España.',
    },
  ],
  sources: [
    { label: 'Reglamento (UE) 2024/1689 de Inteligencia Artificial', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
    { label: 'AESIA: normas de transparencia, datos clave', url: 'https://aesia.digital.gob.es/storage/media/normas-de-transparencia-datos-clave.pdf' },
    { label: 'Comisión Europea: directrices de transparencia sobre contenido generado por IA', url: 'https://digital-strategy.ec.europa.eu/policies/guidelines-transparency-ai-generated-content' },
    { label: 'Guía práctica del artículo 50 (artificialintelligenceact.eu)', url: 'https://artificialintelligenceact.eu/es/transparency-rules-article-50/' },
  ],
};
