import type { Post } from '../types';

export const post: Post = {
  slug: 'integrar-whatsapp-software-gestion-clinica',
  title: 'Cómo integrar WhatsApp con el software de gestión de tu clínica',
  description:
    'Tres formas de conectar un asistente de WhatsApp con el programa de gestión o historia clínica: integración nativa, API y webhooks, o calendario. Qué pedir a tu proveedor.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Tecnología Sanitaria',
  tags: ['integración WhatsApp', 'software de gestión clínica', 'API', 'webhooks', 'Google Calendar'],
  coverImage: '/images/blog/covers/integrar-whatsapp-software-gestion-clinica.webp',
  readingTime: '8 min de lectura',
  summary: [
    'La regla es una sola agenda: el asistente de WhatsApp tiene que ver los mismos huecos que recepción y escribir las citas en el mismo sitio.',
    'Hay tres formas de conectarlos: integración nativa, API con webhooks, o un calendario compartido (Google Calendar o ICS).',
    'Con API y webhooks, las citas viajan en los dos sentidos al momento; el programa de gestión puede enviar solo «ocupado» sin datos del paciente.',
    'Lo que hay que pedir al proveedor del software: documentación de la API, claves revocables y eventos de cita creada, cambiada y cancelada.',
  ],
  html: `
<h2 id="problema">El problema de las dos agendas</h2>
<p>Si el asistente de WhatsApp tiene su propia agenda y recepción usa otra en el programa de gestión, tarde o temprano dos pacientes acaban en la misma hora. La integración existe para evitarlo: que haya <strong>una sola fuente de verdad</strong> sobre qué huecos están libres.</p>

<h2 id="opciones">Las tres formas de conectarlo</h2>
<h3>1. Integración nativa</h3>
<p>Algunos programas de gestión traen su propio módulo de WhatsApp o una integración ya hecha con un proveedor concreto. Es lo más sencillo si existe y hace lo que necesitas; el inconveniente es que te ata a lo que ese programa ofrezca.</p>
<h3>2. API y webhooks</h3>
<p>El asistente de WhatsApp expone una API y envía avisos (webhooks) cuando pasa algo: una cita creada, cambiada o cancelada. El proveedor de tu programa de gestión lo conecta una vez y las dos agendas quedan sincronizadas en los dos sentidos:</p>
<ul>
  <li>Las citas que reserva el asistente llegan al momento a tu programa.</li>
  <li>Las que crea recepción en el programa dejan de ofrecerse por WhatsApp.</li>
</ul>
<p>Una variante útil para la privacidad: el programa de gestión puede enviar solo bloques de «ocupado», sin nombre ni motivo de la cita. El asistente sabe que ese hueco no está libre y no recibe ningún dato clínico.</p>
<h3>3. Calendario compartido</h3>
<p>Si no hay programa de gestión, o no tiene API, se puede sincronizar con Google Calendar o con cualquier calendario que lea enlaces ICS. Es menos inmediato que los webhooks, pero suficiente para muchas consultas pequeñas.</p>

<h2 id="que-pedir">Qué pedir a tu proveedor de software</h2>
<ul>
  <li><strong>Documentación pública de la API</strong> del asistente (formato OpenAPI si es posible).</li>
  <li><strong>Claves de acceso</strong> que la clínica crea y puede revocar en cualquier momento.</li>
  <li><strong>Webhooks firmados</strong>, para que tu sistema compruebe que el aviso viene de quien dice.</li>
  <li><strong>Identificadores externos</strong> de profesionales y servicios, para que cada cita caiga en la agenda correcta.</li>
  <li><strong>Reintentos</strong> si tu sistema no responde en ese momento.</li>
</ul>

<h2 id="ejemplo">Cómo se ve un aviso de cita</h2>
<p>Cuando un paciente reserva por WhatsApp, el programa de gestión recibe algo así:</p>
<pre><code>POST https://tu-programa.com/webhooks/iaeva
IAEVA-Event: appointment.created

{
  "type": "appointment.created",
  "source": "whatsapp",
  "data": { "object": {
    "start": "2026-12-15T09:30:00-04:00",
    "service": { "name": "Limpieza dental" },
    "professional": { "external_id": "DR-04" },
    "patient": { "name": "Pedro Matos" }
  } }
}</code></pre>

<h2 id="privacidad">Privacidad</h2>
<p>Cada integración es un flujo de datos de pacientes entre dos encargados del tratamiento. Conviene que el contrato con cada proveedor lo recoja y que se envíen solo los datos necesarios para la cita: nada de historia clínica por WhatsApp. Más en <a href="/blog/whatsapp-pacientes-proteccion-datos">WhatsApp y protección de datos de pacientes</a>.</p>

<h2 id="iaeva">Cómo lo hace IAEVA</h2>
<p>IAEVA tiene una API pública con webhooks para citas, bloqueos y pacientes, y sincronización con Google Calendar e ICS. La documentación para desarrolladores está en <a href="https://app.iaeva.com/developers">app.iaeva.com/developers</a>: puedes pasársela directamente a tu proveedor.</p>
`,
  faqs: [
    {
      q: '¿Mi proveedor de software tiene que darme acceso a su sistema?',
      a: 'No necesariamente. Con un asistente que tiene API pública, es tu proveedor quien la usa: llama a la API y recibe los webhooks. No hace falta abrir su sistema a terceros.',
    },
    {
      q: '¿Qué pasa si mi programa de gestión no tiene API?',
      a: 'Se puede sincronizar mediante un calendario (Google Calendar o ICS). Si tampoco es posible, la alternativa es que el asistente lleve la agenda de las citas que entran por WhatsApp y recepción las vea en el panel.',
    },
  ],
  sources: [
    { label: 'IAEVA: documentación de la API para desarrolladores', url: 'https://app.iaeva.com/developers' },
    { label: 'OpenAPI Specification', url: 'https://spec.openapis.org/oas/latest.html' },
  ],
};
