import type { Post } from '../types';

export const post: Post = {
  slug: 'whatsapp-pacientes-proteccion-datos',
  title: '¿Puede una clínica usar WhatsApp con sus pacientes? Protección de datos en España y Latinoamérica',
  description:
    'Qué exige la ley para usar WhatsApp con pacientes en España, México, Colombia, Argentina, Chile y República Dominicana: base legal, datos de salud y consentimiento.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Legal',
  tags: ['protección de datos', 'RGPD', 'WhatsApp pacientes', 'LFPDPPP', 'Ley 1581', 'datos de salud'],
  coverImage: '/images/blog/covers/whatsapp-pacientes-proteccion-datos.webp',
  readingTime: '11 min de lectura',
  summary: [
    'Sí, una clínica puede usar WhatsApp para gestionar citas, siempre que lo informe en su aviso de privacidad, use datos mínimos y lo haga con una cuenta de empresa, no con móviles personales.',
    'Los datos de salud son una categoría especial en todos estos países: no deben circular por WhatsApp más allá de lo imprescindible para la cita.',
    'Recordar una cita es parte del servicio; enviar promociones o campañas de reactivación requiere consentimiento previo y una forma fácil de darse de baja.',
    'Si usas un proveedor (un asistente, un CRM), es encargado del tratamiento: necesitas contrato y saber dónde aloja los datos.',
  ],
  html: `
<p><em>Este artículo es informativo y no sustituye el asesoramiento jurídico. Las normas cambian: comprueba la versión vigente en cada país.</em></p>

<h2 id="respuesta-corta">La respuesta corta</h2>
<p>Usar WhatsApp para dar, recordar y cambiar citas es legal en España y en los países de Latinoamérica donde opera IAEVA. Lo que la ley exige no es evitar WhatsApp, sino usarlo con las mismas reglas que cualquier otro tratamiento de datos de pacientes: <strong>base legal, información, datos mínimos, seguridad y proveedores bajo contrato</strong>.</p>

<h2 id="principios">Principios comunes a todos los países</h2>
<ul>
  <li><strong>Informa.</strong> El aviso de privacidad de la clínica debe decir que se usa WhatsApp, para qué y con qué proveedores.</li>
  <li><strong>Datos mínimos.</strong> Nombre, día, hora y clínica. El motivo de consulta, el diagnóstico o los resultados no deben ir por WhatsApp.</li>
  <li><strong>Cuenta de empresa, no móviles personales.</strong> Un WhatsApp en el móvil de una recepcionista mezcla datos de pacientes con su vida privada y se pierde cuando cambia de trabajo.</li>
  <li><strong>Servicio frente a publicidad.</strong> El recordatorio de una cita que el paciente pidió es servicio. Una campaña o un «te toca la revisión» por iniciativa de la clínica es comunicación comercial y necesita consentimiento previo.</li>
  <li><strong>Proveedores con contrato.</strong> El software que gestiona los mensajes trata datos por cuenta de la clínica: es encargado del tratamiento y debe haber un contrato que lo regule.</li>
</ul>

<h2 id="espana">España: RGPD, LOPDGDD y LSSI</h2>
<p>Los datos de salud son una <strong>categoría especial</strong> según el artículo 9 del RGPD. La gestión de citas de un paciente que solicita asistencia tiene base en la propia prestación sanitaria, pero eso no autoriza a usar sus datos para otra cosa. La clínica debe informar (artículo 13 del RGPD), firmar un contrato de encargo con cada proveedor (artículo 28) y controlar las transferencias fuera del Espacio Económico Europeo.</p>
<p>Las comunicaciones comerciales por medios electrónicos, WhatsApp incluido, necesitan consentimiento previo según el artículo 21 de la Ley 34/2002 (LSSI). La autoridad de control es la Agencia Española de Protección de Datos (AEPD).</p>
<p>Si además la clínica usa un asistente con IA, desde el 2 de agosto de 2026 debe avisar al paciente de que habla con una IA (artículo 50 del AI Act). Lo explicamos en <a href="/blog/cumplir-ai-act-2026-clinicas">cómo cumplir el AI Act en una clínica</a>.</p>

<h2 id="mexico">México: nueva LFPDPPP (2025)</h2>
<p>La nueva Ley Federal de Protección de Datos Personales en Posesión de los Particulares se publicó en el Diario Oficial de la Federación el 20 de marzo de 2025. Los datos de salud son <strong>datos sensibles</strong> y su tratamiento requiere consentimiento expreso del titular. La clínica debe poner a disposición su aviso de privacidad antes de tratar los datos y atender los derechos ARCO (acceso, rectificación, cancelación y oposición).</p>

<h2 id="colombia">Colombia: Ley 1581 de 2012</h2>
<p>La Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 exigen <strong>autorización previa, expresa e informada</strong> del titular, y los datos de salud son datos sensibles: el paciente no está obligado a autorizar su tratamiento salvo excepciones legales. La autoridad es la Superintendencia de Industria y Comercio (SIC).</p>

<h2 id="argentina">Argentina: Ley 25.326</h2>
<p>La Ley 25.326 de Protección de los Datos Personales considera los datos de salud como <strong>datos sensibles</strong>. Los establecimientos sanitarios pueden tratarlos respetando el secreto profesional, y la clínica debe informar a sus pacientes y registrar sus bases de datos ante la Agencia de Acceso a la Información Pública (AAIP).</p>

<h2 id="chile">Chile: Ley 19.628 y la reforma de la Ley 21.719</h2>
<p>Hoy rige la Ley 19.628 sobre Protección de la Vida Privada, que trata los datos de salud como <strong>datos sensibles</strong>, junto con la Ley 20.584 de derechos y deberes de los pacientes, que protege la confidencialidad de la ficha clínica. La Ley 21.719 reforma el sistema, eleva las exigencias y crea una Agencia de Protección de Datos Personales; su entrada en vigor tiene un periodo transitorio, así que conviene prepararse ya y verificar la fecha vigente.</p>

<h2 id="republica-dominicana">República Dominicana: Ley 172-13</h2>
<p>La Ley 172-13 de Protección de Datos de Carácter Personal considera los datos de salud como <strong>datos sensibles</strong>, que requieren consentimiento expreso salvo las excepciones que prevé la ley, y obliga a informar al titular sobre la finalidad y los destinatarios de sus datos.</p>

<h2 id="checklist">Lista de comprobación para la clínica</h2>
<ol>
  <li>El aviso de privacidad menciona WhatsApp y el proveedor que lo gestiona.</li>
  <li>WhatsApp se usa con una cuenta de empresa a través de una herramienta, no en móviles personales.</li>
  <li>Los mensajes no incluyen diagnósticos, tratamientos ni resultados.</li>
  <li>Hay contrato de encargo con cada proveedor y sabes dónde aloja los datos.</li>
  <li>Las promociones solo llegan a quien dio su consentimiento, y hay baja con una palabra.</li>
  <li>Si hay un asistente con IA, lo dice desde el primer mensaje.</li>
</ol>

<p>El consentimiento para tratar datos no es lo mismo que el consentimiento para un tratamiento médico. Para este último tienes una <a href="/herramientas/consentimiento-informado">plantilla de consentimiento informado</a>.</p>

<h2 id="iaeva">Cómo está diseñado IAEVA</h2>
<p>IAEVA aloja su base de datos en la Unión Europea (Irlanda), no guarda historia clínica, borra las notas de voz en 24 horas como máximo y solo envía mensajes de reactivación a pacientes que dieron permiso, con la fecha registrada. La clínica es la responsable del tratamiento e IAEVA actúa como encargado. El detalle por país está en <a href="/cumplimiento-normativo">cumplimiento normativo</a>.</p>
`,
  faqs: [
    {
      q: '¿Necesito el consentimiento del paciente para enviarle un recordatorio de cita por WhatsApp?',
      a: 'En general, el recordatorio de una cita que el paciente ha solicitado forma parte del servicio y no requiere un consentimiento comercial, pero debe estar informado en el aviso de privacidad. En México y Colombia, el tratamiento de datos sensibles exige consentimiento o autorización expresa, que suele recogerse al dar de alta al paciente.',
    },
    {
      q: '¿Puedo enviar resultados de pruebas por WhatsApp?',
      a: 'No es recomendable. Son datos de salud y es preferible un canal seguro, como un portal del paciente. Por WhatsApp basta con avisar de que los resultados están disponibles.',
    },
    {
      q: '¿Es un problema que WhatsApp sea de Meta?',
      a: 'Hay que tenerlo en cuenta: Meta presta el servicio de mensajería y puede implicar transferencias internacionales de datos. Por eso conviene informar al paciente, reducir los datos que viajan en los mensajes y usar la API oficial a través de un proveedor con contrato.',
    },
  ],
  sources: [
    { label: 'Reglamento (UE) 2016/679 (RGPD)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
    { label: 'Ley 34/2002 de servicios de la sociedad de la información (LSSI), BOE', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758' },
    { label: 'LFPDPPP 2025, Cámara de Diputados de México', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf' },
    { label: 'Ley 1581 de 2012, Función Pública de Colombia', url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981' },
    { label: 'Ley 25.326, InfoLEG Argentina', url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm' },
    { label: 'Ley 21.719, Biblioteca del Congreso Nacional de Chile', url: 'https://www.bcn.cl/leychile/navegar?idNorma=1209272' },
  ],
};
