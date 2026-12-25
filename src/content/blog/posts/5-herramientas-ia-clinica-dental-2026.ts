import type { Post } from '../types';

export const post: Post = {
  slug: '5-herramientas-ia-clinica-dental-2026',
  title: 'IA para clínicas dentales: comparativa de software y precios en 2026',
  description:
    'Comparamos 10 programas de IA dental en 2026: radiografías, CBCT, notas clínicas, gestión y WhatsApp. Qué hace cada uno, qué cuesta y qué preguntar.',
  date: '2026-01-20',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Odontología',
  tags: ['IA dental', 'clínica dental', 'software dental', 'radiografías con IA', 'odontología digital'],
  coverImage: '/images/blog/dental_ai_tools_futuristic.png',
  readingTime: '10 min de lectura',
  summary: [
    'No hay un programa de IA dental que sea el mejor en todo. Se reparten en cuatro trabajos: leer radiografías, escribir las notas clínicas, gestionar la clínica y atender a los pacientes.',
    'Para radiografías 2D, Align X-ray Insights publica precio: 149 o 179 € al mes. Diagnocat, Allisone, Pearl y dentIA piden contactar. Para CBCT, mira primero Diagnocat.',
    'Para notas clínicas, Heidi tiene un plan gratis y Noa Notes cuesta 30 € + IVA al mes en Doctoralia.',
    'Si usas Gesden o Dentalink, empieza por la IA de tu propio programa: evita pasar datos de un sitio a otro.',
  ],
  html: `
<p><em>Nota de transparencia: este artículo lo publica IAEVA, que vende uno de los programas de la lista, el de atención por WhatsApp. No hemos probado los demás: comparamos lo que publica cada fabricante en su web, consultada el 25 de diciembre de 2026. Donde no hay precio público, lo decimos.</em></p>

<h2 id="comparativa">Comparativa de software de IA dental</h2>
<table>
  <thead><tr><th>Programa</th><th>Para qué sirve</th><th>Precio publicado</th></tr></thead>
  <tbody>
    <tr><td>Diagnocat</td><td>Radiografías 2D y CBCT</td><td>No lo publica</td></tr>
    <tr><td>Align X-ray Insights</td><td>Radiografías 2D</td><td>149 a 179 € al mes</td></tr>
    <tr><td>Allisone</td><td>Radiografías 2D</td><td>No lo publica</td></tr>
    <tr><td>Pearl Second Opinion</td><td>Radiografías 2D; CBCT en otro producto</td><td>No lo publica</td></tr>
    <tr><td>dentIA (Gesden)</td><td>Radiografías 2D dentro de Gesden</td><td>No lo publica</td></tr>
    <tr><td>Dentalink IA</td><td>Gestión, radiografías 2D, notas y WhatsApp</td><td>Solo el de WhatsApp: 50 € o 1.000 MXN al mes</td></tr>
    <tr><td>Clinic Cloud</td><td>Gestión con notas por IA</td><td>29, 49 o 79 € + IVA al mes</td></tr>
    <tr><td>Heidi</td><td>Notas clínicas</td><td>Gratis; de pago, desde 50 € por usuario al mes</td></tr>
    <tr><td>Noa Notes</td><td>Notas clínicas</td><td>30 € + IVA al mes en Doctoralia</td></tr>
    <tr><td>IAEVA</td><td>Citas y recordatorios por WhatsApp</td><td>39, 79 o 149 USD al mes (en España, los mismos importes en euros), más los mensajes de Meta</td></tr>
  </tbody>
</table>

<h2 id="3-radiografias">IA para leer radiografías</h2>
<p>Estos programas marcan en la imagen posibles caries, lesiones periapicales o pérdida ósea para que el odontólogo las revise. El diagnóstico sigue siendo tuyo.</p>
<h3>Align X-ray Insights</h3>
<p>Analiza radiografías 2D y es de la empresa de Invisalign. Es el único de este grupo con tarifas públicas: <strong>Basic, 149 € al mes</strong>, con carga manual de imágenes; <strong>Pro, 179 €</strong>, con carga automática desde el servidor de la clínica; y <strong>159 €</strong> si se integra con un escáner iTero. Ofrece 60 días de prueba, o 90 con iTero.</p>
<h3>Allisone</h3>
<p>Empresa francesa fundada por un dentista. Analiza radiografías, conecta con programas de gestión y de imagen, y tiene además un asistente que transcribe consultas. Anuncia marcado CE como producto sanitario de clase IIa.</p>
<h3>Pearl Second Opinion</h3>
<p>Analiza aletas de mordida, periapicales y panorámicas. Pearl anunció su marcado CE en 2021 y dice integrarse con más de 40 sistemas de imagen y gestión. Pide que la clínica reserve una demostración.</p>
<h3>dentIA, para clínicas con Gesden</h3>
<p>Es el módulo de Infomed para Gesden G5 y Gesden ONE. Analiza periapicales, panorámicas y aletas de mordida, y crea el informe y el presupuesto a partir de los hallazgos que validas. Infomed indica que es producto sanitario según el reglamento europeo desde octubre de 2026.</p>

<h2 id="cbct">IA para analizar CBCT</h2>
<p><strong>Diagnocat</strong> es la opción que más detalla el trabajo en 3D: informe radiológico, segmentación, modelos 3D y planificación de implantes. Según su web, el análisis de un CBCT tarda de 4 a 6 minutos.</p>
<p>No publica el precio, pero sí lo que incluye cada suscripción:</p>
<table>
  <thead><tr><th>Suscripción</th><th>6 meses</th><th>12 meses</th></tr></thead>
  <tbody>
    <tr><td>Especialista</td><td>60 informes 2D y 30 en 3D</td><td>120 informes 2D y 70 en 3D</td></tr>
    <tr><td>2D Lite</td><td>700 informes 2D</td><td>1.500 informes 2D</td></tr>
  </tbody>
</table>
<p>Cuenta antes cuántos CBCT haces al mes, porque los informes que no usas no pasan a la siguiente suscripción. Esos planes tampoco incluyen la conexión con el equipo de rayos X. Diagnocat muestra su certificado CE en su página de información legal.</p>
<p>Pearl también tiene un producto para CBCT, Second Opinion 3D, con autorización en Estados Unidos. Pregunta si está disponible en tu país.</p>

<h2 id="4-documentacion">IA para las notas clínicas</h2>
<p>Escuchan la consulta o tu dictado y redactan la nota. Tú la revisas antes de guardarla.</p>
<ul>
  <li><strong>Heidi:</strong> tiene plantillas dentales y un plan gratis con transcripción ilimitada. Los de pago cuestan 50 € (Transcriptor Plus) o 60 € (Pro) por usuario al mes con pago anual, sin impuestos, y 75 € el de clínicas.</li>
  <li><strong>Noa Notes:</strong> es de Doctoralia y cuesta 30 € + IVA al mes en España, además del plan.</li>
  <li><strong>Dentalink:</strong> incluye notas por voz en todos sus planes, con un número limitado de usos.</li>
  <li><strong>Diagnocat:</strong> tiene un transcriptor que entrega un informe estructurado y una carta para el paciente.</li>
</ul>
<p>Hay más opciones para otras especialidades en <a href="/blog/ia-para-medicos">IA para médicos</a>. Si todavía trabajas en papel, empieza por una <a href="/herramientas/historia-clinica-odontologica">historia clínica odontológica</a> y un <a href="/herramientas/odontograma">odontograma</a> gratis que se rellenan en el navegador.</p>

<h2 id="gestion">Software de gestión dental con IA</h2>
<h3>Dentalink</h3>
<p>Es el programa de la lista que reúne más funciones en un solo sitio. El dictado por voz, el resumen clínico y el simulador de sonrisa entran en todos los planes. El análisis de radiografías, los informes con IA y la atención por WhatsApp se pagan aparte.</p>
<p>No publica <a href="/blog/cuanto-cuesta-dentalink">el precio de sus planes</a>. El módulo de WhatsApp se anuncia a 50 € al mes en España y a 1.000 MXN en México, con hasta 80 conversaciones y para consultas de un solo profesional. En su página de análisis de radiografías no hemos visto ninguna mención al marcado CE: pregúntalo si trabajas en la Unión Europea.</p>
<h3>Clinic Cloud</h3>
<p>Es un programa de gestión para clínicas en general, no solo dentales. Cuesta 29, 49 o 79 € + IVA al mes, y el odontograma aparece en el plan de 79 €. Su página dice que los planes incluyen Noa Notes, pero también lo ofrece a 20 € + IVA por usuario: pide que te aclaren qué entra.</p>

<h2 id="1-asistente">IA para citas y WhatsApp</h2>
<p>Estos asistentes responden a los pacientes, dan y cambian citas y envían recordatorios. Una revisión de 29 estudios encontró que los recordatorios reducen las ausencias un 34 % de media.</p>
<ul>
  <li><strong>Si ya usas Dentalink</strong>, su Contact Center IA trabaja con la misma agenda.</li>
  <li><strong>IAEVA</strong>, nuestro programa, atiende el WhatsApp de la clínica, da citas, recuerda, ofrece las cancelaciones a la lista de espera y pasa a una persona las dudas clínicas y las urgencias. No analiza radiografías ni escribe la historia clínica. Tienes los detalles en <a href="/dental-clinic-assistant">asistente para clínicas dentales</a>.</li>
</ul>
<p>Para comparar otros asistentes, mira la guía de <a href="/blog/chatbot-whatsapp-clinica-dental">chatbots de WhatsApp para clínicas dentales</a>.</p>

<h2 id="por-donde-empezar">Cómo elegir según tu clínica</h2>
<table>
  <thead><tr><th>Si te pasa esto</th><th>Empieza por</th></tr></thead>
  <tbody>
    <tr><td>Pierdes tiempo escribiendo la historia</td><td>Notas con IA: Heidi gratis para probar</td></tr>
    <tr><td>Cuesta que el paciente entienda el tratamiento</td><td>Radiografías 2D, con un periodo de prueba</td></tr>
    <tr><td>Haces implantes o endodoncia con CBCT</td><td>Diagnocat</td></tr>
    <tr><td>Usas Gesden</td><td>dentIA</td></tr>
    <tr><td>Quieres cambiar de programa de gestión</td><td>Dentalink o Clinic Cloud</td></tr>
    <tr><td>No llegas a contestar WhatsApp o faltan pacientes</td><td>Un asistente de citas</td></tr>
  </tbody>
</table>
<p>Pon una sola herramienta, mide un mes antes y un mes después, y decide.</p>

<h2 id="preguntas-proveedor">Qué preguntar antes de contratar</h2>
<ul>
  <li><strong>¿Es producto sanitario en mi país?</strong> Un programa que señala lesiones necesita marcado CE en la Unión Europea. En Latinoamérica, pregunta por el registro de la autoridad sanitaria de tu país.</li>
  <li><strong>¿Se conecta con mi programa de gestión y mi equipo de rayos X?</strong> Pide verlo funcionando con tu versión.</li>
  <li><strong>¿Dónde se guardan los datos?</strong> Son datos de salud: necesitas un contrato de tratamiento de datos.</li>
  <li><strong>¿Cuánto cuesta el año completo?</strong> Suma usuarios, módulos, conexión e impuestos.</li>
  <li><strong>¿Qué pasa si me voy?</strong> Pregunta cómo te llevas los informes y las imágenes.</li>
</ul>
`,
  faqs: [
    {
      q: '¿Cuál es el mejor software de IA para analizar CBCT en una clínica dental?',
      a: 'De los que hemos comparado, Diagnocat es el que más detalla el trabajo con CBCT: informe radiológico, segmentación, modelos 3D y planificación de implantes. No publica el precio. Antes de contratar, pide que analicen un caso tuyo y confirma que está autorizado en tu país.',
    },
    {
      q: '¿Qué IA dental se integra con el software de gestión de la clínica?',
      a: 'Si usas Gesden, dentIA es su módulo propio. Dentalink tiene la IA dentro del programa. Diagnocat, Allisone y Pearl anuncian conexiones con programas de gestión, pero depende del programa y de la versión: pide verlo funcionando con el tuyo.',
    },
    {
      q: '¿Merece la pena la IA dental para una clínica pequeña?',
      a: 'Merece la pena si resuelve un problema que ya tienes. Se puede probar sin gran gasto: Heidi tiene un plan gratis para notas y Align X-ray Insights ofrece 60 días de prueba para radiografías. Mide un mes antes y un mes después.',
    },
    {
      q: '¿Existe una sola plataforma de IA en lugar de varias herramientas dentales?',
      a: 'Dentalink es la que más funciones reúne de esta comparativa: gestión, notas, radiografías 2D y WhatsApp, aunque varias se pagan aparte. Para CBCT hace falta otra herramienta, como Diagnocat.',
    },
    {
      q: '¿La IA puede diagnosticar caries?',
      a: 'Hay sistemas que señalan posibles caries en las radiografías, pero son un apoyo: el diagnóstico corresponde siempre al odontólogo.',
    },
  ],
  sources: [
    { label: 'Diagnocat: suscripciones', url: 'https://diagnocat.com/es/subscribe' },
    { label: 'Diagnocat: información legal y certificados', url: 'https://diagnocat.com/es/legal-info' },
    { label: 'Align X-ray Insights: planes de precios', url: 'https://www.alignxrayinsights.com/es/pricing' },
    { label: 'Allisone: marcado CE de clase IIa', url: 'https://en.allisone.ai/blog/allisone-ai-obtient-son-marquage-ce-en-tant-que-dispositif-medical-classe-iia' },
    { label: 'Pearl: Second Opinion', url: 'https://hellopearl.com/products/second-opinion' },
    { label: 'Pearl: marcado CE en Europa', url: 'https://hellopearl.com/news/pearl-receives-industry-first-regulatory-certification-for-comprehensive-dental-pathology-detection-in-european-markets' },
    { label: 'Infomed: dentIA para Gesden', url: 'https://www.infomedsoftware.com/software/gesden/gesden-one/dentia_gesden_one/' },
    { label: 'Dentalink España: planes', url: 'https://www.softwaredentalink.com/es/planes' },
    { label: 'Dentalink España: Contact Center IA', url: 'https://www.softwaredentalink.com/es/inteligencia-artificial/contact-center' },
    { label: 'Clinic Cloud: tarifas', url: 'https://clinic-cloud.com/tarifas' },
    { label: 'Heidi: tarifas', url: 'https://www.heidihealth.com/es-es/tarifas' },
    { label: 'Doctoralia España: precios (Noa Notes)', url: 'https://pro.doctoralia.es/precios' },
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
    { label: 'Reglamento (UE) 2017/745 sobre productos sanitarios', url: 'https://eur-lex.europa.eu/eli/reg/2017/745/oj' },
  ],
};
