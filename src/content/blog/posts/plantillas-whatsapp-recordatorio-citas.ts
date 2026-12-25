import type { Post } from '../types';

export const post: Post = {
  slug: 'plantillas-whatsapp-recordatorio-citas',
  title: 'Recordatorio de citas por WhatsApp: 15 plantillas para copiar en tu clínica',
  description:
    'Mensajes de recordatorio de citas médicas listos para copiar: confirmar, cambiar o cancelar una cita o turno por WhatsApp, y cómo enviarlos gratis.',
  date: '2026-12-13',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Guías',
  tags: ['plantillas WhatsApp', 'recordatorio de cita', 'recordatorio de turnos', 'mensajes clínica', 'confirmación de citas'],
  coverImage: '/images/blog/covers/plantillas-whatsapp-recordatorio-citas.webp',
  readingTime: '9 min de lectura',
  summary: [
    'Un buen recordatorio dice quién, qué día, a qué hora y dónde, y permite confirmar o cambiar con una respuesta.',
    'Los recordatorios, confirmaciones y cambios son plantillas de «utilidad»; las campañas y la reactivación son «marketing» y necesitan consentimiento.',
    'No incluyas datos de salud innecesarios: «tu cita en Clínica Sonrisa» es suficiente; «tu cita de endodoncia» no hace falta.',
    'Las variables entre llaves dobles ({{1}}, {{2}}) son las que rellena el sistema para cada paciente.',
  ],
  html: `
<h2 id="mensaje-corto">Mensaje para confirmar una cita, listo para copiar</h2>
<p>Si solo necesitas uno, copia este y cambia lo que va entre corchetes:</p>
<blockquote>Hola, [nombre]. Te recordamos tu cita en [clínica] el [día] a las [hora]. ¿Nos confirmas que vienes? Responde SÍ para confirmar o CAMBIAR si necesitas otro horario.</blockquote>
<p>Si prefieres un tono más formal:</p>
<blockquote>Buenos días, [nombre]. Le recordamos su cita en [clínica] el [día] a las [hora]. Por favor, confirme su asistencia respondiendo a este mensaje. Gracias.</blockquote>

<h2 id="gratis">Cómo confirmar citas por WhatsApp gratis</h2>
<ol>
  <li>Crea el mensaje con nuestro <a href="/herramientas/mensaje-confirmacion-cita">generador de mensajes para confirmar citas</a>, que no pide registro.</li>
  <li>Guárdalo como respuesta rápida en la app WhatsApp Business, que es gratuita.</li>
  <li>Cada tarde, abre los chats de los pacientes de mañana, escribe «/» y envíalo con sus datos.</li>
</ol>
<p>Con pocas citas al día funciona bien. Cuando enviarlos ocupa demasiado tiempo o alguien se olvida, toca automatizarlo con la API de WhatsApp, que cobra por mensaje.</p>

<h2 id="reglas">Reglas antes de copiar</h2>
<ul>
  <li><strong>Datos mínimos.</strong> El mensaje puede verlo cualquiera que mire la pantalla del móvil. Nombra la clínica y el profesional, no el tratamiento ni el motivo de consulta.</li>
  <li><strong>Una acción clara.</strong> Confirmar, cambiar o cancelar, con botones de respuesta rápida si tu herramienta los permite.</li>
  <li><strong>Categoría correcta.</strong> Si el texto promociona algo, Meta lo clasificará como marketing, que cuesta más y exige consentimiento. Mantén los recordatorios estrictamente informativos.</li>
  <li><strong>Identifícate.</strong> Si responde un asistente con IA, el primer mensaje de la conversación debe decirlo (AI Act, artículo 50).</li>
</ul>
<p>En las plantillas, {{1}}, {{2}}… son variables que rellena el sistema para cada paciente.</p>

<h2 id="cita-turno-hora">Cita, turno u hora: usa la palabra de tu país</h2>
<p>El paciente confirma más rápido un mensaje que suena a su clínica. Las plantillas de abajo dicen «cita», como en España, México, Colombia y República Dominicana. Cambia esa palabra según el país:</p>
<table>
  <thead><tr><th>País</th><th>Se dice</th><th>Ejemplo de recordatorio</th></tr></thead>
  <tbody>
    <tr><td>Argentina</td><td>turno</td><td>«Hola {{1}}, te recordamos tu turno con {{2}} el {{3}} a las {{4}}. ¿Confirmás? Respondé SÍ o CAMBIAR.»</td></tr>
    <tr><td>Chile</td><td>hora</td><td>«Hola {{1}}, te recordamos tu hora con {{2}} el {{3}} a las {{4}}. ¿Confirmas? Responde SÍ o CAMBIAR.»</td></tr>
    <tr><td>España, México, Colombia, RD</td><td>cita</td><td>«Hola {{1}}, te recordamos tu cita con {{2}} el {{3}} a las {{4}}. ¿Confirmas? Responde SÍ o CAMBIAR.»</td></tr>
  </tbody>
</table>
<p>En Argentina, además, el voseo («confirmás», «respondé») suena natural; en el resto, el tuteo. Si atiendes pacientes de varios países, crea una versión de la plantilla por país: Meta las aprueba por separado.</p>

<h2 id="recordatorio">Recordatorio de cita (utilidad)</h2>
<p><strong>1. Recordatorio estándar</strong></p>
<blockquote>Hola, {{1}}. Te recordamos tu cita en {{2}} el {{3}} a las {{4}} con {{5}}. ¿Nos confirmas que vienes? Responde SÍ para confirmar o CAMBIAR si necesitas otra hora.</blockquote>
<p><strong>2. Recordatorio con dirección</strong></p>
<blockquote>Hola, {{1}}. Mañana {{2}} a las {{3}} te esperamos en {{4}} ({{5}}). Si no puedes venir, avísanos por aquí y dejamos el horario para otro paciente.</blockquote>
<p><strong>3. Recordatorio corto, el mismo día</strong></p>
<blockquote>{{1}}, te esperamos hoy a las {{2}} en {{3}}. Si te retrasas, escríbenos por aquí.</blockquote>

<h2 id="confirmacion">Confirmación y cambios (utilidad)</h2>
<p><strong>4. Cita reservada</strong></p>
<blockquote>Listo, {{1}}: tu cita en {{2}} queda el {{3}} a las {{4}}. Te escribiremos antes para recordártela. Para cambiarla, responde a este mensaje.</blockquote>
<p><strong>5. Cita cambiada</strong></p>
<blockquote>Hola, {{1}}. Hemos cambiado tu cita en {{2}}: ahora es el {{3}} a las {{4}}. Si no te viene bien, responde y te buscamos otra hora.</blockquote>
<p><strong>6. Cita cancelada por la clínica</strong></p>
<blockquote>Hola, {{1}}. Sentimos tener que cancelar tu cita del {{2}} en {{3}} por {{4}}. Responde a este mensaje y te damos la primera hora disponible.</blockquote>
<p><strong>7. Cancelación confirmada</strong></p>
<blockquote>Hecho, {{1}}: hemos cancelado tu cita del {{2}}. Cuando quieras volver a pedir cita, escríbenos por aquí.</blockquote>

<h2 id="lista-espera">Lista de espera (utilidad)</h2>
<p><strong>8. Horario libre</strong></p>
<blockquote>Hola, {{1}}. Se ha liberado un horario en {{2}} el {{3}} a las {{4}}. Estabas en la lista de espera: ¿lo quieres? Responde SÍ y te lo reservamos.</blockquote>
<p><strong>9. Horario ya ocupado</strong></p>
<blockquote>{{1}}, ese horario ya lo ha reservado otra persona. Sigues en la lista de espera y te avisaremos del siguiente.</blockquote>
<p>Cómo organizar la lista para que funcione: <a href="/blog/lista-de-espera-clinica-rellenar-huecos">rellenar los huecos de las cancelaciones</a>.</p>

<p>¿Buscas el saludo automático para quien escribe por primera vez? Está en <a href="/blog/mensaje-de-bienvenida-whatsapp-business-clinica">mensajes de bienvenida para clínicas</a>.</p>

<h2 id="primera-visita">Primera visita y después de la cita (utilidad)</h2>
<p><strong>10. Instrucciones de primera visita</strong></p>
<blockquote>Hola, {{1}}. Para tu primera visita en {{2}} el {{3}}, trae tu documento de identidad y, si tienes, informes anteriores. Llega 10 minutos antes para completar la ficha.</blockquote>
<p><strong>11. Paciente que no vino</strong></p>
<blockquote>Hola, {{1}}. Hoy te esperábamos a las {{2}} en {{3}}. Si quieres una nueva cita, responde a este mensaje y te buscamos hora.</blockquote>
<p><strong>12. Próxima sesión de un tratamiento</strong></p>
<blockquote>{{1}}, te queda pendiente la siguiente sesión en {{2}}. ¿Te reservamos el {{3}} a las {{4}}? Responde SÍ o dinos qué día te viene mejor.</blockquote>

<h2 id="marketing">Reactivación y campañas (marketing: solo con consentimiento)</h2>
<p><strong>13. Revisión periódica</strong></p>
<blockquote>Hola, {{1}}. Hace {{2}} meses de tu última revisión en {{3}}. ¿Quieres que te busquemos hora? Si prefieres no recibir estos mensajes, responde BAJA.</blockquote>
<p><strong>14. Nueva disponibilidad</strong></p>
<blockquote>Hola, {{1}}. {{2}} abre agenda los sábados por la mañana desde el {{3}}. Si te viene mejor, responde y te reservamos. Para no recibir avisos, responde BAJA.</blockquote>
<p><strong>15. Valoración tras la visita</strong></p>
<blockquote>Gracias por venir a {{1}}, {{2}}. ¿Nos dejas tu opinión? {{3}}. Para no recibir estos mensajes, responde BAJA.</blockquote>
<p>Estas tres necesitan que el paciente haya aceptado recibir comunicaciones comerciales y una forma sencilla de darse de baja. El detalle legal por país está en <a href="/blog/whatsapp-pacientes-proteccion-datos">WhatsApp y protección de datos de pacientes</a>.</p>

<h2 id="aprobacion">Cómo se aprueban</h2>
<p>Las plantillas se envían a Meta desde tu herramienta y suelen aprobarse en minutos u horas. Los rechazos más frecuentes son por variables al principio o al final del texto, por mezclar promoción en una plantilla de utilidad o por pedir datos sensibles. Lo que cuesta cada categoría por país está en <a href="/blog/cuanto-cuesta-whatsapp-api-clinica">cuánto cuesta WhatsApp para una clínica</a>.</p>
<p>Con IAEVA no tienes que escribirlas ni programarlas: el asistente envía los recordatorios y gestiona las respuestas, y si alguien cancela avisa a la lista de espera.</p>
`,
  faqs: [
    {
      q: '¿Cómo se escribe un recordatorio de turno por WhatsApp?',
      a: 'Igual que un recordatorio de cita, con la palabra «turno» y, en Argentina, con voseo: «Hola {{1}}, te recordamos tu turno con {{2}} el {{3}} a las {{4}}. ¿Confirmás? Respondé SÍ o CAMBIAR.» Es una plantilla de utilidad.',
    },
    {
      q: '¿Cuánto tiempo antes de la cita conviene enviar el recordatorio?',
      a: 'La revisión sistemática de Hasvold y Wootton (2011) no encontró diferencias entre recordar el día antes o la semana antes. Lo práctico es enviarlo con tiempo para que, si el paciente cancela, el hueco pueda ofrecerse a otra persona.',
    },
    {
      q: '¿Puedo poner el tratamiento en el recordatorio?',
      a: 'Mejor no. Es un dato de salud y no hace falta para recordar la cita. Basta con la clínica, el profesional, el día y la hora.',
    },
    {
      q: '¿Por qué Meta rechaza mi plantilla?',
      a: 'Lo más habitual es que empiece o acabe con una variable, que tenga tono promocional en una plantilla de utilidad, o que tenga errores de formato en las variables.',
    },
  ],
  sources: [
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
    { label: 'Meta: plantillas de mensajes de WhatsApp', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview' },
  ],
};
