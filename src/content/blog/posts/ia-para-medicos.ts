import type { Post } from '../types';

export const post: Post = {
  slug: 'ia-para-medicos',
  title: 'IA para médicos: qué herramientas usar en consulta en 2026',
  description:
    'Qué IA puede usar un médico en 2026 para escribir notas, consultar evidencia y gestionar citas. Precios, opciones gratis, países disponibles y riesgos.',
  date: '2026-12-25',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Tecnología Sanitaria',
  tags: ['IA para médicos', 'inteligencia artificial', 'notas clínicas', 'evidencia médica', 'consulta médica'],
  coverImage: '/images/blog/covers/ia-para-medicos.webp',
  readingTime: '9 min de lectura',
  summary: [
    'La IA ya ayuda a un médico en tres tareas: escribir la nota de la consulta, buscar evidencia con citas y atender las citas y los mensajes.',
    'Para empezar gratis, Heidi tiene un plan sin coste para notas y Noa Evidence, de Doctoralia, responde preguntas clínicas con fuentes.',
    'Dos herramientas muy conocidas no están disponibles en todas partes: OpenEvidence cerró el acceso en la Unión Europea y Reino Unido en abril de 2026, y ChatGPT para profesionales sanitarios empezó solo en Estados Unidos.',
    'El ahorro de tiempo es real pero modesto: en un ensayo con 238 médicos, una herramienta redujo un 9,5 % el tiempo de escritura y la otra no mostró diferencia clara.',
  ],
  html: `
<p><em>Nota de transparencia: este artículo lo publica IAEVA, que vende uno de los programas de la lista, el de citas por WhatsApp. No hemos probado los demás. Comparamos lo que publica cada fabricante, consultado el 25 de diciembre de 2026.</em></p>

<h2 id="comparativa">Herramientas de IA para médicos, por tarea</h2>
<table>
  <thead><tr><th>Herramienta</th><th>Para qué</th><th>Precio</th><th>Disponibilidad</th></tr></thead>
  <tbody>
    <tr><td>Heidi</td><td>Notas y evidencia</td><td>Gratis; de pago, desde 50 € por usuario al mes</td><td>España y otros países, en más de 30 idiomas</td></tr>
    <tr><td>Noa Notes</td><td>Notas</td><td>30 € + IVA al mes en España</td><td>España y México, entre otros</td></tr>
    <tr><td>Noa Evidence</td><td>Evidencia con fuentes</td><td>Gratis</td><td>España, entre otros</td></tr>
    <tr><td>OpenEvidence</td><td>Evidencia con fuentes</td><td>Gratis para médicos verificados</td><td>Cerrada en la Unión Europea y Reino Unido</td></tr>
    <tr><td>ChatGPT para profesionales sanitarios</td><td>Consulta, redacción e investigación</td><td>Gratis para profesionales verificados</td><td>Lanzada en Estados Unidos</td></tr>
    <tr><td>IAEVA</td><td>Citas y recordatorios por WhatsApp</td><td>39, 79 o 149 USD al mes, más los mensajes de Meta</td><td>España y Latinoamérica</td></tr>
  </tbody>
</table>

<h2 id="notas">IA para escribir la nota clínica</h2>
<p>Estas herramientas escuchan la consulta, la transcriben y proponen una nota ordenada. Tú la corriges y la pasas a la historia. Es el uso más extendido porque el error se puede detectar antes de guardar.</p>
<h3>Heidi</h3>
<p>El plan gratuito incluye transcripción ilimitada. Los de pago cuestan 50 € (Transcriptor Plus) o 60 € (Pro) por usuario al mes con pago anual, sin impuestos. Pagando mes a mes suben a 70 y 80 €. Tiene plantillas por especialidad y 14 días de prueba.</p>
<h3>Noa Notes</h3>
<p>Es de Doctoralia y anuncia más de 50 especialidades. Tiene sentido si ya pagas Doctoralia, aunque se cobra aparte del plan. Tienes los detalles en <a href="/blog/cuanto-cuesta-doctoralia">cuánto cuesta Doctoralia</a>.</p>
<h3>¿Cuánto tiempo ahorra?</h3>
<p>Menos de lo que prometen muchos anuncios. En un ensayo aleatorizado de la Universidad de California en Los Ángeles, 238 médicos usaron una de dos herramientas o siguieron como siempre:</p>
<ul>
  <li>Con Nabla, el tiempo de escritura bajó un <strong>9,5 %</strong> frente al grupo de control.</li>
  <li>Con DAX Copilot, el cambio fue del 1,7 % y no se distinguió del azar.</li>
  <li>Los médicos con IA declararon menos carga y cansancio, un resultado que los autores piden confirmar.</li>
  <li>Encontraron errores clínicamente relevantes «de vez en cuando».</li>
</ul>
<p>Los autores concluyen que hay que revisar siempre la nota. Ninguna de esas dos herramientas es Heidi ni Noa, así que el resultado no se puede trasladar sin más.</p>

<h2 id="evidencia">IA para consultar evidencia</h2>
<p>Responden una pregunta clínica y enlazan los estudios. La ventaja sobre un chat general es que puedes abrir la fuente y comprobarla.</p>
<ul>
  <li><strong>Noa Evidence:</strong> Doctoralia la ofrece gratis e indica que usa investigación revisada por pares.</li>
  <li><strong>Heidi Evidence:</strong> entra en el plan gratuito de Heidi, con citas.</li>
  <li><strong>OpenEvidence:</strong> es muy popular en Estados Unidos. A finales de abril de 2026 cerró el acceso en la Unión Europea y Reino Unido, y alegó incertidumbre sobre la regulación. Si ejerces en Latinoamérica, comprueba si admite tu país y tu título.</li>
  <li><strong>ChatGPT para profesionales sanitarios:</strong> es gratuita para médicos verificados de Estados Unidos. No es lo mismo que la versión normal de ChatGPT.</li>
</ul>
<p>Haz una prueba sencilla: plantea tres preguntas de tu especialidad cuya respuesta conozcas bien y abre todas las citas. Así ves pronto cuándo se equivoca.</p>

<h2 id="citas">IA para citas y mensajes</h2>
<p>Aquí la IA no toca la parte clínica. Contesta al paciente que quiere cita, la cambia o la recuerda. Es útil si trabajas sin recepción o si los mensajes se acumulan durante la consulta.</p>
<p>IAEVA, nuestro programa, hace esto por WhatsApp: da y cambia citas, envía recordatorios, ofrece las cancelaciones a la lista de espera y pasa a una persona las dudas clínicas y las urgencias. No diagnostica ni da consejos médicos. Puedes ver cómo encaja con el equipo en <a href="/recepcionista-virtual-medica">recepcionista virtual médica</a>.</p>

<h2 id="chatgpt">¿Puede un médico usar ChatGPT normal?</h2>
<p>Sí, para tareas sin datos de pacientes: redactar una hoja informativa, traducir, preparar una charla o resumir un artículo que ya tienes.</p>
<p>No pegues historias clínicas, informes ni nada que identifique a una persona en una cuenta personal. Son datos de salud, y para tratarlos con un proveedor necesitas un contrato y saber dónde se guardan. Quitar el nombre no siempre basta: una enfermedad rara, una edad y una ciudad pueden identificar a alguien.</p>

<h2 id="riesgos">Riesgos y cómo reducirlos</h2>
<table>
  <thead><tr><th>Riesgo</th><th>Qué hacer</th></tr></thead>
  <tbody>
    <tr><td>Inventa un dato o una cita</td><td>Abre la fuente antes de usarla</td></tr>
    <tr><td>Omite algo que dijo el paciente</td><td>Revisa la nota el mismo día, con la consulta fresca</td></tr>
    <tr><td>Confianza excesiva</td><td>Decide tú primero y consulta después</td></tr>
    <tr><td>Datos de salud fuera de control</td><td>Contrato de tratamiento de datos y proveedor que no entrene con ellos</td></tr>
    <tr><td>El paciente no sabe que se graba</td><td>Informa, pide permiso y anótalo</td></tr>
  </tbody>
</table>
<p>La Organización Mundial de la Salud lo resume en un principio: las decisiones médicas deben seguir en manos de personas. En la Unión Europea se suman las obligaciones del reglamento de IA, que explicamos en <a href="/blog/cumplir-ai-act-2026-clinicas">cómo cumplir el AI Act en una clínica</a>.</p>

<h2 id="empezar">Cómo empezar en una semana</h2>
<ol>
  <li><strong>Elige una sola tarea.</strong> La que más tiempo te quita después de la última consulta.</li>
  <li><strong>Mide cinco días sin IA.</strong> Apunta los minutos que dedicas a esa tarea.</li>
  <li><strong>Prueba con pocas consultas</strong> y con permiso de cada paciente.</li>
  <li><strong>Cuenta también el tiempo de corregir.</strong> Si revisar cuesta lo mismo que escribir, no compensa.</li>
  <li><strong>Decide con tus números</strong> y no pagues un año por adelantado hasta tenerlos.</li>
</ol>
<p>Si tu especialidad es otra, tenemos guías de <a href="/blog/5-herramientas-ia-clinica-dental-2026">IA para clínicas dentales</a> y de <a href="/blog/ia-para-psicologos">IA para psicólogos</a>.</p>
`,
  faqs: [
    { q: '¿Cuál es la mejor IA para médicos?', a: 'Depende de la tarea. Para notas, puedes empezar con el plan gratuito de Heidi. Para evidencia con fuentes, Noa Evidence es gratis y está disponible en España. Para citas y mensajes necesitas un asistente de recepción. Ninguna es la mejor en todo.' },
    { q: '¿Hay IA gratis para médicos?', a: 'Sí. Heidi tiene un plan gratuito con transcripción ilimitada y Noa Evidence no cuesta nada. OpenEvidence y ChatGPT para profesionales sanitarios también son gratuitas, pero no están disponibles en todos los países.' },
    { q: '¿Se puede usar OpenEvidence en España?', a: 'No de forma normal. OpenEvidence cerró el acceso en la Unión Europea y Reino Unido a finales de abril de 2026. Como alternativa hay herramientas con citas, como Noa Evidence o Heidi Evidence.' },
    { q: '¿La IA puede diagnosticar a un paciente?', a: 'Puede sugerir opciones, pero la decisión y la responsabilidad son del médico. Además, un programa pensado para diagnosticar suele considerarse producto sanitario y necesita autorización.' },
  ],
  sources: [
    { label: 'Heidi: tarifas', url: 'https://www.heidihealth.com/es-es/tarifas' },
    { label: 'Noa Notes, de Doctoralia', url: 'https://noa.ai/es-es/noa-notes' },
    { label: 'Noa: Noa Evidence y otras funciones', url: 'https://noa.ai/es-es/' },
    { label: 'Doctoralia España: precios', url: 'https://pro.doctoralia.es/precios' },
    { label: 'OpenAI: ChatGPT para profesionales sanitarios', url: 'https://openai.com/es-ES/index/making-chatgpt-better-for-clinicians/' },
    { label: 'Telehealth and Telecare Aware: OpenEvidence cierra el acceso en Reino Unido y la UE', url: 'https://telecareaware.com/tag/clinical-intelligence/' },
    { label: 'Lukac PJ, et al. Ambient AI Scribes in Clinical Practice: A Randomized Trial. NEJM AI. 2025 (consultado en PubMed)', url: 'https://doi.org/10.1056/aioa2501000' },
    { label: 'OMS: principios sobre inteligencia artificial en salud', url: 'https://www.who.int/es/news/item/28-06-2021-who-issues-first-global-report-on-ai-in-health-and-six-guiding-principles-for-its-design-and-use' },
  ],
};
