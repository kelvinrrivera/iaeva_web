import type { Post } from '../types';

export const post: Post = {
  slug: 'precios-kommo',
  title: 'Precios de Kommo en 2026: planes, coste real por equipo y límites',
  description:
    'Kommo cuesta 20, 30 o 45 USD por usuario al mes, con un pago mínimo de seis meses. Calculamos lo que paga cada equipo y qué incluye cada plan de WhatsApp e IA.',
  date: '2026-12-25',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Guías',
  tags: ['Kommo', 'precios Kommo', 'CRM WhatsApp', 'Kommo CRM'],
  coverImage: '/images/blog/covers/precios-kommo.webp',
  readingTime: '7 min de lectura',
  summary: [
    'Kommo tiene tres planes con precio público: Básico (20 USD), Avanzado (30 USD) y Pro (45 USD), por usuario y mes. El plan Empresarial se cotiza a medida.',
    'No se puede pagar mes a mes. El mínimo son seis meses por adelantado, así que un equipo de tres personas paga de 360 a 810 USD de una vez.',
    'Todos los usuarios de una cuenta tienen que estar en el mismo plan.',
    'Los agentes de IA empiezan en Avanzado, y la reserva de citas, en Pro.',
  ],
  html: `
<p><em>Nota de transparencia: este artículo lo publica IAEVA, que vende un asistente de WhatsApp para clínicas y compite en parte con Kommo. Los datos salen de la página de precios de Kommo, consultada el 25 de diciembre de 2026.</em></p>

<h2 id="planes">Cuánto cuesta Kommo: planes y precios</h2>
<table>
  <thead><tr><th>Plan</th><th>Por usuario al mes</th><th>Por usuario cada 6 meses</th><th>Leads por usuario</th></tr></thead>
  <tbody>
    <tr><td>Básico</td><td>20 USD</td><td>120 USD</td><td>2.500</td></tr>
    <tr><td>Avanzado</td><td>30 USD</td><td>180 USD</td><td>5.000</td></tr>
    <tr><td>Pro</td><td>45 USD</td><td>270 USD</td><td>10.000</td></tr>
    <tr><td>Empresarial</td><td>A medida</td><td>A medida</td><td>A medida</td></tr>
  </tbody>
</table>
<p>Kommo solo factura en dólares, aunque dice que algunos socios oficiales lo revenden en moneda local. Si pagas con una tarjeta en pesos o en euros, suma el cambio de tu banco.</p>

<h2 id="por-equipo">Lo que paga de verdad tu equipo</h2>
<p>El precio anunciado es por usuario y por mes, pero el primer pago es de seis meses y de todo el equipo. Hemos hecho la cuenta:</p>
<table>
  <thead><tr><th>Usuarios</th><th>Básico, 6 meses</th><th>Avanzado, 6 meses</th><th>Pro, 6 meses</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>120 USD</td><td>180 USD</td><td>270 USD</td></tr>
    <tr><td>2</td><td>240 USD</td><td>360 USD</td><td>540 USD</td></tr>
    <tr><td>3</td><td>360 USD</td><td>540 USD</td><td>810 USD</td></tr>
    <tr><td>5</td><td>600 USD</td><td>900 USD</td><td>1.350 USD</td></tr>
    <tr><td>10</td><td>1.200 USD</td><td>1.800 USD</td><td>2.700 USD</td></tr>
  </tbody>
</table>
<p>También se puede contratar por 9 meses, 1 año o 2 años. Como todos los usuarios deben tener el mismo plan, no puedes poner a una persona en Pro y al resto en Básico.</p>

<h2 id="que-incluye">Qué incluye cada plan</h2>
<table>
  <thead><tr><th></th><th>Básico</th><th>Avanzado</th><th>Pro</th></tr></thead>
  <tbody>
    <tr><td>Bandeja única de mensajes y embudos</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
    <tr><td>Números de WhatsApp</td><td>1</td><td>3</td><td>Ilimitados</td></tr>
    <tr><td>Bots sin código y difusiones</td><td>No</td><td>Sí</td><td>Sí</td></tr>
    <tr><td>Agentes de IA</td><td>No</td><td>Hasta 3</td><td>Hasta 50</td></tr>
    <tr><td>Créditos de IA por usuario al mes</td><td>750</td><td>1.250</td><td>2.250</td></tr>
    <tr><td>Página de reservas y citas con IA</td><td>No</td><td>No</td><td>Sí</td></tr>
  </tbody>
</table>
<p>En Básico, cada usuario adicional añade un canal. En Avanzado también, cuando superas los incluidos.</p>
<p>La IA de Básico ayuda a tu equipo: sugiere respuestas, resume y corrige textos. Para que la IA conteste sola a los clientes necesitas Avanzado, y para que además dé citas, Pro.</p>

<h2 id="extras">Costes que no salen en el precio</h2>
<ul>
  <li><strong>Los mensajes de WhatsApp.</strong> Meta cobra las plantillas que envías, según el país. Están explicadas en <a href="/blog/whatsapp-business-api">qué es y cuánto cuesta la API de WhatsApp</a>.</li>
  <li><strong>Más créditos de IA.</strong> Los que no gastas no pasan al mes siguiente. Si se acaban, puedes comprar un paquete, añadir usuarios o subir de plan.</li>
  <li><strong>Integraciones de terceros</strong> que tengan su propia cuota.</li>
  <li><strong>La puesta en marcha.</strong> Diseñar embudos y bots lleva horas de tu equipo, o el presupuesto de un socio de Kommo.</li>
</ul>

<h2 id="prueba">Prueba gratis y cancelación</h2>
<p>Kommo ofrece 14 días de prueba con todas las funciones y sin tarjeta. El único límite que indica es de 10 GB para archivos. No hay un plan gratuito permanente en su página de precios.</p>
<p>Puedes cancelar cuando quieras, pero la cancelación se aplica al final del periodo pagado. Aprovecha los 14 días para probar con conversaciones reales, porque después pagas medio año.</p>

<h2 id="que-plan">Qué plan elegir</h2>
<ul>
  <li><strong>Básico</strong>, si solo quieres reunir WhatsApp e Instagram en una bandeja y no perder contactos.</li>
  <li><strong>Avanzado</strong>, si quieres respuestas automáticas o enviar difusiones.</li>
  <li><strong>Pro</strong>, si das citas o llevas varios equipos o sucursales. Es el que Kommo señala como más popular.</li>
</ul>

<h2 id="clinicas">¿Sirve Kommo para una clínica?</h2>
<p>Sirve para la parte comercial: responder a quien pregunta por un tratamiento, seguir presupuestos y saber de qué anuncio llegó cada persona. Suele encajar en estética, implantes u otros tratamientos que se deciden en varias conversaciones.</p>
<p>No es un programa clínico. No tiene historia clínica ni odontograma, así que necesitarás otro para eso. Tampoco conviene guardar en él datos de salud sin revisar antes el contrato de tratamiento de datos.</p>
<table>
  <thead><tr><th>Si buscas</th><th>Mira</th></tr></thead>
  <tbody>
    <tr><td>Un embudo de ventas por chat</td><td>Kommo</td></tr>
    <tr><td>Comparar varios CRM</td><td><a href="/blog/crm-para-clinicas">CRM para clínicas</a></td></tr>
    <tr><td>Agenda, ficha y cobros</td><td><a href="/blog/precios-agendapro-doctoralia-dentalink-kommo">AgendaPro y otras opciones</a></td></tr>
    <tr><td>Que alguien conteste WhatsApp y dé citas</td><td>Un asistente como IAEVA</td></tr>
  </tbody>
</table>
<p>IAEVA, nuestro programa, está hecho solo para clínicas: da y cambia citas por WhatsApp, envía recordatorios y avisa a una persona cuando hace falta. Cuesta 39, 79 o 149 USD al mes por clínica, no por usuario, más los mensajes de Meta, y se paga mes a mes si quieres. A cambio, no tiene embudos de venta ni atiende Instagram.</p>
`,
  faqs: [
    { q: '¿Cuánto cuesta Kommo al mes?', a: 'Básico cuesta 20 USD, Avanzado 30 USD y Pro 45 USD por usuario al mes. El mínimo es de seis meses por adelantado: 120, 180 o 270 USD por usuario.' },
    { q: '¿Kommo tiene plan gratis?', a: 'No aparece un plan gratuito en su página de precios. Hay una prueba de 14 días con todas las funciones y sin tarjeta.' },
    { q: '¿Se puede pagar Kommo mes a mes?', a: 'No. La página de Kommo indica que el pago mensual no está disponible y que el periodo mínimo es de seis meses.' },
    { q: '¿Los mensajes de WhatsApp están incluidos en el precio de Kommo?', a: 'La cuota paga el programa. Las plantillas de WhatsApp las cobra Meta aparte, según el país del destinatario y el tipo de mensaje.' },
    { q: '¿Qué plan de Kommo permite reservar citas?', a: 'El plan Pro, de 45 USD por usuario al mes. Incluye la página de reservas y la programación de citas con IA.' },
  ],
  sources: [
    { label: 'Kommo: precios y comparación de planes', url: 'https://www.kommo.com/es/precios/comparar-planes/' },
    { label: 'Kommo para el sector salud', url: 'https://www.kommo.com/es/industrias/salud/' },
  ],
};
