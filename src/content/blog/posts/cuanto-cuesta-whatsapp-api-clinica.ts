import type { Post } from '../types';

export const post: Post = {
  slug: 'cuanto-cuesta-whatsapp-api-clinica',
  title: 'Cuánto cuesta WhatsApp para una clínica: tarifas de Meta por país (2026)',
  description:
    'Precio por mensaje de la API de WhatsApp en España, México, Colombia, Argentina, Chile y República Dominicana, con un ejemplo de coste para una clínica.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Guías',
  tags: ['precio WhatsApp API', 'WhatsApp Business coste', 'recordatorios de citas', 'Meta'],
  coverImage: '/images/blog/tarifas-whatsapp-tablet.jpg',
  readingTime: '7 min de lectura',
  summary: [
    'Meta cobra por cada mensaje de plantilla entregado, con una tarifa que depende del país del número del paciente, no del de la clínica.',
    'Un recordatorio de cita es una plantilla de «utilidad», la categoría barata: unos 0,02 USD en España y Chile, 0,0085 USD en México y menos de 0,001 USD en Colombia (referencia de octubre de 2026).',
    'Las plantillas de marketing (campañas, reactivación) cuestan entre 3 y 15 veces más que las de utilidad según el país.',
    'Para una clínica con 400 citas al mes, los recordatorios cuestan en Meta entre menos de 1 USD (Colombia) y unos 10 USD (Argentina) al mes; a eso se suma la cuota del software.',
  ],
  html: `
<h2 id="como-cobra-meta">Cómo cobra Meta</h2>
<p>Si aún no sabes qué es la API ni cómo se activa, empieza por la <a href="/blog/whatsapp-business-api">guía de la API de WhatsApp Business</a>.</p>
<p>Desde el 1 de julio de 2025, Meta cobra la API de WhatsApp <strong>por mensaje de plantilla entregado</strong>. Tres reglas lo explican casi todo:</p>
<ul>
  <li><strong>Manda el país del paciente.</strong> La tarifa la fija el prefijo del número que recibe el mensaje.</li>
  <li><strong>Manda la categoría de la plantilla.</strong> Utilidad (recordatorios, confirmaciones), marketing (promociones) y autenticación (códigos) tienen precios distintos.</li>
  <li><strong>Responder tiene otro tratamiento.</strong> Dentro de la ventana de 24 horas desde el último mensaje del paciente, las respuestas libres son mensajes de servicio. Según la documentación para desarrolladores de Meta, desde el 1 de octubre de 2026 cada número tiene 1.000 mensajes de servicio gratis al mes y a partir de ahí se cobran a la tarifa de utilidad del país.</li>
</ul>

<h2 id="tarifas">Tarifas de referencia por país</h2>
<p>Precios en USD por mensaje entregado, recopilados de la tabla de Meta vigente desde octubre de 2026. Meta los revisa cada trimestre: <strong>comprueba la cifra actual en su página de precios antes de presupuestar</strong>.</p>
<table>
  <thead><tr><th>País del paciente</th><th>Utilidad (recordatorios)</th><th>Marketing</th></tr></thead>
  <tbody>
    <tr><td>España</td><td>0,0200</td><td>0,0707</td></tr>
    <tr><td>México</td><td>0,0085</td><td>0,0397</td></tr>
    <tr><td>Colombia</td><td>0,0008</td><td>0,0125</td></tr>
    <tr><td>Argentina</td><td>0,0260</td><td>0,0618</td></tr>
    <tr><td>Chile</td><td>0,0200</td><td>0,0889</td></tr>
    <tr><td>República Dominicana (tarifa «Resto de Latinoamérica»)</td><td>0,0113</td><td>0,0740</td></tr>
  </tbody>
</table>

<h2 id="ejemplo">Ejemplo: lo que cuestan los recordatorios de una clínica</h2>
<p>Una clínica con <strong>400 citas al mes</strong> que envía un recordatorio por cita gasta en Meta, aproximadamente:</p>
<table>
  <thead><tr><th>País</th><th>400 recordatorios al mes</th></tr></thead>
  <tbody>
    <tr><td>España</td><td>8,00 USD</td></tr>
    <tr><td>México</td><td>3,40 USD</td></tr>
    <tr><td>Colombia</td><td>0,32 USD</td></tr>
    <tr><td>Argentina</td><td>10,40 USD</td></tr>
    <tr><td>Chile</td><td>8,00 USD</td></tr>
    <tr><td>República Dominicana</td><td>4,52 USD</td></tr>
  </tbody>
</table>
<p>Para ponerlo en contexto: con que el recordatorio evite <strong>una sola ausencia al mes</strong>, en casi cualquier especialidad ya cubre el coste. La evidencia sobre cuántas ausencias evitan los recordatorios está en <a href="/blog/automatizacion-reduce-ausencias-clinicas">cómo la automatización reduce las ausencias</a>.</p>

<h2 id="marketing">Cuidado con las plantillas de marketing</h2>
<p>Una campaña de «revisión anual» o «hace un año que no vienes» es marketing, aunque la clínica lo vea como un servicio. Cuesta varias veces más que un recordatorio y, sobre todo, <strong>exige el consentimiento previo del paciente</strong> para recibir comunicaciones comerciales. Meta revisa la categoría al aprobar la plantilla y puede reclasificarla si el texto es promocional.</p>

<h2 id="software">El otro coste: el software</h2>
<p>La API no tiene aplicación propia, así que siempre hay un software encima, con su cuota mensual. Al comparar, mira si la cuota incluye un número de mensajes, si repercute el coste de Meta con margen y qué hace exactamente: no es lo mismo una bandeja de mensajes que un asistente que da citas con tu agenda. Hay una lista de criterios en <a href="/blog/mejores-chatbots-whatsapp-clinicas">cómo elegir un chatbot de WhatsApp para tu clínica</a>.</p>
<p>Los planes de IAEVA cuestan 39, 79 y 149 USD al mes, con 14 días de prueba gratis. Los detalles están en la <a href="/#precios">sección de precios</a>.</p>
`,
  faqs: [
    {
      q: '¿Cuánto cuesta un mensaje de WhatsApp para una empresa en España?',
      a: 'Según la tabla de Meta de octubre de 2026, una plantilla de utilidad (por ejemplo, un recordatorio) cuesta unos 0,02 USD y una de marketing unos 0,07 USD por mensaje entregado a un número español.',
    },
    {
      q: '¿Se pagan los mensajes que envía el paciente?',
      a: 'No. Meta cobra los mensajes que envía la empresa. Los que escribe el paciente no tienen coste.',
    },
    {
      q: '¿El precio depende de dónde está la clínica?',
      a: 'No. Depende del país del número de teléfono del paciente que recibe el mensaje.',
    },
  ],
  sources: [
    { label: 'Meta: precios de WhatsApp Business Platform', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/' },
    { label: 'Meta: cambios de precio de mensajes de servicio y utilidad', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages' },
  ],
};
