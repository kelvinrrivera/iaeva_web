import type { Post } from '../types';

export const post: Post = {
  slug: 'whatsapp-para-clinicas',
  title: 'WhatsApp para clínicas: guía completa para gestionar citas y pacientes (2026)',
  description:
    'Cómo usar WhatsApp en una clínica: app o API, recordatorios, chatbot con IA, costes de Meta, protección de datos y AI Act. Guía práctica para España y Latinoamérica.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Guías',
  tags: ['WhatsApp para clínicas', 'citas por WhatsApp', 'recordatorios', 'chatbot clínica', 'WhatsApp Business API'],
  coverImage: '/images/blog/post-2/asistente_virtual_multicanal.webp',
  readingTime: '14 min de lectura',
  summary: [
    'WhatsApp es el canal por el que la mayoría de pacientes de España y Latinoamérica prefiere pedir, cambiar y confirmar citas.',
    'La app gratuita de WhatsApp Business sirve para una consulta pequeña que responde a mano; para automatizar citas, recordatorios y varios usuarios hace falta la API (WhatsApp Business Platform).',
    'Fuera de la ventana de 24 horas desde el último mensaje del paciente solo se pueden enviar plantillas aprobadas por Meta, que se cobran por mensaje según el país del paciente.',
    'Un asistente con IA puede dar citas 24/7, pero debe avisar de que es una IA (artículo 50 del AI Act), no hacer triaje y pasar a una persona lo que no sea administrativo.',
    'Los datos de pacientes por WhatsApp exigen base legal, información clara y datos mínimos: nada de historia clínica en el chat.',
  ],
  html: `
<h2 id="por-que-whatsapp">Por qué WhatsApp se ha convertido en la recepción de la clínica</h2>
<p>En España y en casi toda Latinoamérica, WhatsApp es la aplicación de mensajería que usa la gran mayoría de la población adulta. Para un paciente, escribir «¿tenéis hueco el jueves?» es más cómodo que llamar en horario de oficina, y para la clínica es la forma de atender a quien escribe a las once de la noche sin perder la cita.</p>
<p>El problema es que, si WhatsApp lo lleva una persona desde el móvil de recepción, el canal crece más rápido que el equipo: mensajes sin contestar, citas apuntadas a mano en dos sitios y recordatorios que se envían uno a uno. Esta guía explica cómo ordenar ese canal: qué versión de WhatsApp usar, qué se puede automatizar, cuánto cuesta y qué obligaciones legales hay.</p>

<h2 id="app-o-api">WhatsApp Business app o API: cuál necesita tu clínica</h2>
<p>Meta ofrece dos productos para empresas, y la diferencia importa:</p>
<table>
  <thead><tr><th></th><th>WhatsApp Business (app)</th><th>WhatsApp Business Platform (API)</th></tr></thead>
  <tbody>
    <tr><td>Precio</td><td>Gratis</td><td>Por mensaje de plantilla, según el país del paciente</td></tr>
    <tr><td>Quién responde</td><td>Una persona, desde el móvil o dispositivos vinculados</td><td>Un sistema: chatbot, asistente con IA o bandeja compartida</td></tr>
    <tr><td>Automatización</td><td>Mensaje de bienvenida, de ausencia y respuestas rápidas</td><td>Conversaciones completas, reservas, recordatorios automáticos</td></tr>
    <tr><td>Conexión con la agenda</td><td>No</td><td>Sí, mediante integraciones</td></tr>
    <tr><td>Para quién</td><td>Una consulta con pocos mensajes al día</td><td>Clínicas que quieren automatizar o tienen varios profesionales</td></tr>
  </tbody>
</table>
<p>Lo explicamos en detalle en <a href="/blog/whatsapp-business-app-o-api-clinica">WhatsApp Business app o API: cuál elegir para tu clínica</a>, y qué es la API y cómo se activa, en la <a href="/blog/whatsapp-business-api">guía de la API de WhatsApp Business</a>.</p>

<h2 id="que-automatizar">Qué se puede automatizar (y qué no conviene)</h2>
<p>Lo que funciona bien por WhatsApp es todo lo administrativo y repetitivo:</p>
<ul>
  <li><strong>Dar citas</strong> con la disponibilidad real de cada profesional, a cualquier hora.</li>
  <li><strong>Cambiar y cancelar</strong> sin que el paciente tenga que llamar.</li>
  <li><strong>Recordatorios y confirmación</strong> antes de la cita, con respuesta del paciente.</li>
  <li><strong>Lista de espera</strong>: cuando alguien cancela, avisar a quien quería ese hueco. Lo vemos en <a href="/blog/lista-de-espera-clinica-rellenar-huecos">cómo rellenar los huecos de las cancelaciones</a>.</li>
  <li><strong>Preguntas frecuentes</strong>: horarios, precios, dirección, qué traer a la primera visita.</li>
</ul>
<p>Lo que no debe hacer un sistema automático es valorar síntomas, recomendar tratamientos o decidir si algo es urgente. Eso es triaje, y además de un riesgo clínico convierte el sistema en uno de alto riesgo según el AI Act. Lo explicamos en <a href="/blog/que-puede-hacer-chatbot-clinica">qué puede y qué no puede hacer un chatbot en una clínica</a>.</p>

<p>Para empezar hoy sin instalar nada, crea el <a href="/herramientas/enlace-whatsapp-clinica">enlace y el código QR de WhatsApp de tu clínica</a>.</p>

<h2 id="ventana-24-horas">La regla de las 24 horas y las plantillas de Meta</h2>
<p>Es la regla que más confunde. Cuando un paciente escribe, se abre una <strong>ventana de 24 horas</strong> en la que la clínica puede contestar con mensajes libres. Pasadas esas 24 horas, la clínica solo puede iniciar la conversación con una <strong>plantilla aprobada por Meta</strong>.</p>
<p>Las plantillas tienen categoría, y la categoría determina el precio:</p>
<ul>
  <li><strong>Utilidad</strong>: recordatorios de cita, confirmaciones, cambios. Son las más baratas.</li>
  <li><strong>Marketing</strong>: promociones, campañas de revisión, reactivación de pacientes. Son las más caras y exigen que el paciente haya aceptado recibirlas.</li>
  <li><strong>Autenticación</strong>: códigos de verificación.</li>
</ul>
<p>Tienes ejemplos listos para usar en <a href="/blog/plantillas-whatsapp-recordatorio-citas">plantillas de WhatsApp para recordatorios de citas</a>.</p>

<h2 id="costes">Cuánto cuesta WhatsApp para una clínica</h2>
<p>Desde julio de 2025 Meta cobra por mensaje de plantilla entregado, con una tarifa que depende del país del número del paciente. Un recordatorio (plantilla de utilidad) cuesta del orden de céntimos de dólar en España y Chile, y fracciones de céntimo en Colombia o México; un mensaje de marketing cuesta varias veces más. A esto se suma lo que cobra la herramienta que uses.</p>
<p>Hacemos las cuentas por país en <a href="/blog/cuanto-cuesta-whatsapp-api-clinica">cuánto cuesta la API de WhatsApp para una clínica</a>.</p>

<h2 id="ia">Asistente con IA o chatbot de botones</h2>
<p>Un chatbot de botones («pulsa 1 para pedir cita») funciona si el paciente sigue el guion. Un asistente con IA entiende mensajes como «¿me podéis cambiar lo del martes al jueves por la tarde?» o una nota de voz, y responde con la agenda real. La diferencia se nota sobre todo en pacientes mayores y en mensajes fuera de guion.</p>
<p>A cambio, la IA exige más cuidado: tiene que limitarse a los datos que configura la clínica (servicios, precios, horarios), no inventar respuestas y avisar de que no es una persona.</p>

<h2 id="normativa">Normativa: AI Act y protección de datos</h2>
<p>Desde el <strong>2 de agosto de 2026</strong>, el artículo 50 del Reglamento europeo de Inteligencia Artificial obliga a que quien habla con una IA lo sepa desde el primer contacto. Afecta a cualquier clínica de la Unión Europea que use un asistente de este tipo, aunque no sea de alto riesgo. Lo detallamos en <a href="/blog/cumplir-ai-act-2026-clinicas">cómo cumplir el AI Act en una clínica</a>.</p>
<p>Además, los datos de pacientes por WhatsApp se rigen por la ley de protección de datos de cada país: RGPD y LOPDGDD en España, la LFPDPPP en México, la Ley 1581 en Colombia, la Ley 25.326 en Argentina, la Ley 19.628 en Chile y la Ley 172-13 en República Dominicana. Lo resumimos en <a href="/blog/whatsapp-pacientes-proteccion-datos">WhatsApp y protección de datos de pacientes</a> y, aplicado a IAEVA, en la página de <a href="/cumplimiento-normativo">cumplimiento normativo</a>.</p>

<h2 id="integracion">Conectar WhatsApp con tu programa de gestión</h2>
<p>Si la clínica ya usa un programa de gestión o historia clínica, el asistente de WhatsApp tiene que ver los mismos huecos y escribir las citas en el mismo sitio. Hay tres formas habituales: integración nativa, API y webhooks, o calendario compartido. Lo explicamos en <a href="/blog/integrar-whatsapp-software-gestion-clinica">cómo integrar WhatsApp con el software de gestión de la clínica</a>.</p>

<h2 id="como-empezar">Cómo empezar, paso a paso</h2>
<ol>
  <li><strong>Decide el número.</strong> Puede ser el actual de la clínica; si pasa a la API deja de usarse en la app normal.</li>
  <li><strong>Prepara la información</strong>: servicios con duración y precio, horarios por profesional, política de cancelación.</li>
  <li><strong>Actualiza tu aviso de privacidad</strong> para incluir WhatsApp y, si vas a enviar promociones, cómo se recoge el consentimiento.</li>
  <li><strong>Elige herramienta</strong> con criterios claros. Tienes una lista en <a href="/blog/mejores-chatbots-whatsapp-clinicas">cómo elegir un chatbot de WhatsApp para tu clínica</a>.</li>
  <li><strong>Mide</strong> tres cosas desde el primer mes: citas reservadas por WhatsApp, ausencias y conversaciones que acaban en una persona.</li>
</ol>
<p>IAEVA hace exactamente esto: un asistente de WhatsApp con IA que da citas con tu agenda, envía recordatorios, gestiona la lista de espera y te pasa a ti lo que necesita una persona. Puedes <a href="https://app.iaeva.com/signup">probarlo 14 días gratis</a>.</p>
`,
  faqs: [
    {
      q: '¿Puedo usar el número de WhatsApp que ya tiene la clínica?',
      a: 'Sí. Un número puede pasarse a la API de WhatsApp Business. Mientras esté en la API no se puede usar a la vez en la aplicación normal del móvil, así que las conversaciones se atienden desde la herramienta que elijas.',
    },
    {
      q: '¿Es legal enviar recordatorios de cita por WhatsApp?',
      a: 'Sí, si el paciente ha facilitado su número para gestionar sus citas y la clínica lo informa en su aviso de privacidad. Los recordatorios son comunicaciones de servicio; las promociones necesitan consentimiento expreso.',
    },
    {
      q: '¿Un chatbot de WhatsApp puede sustituir a recepción?',
      a: 'No del todo, ni debería. Puede encargarse de lo repetitivo (dar, cambiar y recordar citas) y dejar a recepción lo que necesita criterio: dudas clínicas, quejas, casos especiales y la atención presencial.',
    },
    {
      q: '¿Qué pasa si el paciente escribe una urgencia por WhatsApp?',
      a: 'Un asistente bien configurado no valora la urgencia: recuerda el número de emergencias del país y pasa la conversación a una persona del equipo de inmediato.',
    },
  ],
  sources: [
    { label: 'Meta: precios de WhatsApp Business Platform', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/' },
    { label: 'Reglamento (UE) 2024/1689 de Inteligencia Artificial, artículo 50', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
    { label: 'AESIA: derechos de la ciudadanía y artículo 50', url: 'https://aesia.digital.gob.es/storage/media/derechosciudadania-art50.pdf' },
  ],
};
