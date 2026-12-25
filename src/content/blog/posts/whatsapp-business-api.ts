import type { Post } from '../types';

export const post: Post = {
  slug: 'whatsapp-business-api',
  title: 'API de WhatsApp Business: precio por país, requisitos y cómo activarla (2026)',
  description:
    'Meta no cobra cuota por la API de WhatsApp Business: cobra por mensaje. Mira la tarifa de tu país, los 1.000 mensajes gratis al mes y los pasos para activarla.',
  date: '2026-12-13',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Guías',
  tags: ['WhatsApp Business API', 'API de WhatsApp', 'precio WhatsApp API', 'Meta', 'Cloud API'],
  coverImage: '/images/blog/covers/whatsapp-business-api.webp',
  readingTime: '9 min de lectura',
  summary: [
    'La API de WhatsApp Business (WhatsApp Business Platform) es la versión de WhatsApp para conectar un número a un software: permite automatizar, integrar con otros sistemas y atender desde varios puestos a la vez.',
    'Para activarla hace falta una cuenta de Meta Business, un número de teléfono, un nombre visible aprobado y un método de pago; verificar la empresa sube los límites de envío.',
    'Meta no cobra por los mensajes que te envían los clientes. Cobra por cada plantilla entregada, según su categoría y el país del destinatario, y desde el 1 de octubre de 2026 da 1.000 mensajes de servicio gratis al mes por número.',
    'Una cuenta nueva puede escribir primero a 250 personas distintas cada 24 horas; con la verificación de la empresa pasa a 2.000 y después sube sola según el uso y la calidad.',
  ],
  html: `
<h2 id="que-es">Qué es la API de WhatsApp Business</h2>
<p>WhatsApp tiene tres productos con nombres parecidos:</p>
<ul>
  <li><strong>WhatsApp</strong>: la app personal.</li>
  <li><strong>WhatsApp Business</strong>: la app gratuita para negocios, con perfil de empresa, respuestas rápidas y etiquetas. Se usa a mano desde un móvil.</li>
  <li><strong>WhatsApp Business Platform</strong>, conocida como <strong>API de WhatsApp Business</strong>: no es una app, sino una interfaz para que un software envíe y reciba mensajes por un número de empresa. Meta la aloja en su nube (Cloud API).</li>
</ul>
<p>La API es lo que usan los chatbots, los CRM, los sistemas de recordatorios y cualquier herramienta que necesite escribir por WhatsApp sin que una persona pulse «enviar». Si dudas entre la app y la API, la comparación completa está en <a href="/blog/whatsapp-business-app-o-api-clinica">WhatsApp Business app o API</a>.</p>

<h2 id="que-permite">Qué permite que la app no</h2>
<table>
  <thead><tr><th></th><th>App WhatsApp Business</th><th>API (Business Platform)</th></tr></thead>
  <tbody>
    <tr><td>Quién envía</td><td>Una persona desde el móvil</td><td>Un software, de forma automática</td></tr>
    <tr><td>Varios usuarios a la vez</td><td>Limitado a los dispositivos vinculados</td><td>Sí, desde la herramienta que la use</td></tr>
    <tr><td>Integración con agenda, CRM o web</td><td>No</td><td>Sí</td></tr>
    <tr><td>Mensajes fuera de las 24 horas</td><td>Libres</td><td>Solo plantillas aprobadas por Meta</td></tr>
    <tr><td>Coste de los mensajes</td><td>Gratis</td><td>Plantillas de pago por mensaje entregado</td></tr>
  </tbody>
</table>

<h2 id="requisitos">Qué necesitas para activarla</h2>
<ol>
  <li><strong>Una cuenta de Meta Business</strong> (portafolio comercial) a nombre de la empresa.</li>
  <li><strong>Un número de teléfono</strong> que pueda recibir un código por SMS o llamada. Si ya lo usas en la app, el proveedor te dirá si puedes migrarlo o mantener los dos usos.</li>
  <li><strong>Un nombre visible</strong> que cumpla las normas de Meta: tiene que corresponder a la empresa.</li>
  <li><strong>Un método de pago</strong> en la cuenta de mensajería para las plantillas. Sin él, Meta solo entrega los mensajes de servicio incluidos en el tramo gratuito.</li>
  <li><strong>La verificación de la empresa</strong> (opcional, muy recomendable): es la vía directa para pasar del límite inicial de envío al siguiente.</li>
</ol>

<h2 id="dos-caminos">Dos formas de conseguirla</h2>
<p><strong>Directamente con Meta (Cloud API).</strong> Creas la app en Meta for Developers, registras el número y conectas tu propio desarrollo. Es gratis de configurar, pero necesitas a alguien técnico para programar la recepción de mensajes, las plantillas, los reintentos y la seguridad.</p>
<p><strong>A través de una herramienta que ya la usa.</strong> Un proveedor de mensajería, un CRM conversacional o un software sectorial conecta tu número por ti, normalmente en pocos minutos con el registro integrado de Meta. Pagas la cuota de la herramienta y, aparte, los mensajes de Meta (algunos proveedores los revenden con recargo; pregúntalo).</p>
<p>Para un negocio sin equipo técnico, el segundo camino es el habitual. La pregunta importante no es «¿me da acceso a la API?», sino «¿qué hace con ella?»: responder con IA, dar citas, integrarse con tu agenda, avisar a una persona cuando hace falta.</p>

<h2 id="precio">Cuánto cuesta: cómo cobra Meta</h2>
<ul>
  <li><strong>Los mensajes que te envían los clientes no se cobran.</strong></li>
  <li><strong>Las plantillas se cobran por mensaje entregado</strong>, según su categoría (marketing, utilidad, autenticación) y el país del número que lo recibe.</li>
  <li><strong>Las respuestas libres</strong> dentro de la ventana de 24 horas desde el último mensaje del cliente son mensajes de servicio. Desde el 1 de octubre de 2026, cada número tiene <strong>1.000 mensajes de servicio gratis al mes</strong>; los que no se usan no se acumulan.</li>
  <li><strong>Si el cliente llega desde un anuncio</strong> que abre WhatsApp, Meta no cobra los mensajes de esa ventana de entrada gratuita.</li>
</ul>

<h2 id="tarifas">Tarifas por país (USD por mensaje entregado)</h2>
<p>Referencia de la tabla de Meta vigente desde octubre de 2026. Meta revisa las tarifas periódicamente: <strong>comprueba la cifra actual en su página de precios antes de presupuestar</strong>.</p>
<table>
  <thead><tr><th>País del destinatario</th><th>Utilidad</th><th>Marketing</th></tr></thead>
  <tbody>
    <tr><td>España</td><td>0,0200</td><td>0,0707</td></tr>
    <tr><td>México</td><td>0,0085</td><td>0,0397</td></tr>
    <tr><td>Colombia</td><td>0,0008</td><td>0,0125</td></tr>
    <tr><td>Argentina</td><td>0,0260</td><td>0,0618</td></tr>
    <tr><td>Chile</td><td>0,0200</td><td>0,0889</td></tr>
    <tr><td>República Dominicana (tarifa «Resto de Latinoamérica»)</td><td>0,0113</td><td>0,0740</td></tr>
  </tbody>
</table>
<p>Ejemplo: 1.000 recordatorios al mes (utilidad) cuestan unos 20 USD si van a números españoles, 8,50 USD a números mexicanos y menos de 1 USD a números colombianos. El cálculo detallado para una clínica está en <a href="/blog/cuanto-cuesta-whatsapp-api-clinica">cuánto cuesta WhatsApp para una clínica</a>.</p>

<h2 id="limites">Límites de envío de una cuenta nueva</h2>
<p>Meta limita a cuántas <strong>personas distintas</strong> puede escribir primero una empresa (fuera de la ventana de 24 horas) en un periodo móvil de 24 horas. Las respuestas a quien te ha escrito no cuentan.</p>
<ul>
  <li>El límite se aplica al <strong>portafolio comercial</strong>, no a cada número: todos los números de la empresa comparten el mismo cupo.</li>
  <li>Una cuenta nueva empieza en <strong>250</strong>. Pasa a <strong>2.000</strong> si verificas la empresa (o la verifica tu proveedor), o si entregas 2.000 mensajes a personas distintas en 30 días con plantillas de calidad alta.</li>
  <li>Desde ahí sube sola a 10.000, 100.000 e ilimitado cuando la calidad es alta y en los últimos 7 días has usado al menos la mitad del límite actual.</li>
</ul>
<p>Para un negocio que solo envía recordatorios a sus propios clientes, 250 al día suele bastar al principio; para campañas, verifica la empresa antes de empezar.</p>

<h2 id="plantillas">Plantillas: lo que más se rechaza</h2>
<p>Todo mensaje que inicias tú fuera de las 24 horas tiene que ser una plantilla aprobada por Meta. Los rechazos más comunes:</p>
<ul>
  <li><strong>Categoría equivocada</strong>: un «recordatorio» con una promoción dentro es marketing, no utilidad.</li>
  <li><strong>Variables sin contexto</strong>: una plantilla que es casi solo {{1}} no se aprueba.</li>
  <li><strong>Contenido prohibido</strong> por las políticas de comercio de WhatsApp.</li>
</ul>
<p>Tienes 15 ejemplos listos para clínicas en <a href="/blog/plantillas-whatsapp-recordatorio-citas">plantillas de recordatorio de citas</a>.</p>

<h2 id="clinicas">Si tienes una clínica</h2>
<p>En salud hay dos capas más: la protección de datos de salud (qué puede ir en un mensaje) y, en la UE, la obligación del AI Act de avisar de que responde una IA. Las tienes en <a href="/blog/whatsapp-pacientes-proteccion-datos">WhatsApp con pacientes y protección de datos</a> y en <a href="/cumplimiento-normativo">cumplimiento normativo</a>.</p>
<p>IAEVA conecta el número de la clínica a la API de WhatsApp con el registro integrado de Meta y pone encima un asistente con IA que da citas, envía recordatorios y pasa a una persona lo que lo necesita. Los planes cuestan 39, 79 y 149 USD al mes, más los mensajes de Meta, con 14 días de prueba. La guía general está en <a href="/blog/whatsapp-para-clinicas">WhatsApp para clínicas</a>.</p>
`,
  faqs: [
    {
      q: '¿Qué es la API de WhatsApp Business?',
      a: 'Es la WhatsApp Business Platform de Meta: una interfaz para que un software envíe y reciba mensajes desde un número de empresa. Permite automatizar respuestas, integrar WhatsApp con una agenda o un CRM y atender desde varios puestos.',
    },
    {
      q: '¿La API de WhatsApp Business es gratis?',
      a: 'Activarla no cuesta nada en Meta, pero los mensajes de plantilla se cobran por mensaje entregado, según la categoría y el país del destinatario. Los mensajes que envían los clientes son gratis, y desde octubre de 2026 cada número tiene 1.000 mensajes de servicio gratis al mes. Si usas una herramienta, su cuota va aparte.',
    },
    {
      q: '¿Cuánto cuesta un mensaje de la API de WhatsApp?',
      a: 'Según la tabla de Meta de octubre de 2026, una plantilla de utilidad cuesta unos 0,02 USD en España y Chile, 0,0085 USD en México, 0,026 USD en Argentina y menos de 0,001 USD en Colombia. Las de marketing cuestan entre 3 y 15 veces más.',
    },
    {
      q: '¿Puedo usar mi número actual de WhatsApp Business con la API?',
      a: 'Normalmente sí, migrándolo o, según el proveedor, manteniendo también la app en el mismo número. Pregunta antes cómo se conservan los chats y qué pasa con el móvil donde lo usas ahora.',
    },
    {
      q: '¿Cuántos mensajes puedo enviar con la API?',
      a: 'No hay límite de mensajes, sino de personas distintas a las que puedes escribir primero cada 24 horas: 250 en una cuenta nueva, 2.000 tras verificar la empresa, y después 10.000, 100.000 o ilimitado según el uso y la calidad. Responder a quien te escribe no cuenta.',
    },
  ],
  sources: [
    { label: 'Meta: precios de WhatsApp Business Platform', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/' },
    { label: 'Meta: límites de mensajería', url: 'https://developers.facebook.com/docs/whatsapp/messaging-limits' },
    { label: 'Meta: WhatsApp Cloud API', url: 'https://developers.facebook.com/docs/whatsapp/cloud-api' },
  ],
};
