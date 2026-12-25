import type { Post } from '../types';

export const post: Post = {
  slug: 'ia-para-psicologos',
  title: 'IA para psicólogos: herramientas, precios y límites éticos en 2026',
  description:
    'Comparamos la IA para psicólogos en 2026: Eholo, Heidi, Upheal y Mentalyc. Qué cuesta cada una, qué hay gratis y cómo pedir permiso al paciente para usarla.',
  date: '2026-12-25',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Tecnología Sanitaria',
  tags: ['IA para psicólogos', 'psicología', 'notas de sesión', 'software para psicólogos', 'consentimiento informado'],
  coverImage: '/images/blog/covers/ia-para-psicologos.webp',
  readingTime: '8 min de lectura',
  summary: [
    'A un psicólogo la IA le sirve sobre todo para lo que rodea a la sesión: escribir la nota, resumir la historia, facturar y gestionar citas.',
    'Para probar gratis, Heidi tiene un plan sin coste con plantillas de salud mental. Upheal también tiene uno, más limitado.',
    'Si quieres agenda, facturas y transcripción en un solo programa en español, Eholo la incluye en su plan Premium: 71,90 o 79,90 € + IVA al mes.',
    'Grabar o transcribir una sesión exige informar al paciente y pedirle permiso. Tiene que poder decir que no sin que cambie su terapia.',
  ],
  html: `
<p><em>Nota de transparencia: este artículo lo publica IAEVA, que vende un asistente de citas por WhatsApp. No hemos probado las demás herramientas. Comparamos lo que publica cada una en su web, consultada el 25 de diciembre de 2026.</em></p>

<h2 id="comparativa">Comparativa de IA para psicólogos</h2>
<table>
  <thead><tr><th>Herramienta</th><th>Qué hace</th><th>Precio</th></tr></thead>
  <tbody>
    <tr><td>Eholo</td><td>Programa de gestión para psicólogos; transcripción y resumen en Premium</td><td>Premium: 79,90 € + IVA al mes, o 71,90 € con pago anual</td></tr>
    <tr><td>Heidi</td><td>Notas de sesión y cartas, con plantillas de salud mental</td><td>Gratis; de pago, desde 50 € por usuario al mes</td></tr>
    <tr><td>Upheal</td><td>Notas de sesión, videollamada y planes de tratamiento</td><td>Gratis limitado; 39 USD al mes sin límite de sesiones</td></tr>
    <tr><td>Mentalyc</td><td>Notas de sesión</td><td>De 19,99 a 119,99 USD al mes</td></tr>
    <tr><td>IAEVA</td><td>Citas y recordatorios por WhatsApp</td><td>39, 79 o 149 USD al mes, más los mensajes de Meta</td></tr>
  </tbody>
</table>

<h2 id="notas">IA para las notas de sesión</h2>
<p>Transcriben la sesión, o un resumen que dictas al acabar, y proponen una nota. Tú la corriges y la firmas.</p>
<h3>Eholo</h3>
<p>Es un programa español hecho para psicólogos, con agenda, facturación, videollamadas y cuestionarios. La transcripción de sesiones, el resumen de la historia y su asistente, MIA, solo aparecen en el plan Premium. Los planes de 32,90 y 54,90 € al mes no los muestran.</p>
<p>Fíjate también en el límite de pacientes activos por profesional: 20 en Estándar, 60 en Avanzado y sin límite en Premium. Cada profesional adicional cuesta 20 € al mes.</p>
<h3>Heidi</h3>
<p>No es solo para psicología, pero tiene plantillas de entrevista inicial, evaluación psiquiátrica y formulación de caso. El plan gratuito permite transcribir sin límite. Es la forma más barata de comprobar si este tipo de nota te sirve.</p>
<h3>Upheal</h3>
<p>Está pensado para terapeutas y admite pareja y familia en el plan de 39 USD. El gratuito solo cubre terapia individual y crea notas a partir de texto, dictado o un archivo, no de la sesión en directo.</p>
<h3>Mentalyc</h3>
<p>Cobra según el número de notas: 40 al mes por 19,99 USD, 100 por 39,99, 160 por 69,99 y 330 por 119,99. Con pago anual baja, por ejemplo a 14,99 USD el plan más pequeño. Ofrece 14 días de prueba sin tarjeta.</p>
<p>Las webs de Upheal y Mentalyc están en inglés y hablan de normas de Estados Unidos. Antes de pagar, comprueba en la prueba que transcriben bien tu español y pregunta dónde guardan los datos.</p>

<h2 id="sin-grabar">Usar IA sin grabar la sesión</h2>
<p>Grabar no es obligatorio. Hay usos que evitan el problema más delicado:</p>
<ul>
  <li><strong>Dictar tú la nota al terminar.</strong> El paciente no queda grabado y la nota sale ordenada.</li>
  <li><strong>Preparar material:</strong> hojas de psicoeducación, registros o ejercicios que luego adaptas.</li>
  <li><strong>Resumir artículos</strong> que ya tienes, sin datos de pacientes.</li>
  <li><strong>Tareas de consulta:</strong> facturas, recordatorios y citas.</li>
</ul>
<p>El dictado también contiene datos de salud. Necesitas un proveedor con contrato, no una cuenta personal de un chat general.</p>

<h2 id="etica">Límites éticos: lo que recomienda la APA</h2>
<p>La Asociación Estadounidense de Psicología publicó en junio de 2025 una guía sobre IA en la práctica profesional. El resumen en español de Infocop, la revista del Consejo General de la Psicología de España, destaca estos puntos:</p>
<ul>
  <li><strong>Informa al paciente</strong> de qué IA usas y para qué. Puede negarse o cambiar de opinión.</li>
  <li><strong>Revisa lo que produce,</strong> porque puede equivocarse o inventar contenido.</li>
  <li><strong>Vigila los sesgos</strong> de género, cultura, clase social o idioma.</li>
  <li><strong>Comprueba qué hace el proveedor con los datos</strong> y si entrena sus modelos con ellos.</li>
  <li><strong>Anota cuándo has usado IA</strong> en la documentación.</li>
  <li><strong>Decide tú.</strong> La IA apoya, pero la responsabilidad es del profesional.</li>
</ul>

<h2 id="permiso">Cómo pedir permiso al paciente</h2>
<p>Hazlo antes de la primera sesión en la que uses la herramienta, de palabra y por escrito. Puedes adaptar este texto:</p>
<blockquote>Uso un programa con inteligencia artificial que transcribe la sesión y me ayuda a redactar la nota. La reviso siempre yo. El audio lo trata [proveedor] y se borra a los [plazo]. Puedes decir que no, o cambiar de opinión cuando quieras, y tu terapia seguirá igual.</blockquote>
<p>Rellena el proveedor y el plazo con datos reales de su contrato. El ejemplo es orientativo: revísalo con tu colegio profesional o con tu asesor. Para el documento general de la terapia tienes nuestra <a href="/herramientas/consentimiento-informado-psicologia">plantilla de consentimiento informado de psicología</a>.</p>

<h2 id="terapia">¿Puede la IA hacer terapia?</h2>
<p>Las herramientas de este artículo no tratan a pacientes. Ayudan al profesional con el papeleo. Un chat general tampoco sustituye a un psicólogo ni sabe responder bien ante una crisis.</p>
<p>Si un paciente te cuenta que habla con un chat entre sesiones, pregúntale para qué lo usa. Es información útil para la terapia.</p>

<h2 id="citas">IA para citas y mensajes</h2>
<p>En una consulta pequeña los mensajes llegan mientras estás en sesión. Un asistente de citas contesta, propone horarios y envía recordatorios sin que mires el móvil.</p>
<p>IAEVA, nuestro programa, lo hace por WhatsApp y pasa a una persona cualquier tema clínico o urgente. No transcribe sesiones ni lleva historias clínicas. Cuida el texto de los recordatorios: nombra la consulta y la hora, nunca el motivo. Tienes ejemplos en las <a href="/blog/plantillas-whatsapp-recordatorio-citas">plantillas de recordatorio de citas</a>.</p>

<h2 id="elegir">Cuál elegir</h2>
<table>
  <thead><tr><th>Tu situación</th><th>Empieza por</th></tr></thead>
  <tbody>
    <tr><td>Quieres probar sin pagar</td><td>Heidi, dictando tú la nota</td></tr>
    <tr><td>Buscas un programa completo en español</td><td>Eholo, y decide si necesitas Premium</td></tr>
    <tr><td>Haces terapia de pareja o familiar</td><td>Upheal, tras comprobar el español</td></tr>
    <tr><td>Tienes pocas sesiones al mes</td><td>Mentalyc pequeño o un plan gratuito</td></tr>
    <tr><td>Se te acumulan los mensajes</td><td>Un asistente de citas</td></tr>
  </tbody>
</table>
<p>Si solo necesitas ordenar tus notas, quizá te baste con una <a href="/herramientas/historia-clinica-psicologica">plantilla de historia clínica psicológica</a> gratis.</p>
`,
  faqs: [
    { q: '¿Cuál es la mejor IA para psicólogos?', a: 'Para probar notas sin pagar, Heidi. Para tener agenda, facturas y transcripción en un programa en español, Eholo Premium. Upheal y Mentalyc están pensadas para terapeutas, pero sus webs están en inglés: comprueba antes cómo transcriben el español.' },
    { q: '¿Hay IA gratis para psicólogos?', a: 'Sí. Heidi tiene un plan gratuito con transcripción ilimitada y Upheal tiene otro que crea notas a partir de texto, dictado o archivos.' },
    { q: '¿Es legal grabar una sesión para transcribirla con IA?', a: 'Son datos de salud, así que hay que informar al paciente, pedirle permiso y tener un contrato con el proveedor. Las reglas exactas cambian según el país: consulta a tu colegio profesional.' },
    { q: '¿Puedo usar ChatGPT con datos de mis pacientes?', a: 'No en una cuenta personal. Úsalo para tareas sin datos de pacientes, como preparar material de psicoeducación o resumir un artículo.' },
  ],
  sources: [
    { label: 'Eholo: precios', url: 'https://www.eholo.health/precios' },
    { label: 'Eholo: inteligencia artificial para psicólogos', url: 'https://www.eholo.health/soluciones/inteligencia-artificial' },
    { label: 'Heidi para salud mental', url: 'https://www.heidihealth.com/es-es/soluciones/salud-mental' },
    { label: 'Heidi: tarifas', url: 'https://www.heidihealth.com/es-es/tarifas' },
    { label: 'Upheal: precios', url: 'https://www.upheal.io/pricing' },
    { label: 'Mentalyc: precios', url: 'https://www.mentalyc.com/pricing' },
    { label: 'Infocop: el uso ético de la IA en la psicología, directrices de la APA', url: 'https://www.infocop.es/uso-etico-de-la-ia-en-el-ejercicio-de-la-psicologia/' },
  ],
};
