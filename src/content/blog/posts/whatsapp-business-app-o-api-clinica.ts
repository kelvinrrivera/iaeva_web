import type { Post } from '../types';

export const post: Post = {
  slug: 'whatsapp-business-app-o-api-clinica',
  title: 'WhatsApp Business app o API: cuál elegir para tu clínica',
  description:
    'Diferencias entre la app gratuita de WhatsApp Business y la API para clínicas: automatización, varios usuarios, recordatorios, costes y cuándo compensa dar el salto.',
  date: '2026-12-13',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Guías',
  tags: ['WhatsApp Business', 'WhatsApp API', 'clínicas', 'recepción'],
  coverImage: '/images/blog/covers/whatsapp-business-app-o-api-clinica.webp',
  readingTime: '8 min de lectura',
  summary: [
    'La app de WhatsApp Business es gratis y suficiente para una consulta que responde a mano pocos mensajes al día.',
    'La API (WhatsApp Business Platform) es la que permite un asistente automático, recordatorios programados, conexión con la agenda y una bandeja para todo el equipo.',
    'En la API los mensajes de plantilla se pagan por mensaje según el país del paciente; la app no cobra mensajes.',
    'La señal para cambiar: mensajes sin contestar fuera de horario, recordatorios enviados a mano o varias personas compartiendo un móvil.',
  ],
  html: `
<p>Qué es exactamente la API, qué hace falta para activarla y qué límites tiene: <a href="/blog/whatsapp-business-api">guía de la API de WhatsApp Business</a>.</p>
<h2 id="dos-productos">Dos productos con el mismo nombre</h2>
<p>«WhatsApp Business» se usa para dos cosas distintas. La <strong>app</strong> es la aplicación gratuita que se instala en un móvil, parecida a WhatsApp normal pero con perfil de empresa, catálogo y respuestas rápidas. La <strong>API</strong>, que Meta llama WhatsApp Business Platform, no tiene aplicación propia: se usa a través de un software (un asistente, un CRM, una bandeja compartida) que envía y recibe los mensajes.</p>

<h2 id="comparativa">Comparativa para una clínica</h2>
<table>
  <thead><tr><th>Necesidad</th><th>App</th><th>API</th></tr></thead>
  <tbody>
    <tr><td>Responder a mano</td><td>Sí</td><td>Sí, desde una bandeja</td></tr>
    <tr><td>Varias personas a la vez</td><td>Limitado a dispositivos vinculados</td><td>Sí, con usuarios y asignación de conversaciones</td></tr>
    <tr><td>Dar citas automáticamente con la agenda real</td><td>No</td><td>Sí</td></tr>
    <tr><td>Recordatorios automáticos</td><td>No (se envían a mano)</td><td>Sí, con plantillas aprobadas</td></tr>
    <tr><td>Asistente con IA</td><td>No</td><td>Sí</td></tr>
    <tr><td>Envíos a muchos pacientes</td><td>Listas de difusión pequeñas, solo a quien te tiene guardado</td><td>Sí, con consentimiento y plantillas</td></tr>
    <tr><td>Coste de los mensajes</td><td>Gratis</td><td>Plantillas de pago por mensaje</td></tr>
  </tbody>
</table>

<h2 id="cuando-basta-la-app">Cuándo basta con la app</h2>
<p>Si eres un profesional que atiende solo, recibes pocos mensajes al día y puedes contestarlos entre pacientes, la app es suficiente. Configura un mensaje de ausencia con tu horario, respuestas rápidas para precios y dirección, y etiquetas para distinguir pacientes nuevos.</p>

<p>Con la app ya puedes usar un <a href="/herramientas/enlace-whatsapp-clinica">enlace directo de WhatsApp con código QR</a> en tu web y en recepción.</p>

<p>Si te quedas en la app, activa al menos el <a href="/blog/mensaje-de-bienvenida-whatsapp-business-clinica">mensaje de bienvenida y el de ausencia</a>.</p>

<h2 id="senales">Señales de que necesitas la API</h2>
<ul>
  <li>Hay mensajes que se quedan sin contestar por la noche o el fin de semana, y esas personas reservan en otro sitio.</li>
  <li>Alguien dedica tiempo cada día a enviar recordatorios uno a uno.</li>
  <li>Varias personas comparten el móvil de recepción y no se sabe quién contestó qué.</li>
  <li>Las citas se apuntan en WhatsApp y luego en la agenda, con errores al copiar.</li>
  <li>Quieres avisar a una lista de espera cuando alguien cancela.</li>
</ul>

<h2 id="como-cambiar">Cómo pasar de la app a la API</h2>
<ol>
  <li><strong>Elige proveedor</strong>: la API se usa a través de un software. Algunos son genéricos (sirven para cualquier negocio) y otros están pensados para clínicas, con agenda y recordatorios ya resueltos.</li>
  <li><strong>Verifica la empresa en Meta</strong> (Business Manager) y conecta el número. Normalmente el proveedor guía el proceso con el registro integrado de Meta.</li>
  <li><strong>Ten en cuenta el número</strong>: mientras esté en la API no puede usarse en la app normal. El historial antiguo del móvil no pasa a la API.</li>
  <li><strong>Crea las plantillas</strong> de recordatorio y confirmación y espera su aprobación (suele tardar minutos u horas).</li>
  <li><strong>Avisa a tu equipo</strong> de dónde se atienden ahora las conversaciones.</li>
</ol>

<h2 id="costes">Costes</h2>
<p>La app no cobra mensajes. En la API pagas a Meta por cada plantilla entregada (los recordatorios son de la categoría más barata, «utilidad») y, aparte, la cuota del software. Desde octubre de 2026 Meta también cobra los mensajes de servicio por encima de 1.000 gratuitos al mes por número, según su documentación. Las cifras por país están en <a href="/blog/cuanto-cuesta-whatsapp-api-clinica">cuánto cuesta la API de WhatsApp para una clínica</a>.</p>

<h2 id="iaeva">Cómo lo resuelve IAEVA</h2>
<p>IAEVA usa la API oficial de WhatsApp. El asistente con IA da, cambia y cancela citas, envía los recordatorios, y tu equipo ve todas las conversaciones en una bandeja compartida, desde la que puede tomar el control, transferir o devolver la conversación a la IA. Más contexto en la <a href="/blog/whatsapp-para-clinicas">guía de WhatsApp para clínicas</a>.</p>
`,
  faqs: [
    {
      q: '¿Puedo tener el mismo número en la app y en la API?',
      a: 'No a la vez. Un número registrado en la API deja de funcionar en la aplicación de WhatsApp del móvil mientras esté en la API.',
    },
    {
      q: '¿La API de WhatsApp es solo para empresas grandes?',
      a: 'No. Desde que Meta ofrece la API en la nube y cobra por mensaje, una consulta pequeña puede usarla a través de un proveedor sin coste de instalación.',
    },
    {
      q: '¿Pierdo las conversaciones anteriores al pasar a la API?',
      a: 'El historial que hay en el móvil no se traslada a la API. Conviene exportar lo que necesites conservar antes de migrar.',
    },
  ],
  sources: [
    { label: 'WhatsApp: diferencias entre WhatsApp y WhatsApp Business', url: 'https://business.whatsapp.com/whatsapp-vs-whatsapp-business' },
    { label: 'Meta: precios de WhatsApp Business Platform', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/' },
  ],
};
