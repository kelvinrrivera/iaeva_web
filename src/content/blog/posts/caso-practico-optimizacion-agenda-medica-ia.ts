import type { Post } from '../types';

export const post: Post = {
  slug: 'caso-practico-optimizacion-agenda-medica-ia',
  title: 'Caso práctico: optimización de la agenda médica con inteligencia artificial',
  description:
    'Un ejemplo paso a paso de cómo se reorganiza la agenda de un centro médico con un asistente de IA: diagnóstico inicial, configuración, primeras semanas y qué medir.',
  date: '2025-05-17',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Casos prácticos',
  tags: ['optimización agenda médica', 'inteligencia artificial', 'gestión de citas', 'caso práctico'],
  coverImage: '/images/blog/post-3/agenda_medica_ia_flujo.webp',
  readingTime: '9 min de lectura',
  summary: [
    'Optimizar la agenda empieza por medir: ausencias, huecos sin ocupar, demora hasta la primera cita y contactos sin respuesta.',
    'La IA actúa en tres puntos: atender peticiones a cualquier hora, recordar y confirmar citas, y ocupar las cancelaciones con la lista de espera.',
    'La configuración (servicios, duraciones, profesionales y reglas de derivación) es lo que más influye en el resultado.',
    'Este caso es un ejemplo ilustrativo de un centro tipo, no los datos de un cliente concreto.',
  ],
  html: `
<p><em>Ejemplo ilustrativo: el centro y sus cifras son un modelo para explicar el proceso, no un cliente real.</em></p>

<h2 id="punto-de-partida">El punto de partida</h2>
<p>Un centro médico con cuatro profesionales (medicina general, dermatología, fisioterapia y psicología), una persona en recepción y una agenda en un programa de gestión. Las citas entran por teléfono y por WhatsApp, que se atiende desde el móvil de recepción.</p>
<p>Antes de cambiar nada, el centro mide un mes:</p>
<ul>
  <li><strong>Ausencias sin aviso</strong> por profesional.</li>
  <li><strong>Cancelaciones avisadas</strong> y cuántos de esos huecos se ocuparon.</li>
  <li><strong>Demora</strong> media hasta la primera cita disponible.</li>
  <li><strong>Mensajes y llamadas</strong> que llegan fuera de horario o se quedan sin respuesta.</li>
</ul>

<h2 id="diagnostico">Lo que suele aparecer</h2>
<ul>
  <li>Las ausencias se concentran en primeras visitas y en citas reservadas con mucha antelación, como describe la literatura (Dantas et al., 2018).</li>
  <li>Las cancelaciones avisadas casi nunca se recuperan: nadie tiene tiempo de llamar a la lista de espera.</li>
  <li>Una parte de los WhatsApp llega por la noche y se contesta al día siguiente.</li>
  <li>Recepción dedica una parte importante del día a confirmar citas por teléfono.</li>
</ul>

<h2 id="configuracion">La configuración</h2>
<ol>
  <li><strong>Servicios</strong> con duración y precio orientativo, y qué profesional hace cada uno.</li>
  <li><strong>Horarios</strong> por profesional, incluidos los días de consulta de cada especialidad.</li>
  <li><strong>Integración</strong> con el programa de gestión para que haya una sola agenda. Ver <a href="/blog/integrar-whatsapp-software-gestion-clinica">cómo integrar WhatsApp con el software de gestión</a>.</li>
  <li><strong>Reglas de derivación</strong>: cualquier consulta clínica, queja o petición de hablar con una persona pasa a recepción.</li>
  <li><strong>Recordatorios</strong> con confirmación y <strong>lista de espera</strong> activa.</li>
</ol>

<h2 id="primeras-semanas">Las primeras semanas</h2>
<ul>
  <li><strong>Semana 1</strong>: el asistente atiende WhatsApp; recepción revisa cada día las conversaciones y completa la información que faltaba (aparcamiento, preparación de pruebas, formas de pago).</li>
  <li><strong>Semanas 2 y 3</strong>: se activan los recordatorios y se anuncia el WhatsApp en la web y en el contestador.</li>
  <li><strong>Semana 4</strong>: primera comparación con el mes de partida.</li>
</ul>

<h2 id="que-medir">Qué medir y qué esperar</h2>
<p>La referencia más sólida es la evidencia sobre recordatorios: una reducción relativa media de las ausencias del 34 % en la revisión de Hasvold y Wootton (2011). A eso se suman los huecos de cancelaciones que la lista de espera consigue ocupar y las citas que entran fuera de horario. Lo honesto es medir los tres por separado:</p>
<ul>
  <li>Tasa de ausencias frente al mes de partida.</li>
  <li>Huecos de cancelación ocupados.</li>
  <li>Citas reservadas fuera del horario de recepción.</li>
</ul>
<p>Para pasarlo a dinero: <a href="/blog/coste-ausencias-pacientes-calculo">cómo calcular el coste de las ausencias</a> y la <a href="/calculadora-roi">calculadora de ROI</a>.</p>

<h2 id="lecciones">Lecciones</h2>
<ul>
  <li>La calidad de la configuración pesa más que la tecnología.</li>
  <li>Revisar los motivos de traspaso a recepción el primer mes mejora mucho las respuestas.</li>
  <li>Una sola agenda es imprescindible.</li>
</ul>
<p>Si quieres hacer este proceso en tu centro, IAEVA se puede <a href="https://app.iaeva.com/signup">probar 14 días gratis</a>.</p>
`,
  faqs: [
    {
      q: '¿Cuánto tarda en notarse el efecto en la agenda?',
      a: 'Las citas fuera de horario se notan desde la primera semana. El efecto sobre las ausencias conviene medirlo con al menos uno o dos meses de datos.',
    },
    {
      q: '¿Hace falta cambiar de programa de gestión?',
      a: 'No. El asistente se conecta con el programa existente mediante API, webhooks o calendario.',
    },
  ],
  sources: [
    { label: 'Dantas LF et al. No-shows in appointment scheduling: a systematic literature review. Health Policy. 2018', url: 'https://doi.org/10.1016/j.healthpol.2018.02.002' },
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
  ],
};
