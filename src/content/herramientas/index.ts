/**
 * Herramientas gratuitas para clínicas (2026-12-25).
 *
 * De aquí salen la página de cada una, el índice /herramientas, sus datos estructurados, el
 * sitemap y `llms.txt`. Añadir una = una entrada aquí y, si no es un documento de
 * `documentos.ts`, su componente en `pages/herramientas/slug.tsx`.
 *
 * Mismas reglas que el blog: ninguna cifra sin fuente y nada que IAEVA no haga.
 */
import type { Faq, Source } from '../blog/types';
import { LEYES } from './documentos';

export interface Herramienta {
  slug: string;
  /** Nombre corto, para menús y enlaces. */
  nombre: string;
  grupo: 'Clínica dental' | 'Consentimientos' | 'Historias clínicas' | 'Citas y WhatsApp';
  title: string;
  h1: string;
  description: string;
  intro: string;
  html: string;
  faqs: Faq[];
  sources: Source[];
  relacionadas: string[];
  updated: string;
}

const REVISAR = '<p>Es un modelo orientativo. Adáptalo a tu caso y revísalo con tu colegio profesional o tu asesoría antes de usarlo.</p>';

const LEYES_CONSENTIMIENTO = `
<h2 id="ley">Qué pide la ley en cada país</h2>
<table>
  <thead><tr><th>País</th><th>Norma</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td>España</td><td>Ley 41/2002, arts. 8 y 10</td><td>Verbal como regla general. Por escrito en cirugía, procedimientos invasores y los que suponen riesgos relevantes para la salud. Hay que informar de consecuencias, riesgos personales, riesgos probables y contraindicaciones.</td></tr>
    <tr><td>México</td><td>NOM-004-SSA3-2012, numeral 10.1</td><td>Establecimiento, título, lugar y fecha, acto autorizado, riesgos y beneficios, autorización para atender urgencias, y nombres y firmas.</td></tr>
    <tr><td>Colombia</td><td>Ley 23 de 1981, art. 15</td><td>El profesional pide el consentimiento y explica antes las consecuencias del tratamiento.</td></tr>
    <tr><td>Argentina</td><td>Ley 26.529, arts. 5 a 10</td><td>Verbal, salvo internación, cirugía, procedimientos invasivos o con riesgos, que van por escrito y firmados.</td></tr>
  </tbody>
</table>`;

const CONSERVAR = `
<h2 id="conservar">Cuánto tiempo hay que guardarla</h2>
<ul>
  <li><strong>España:</strong> como mínimo cinco años desde el alta de cada proceso asistencial (Ley 41/2002, art. 17). Algunas comunidades autónomas piden más.</li>
  <li><strong>México:</strong> como mínimo 5 años desde el último acto médico (NOM-004-SSA3-2012, numeral 5.4).</li>
  <li><strong>Argentina:</strong> como mínimo 10 años desde la última actuación registrada (Ley 26.529, art. 18).</li>
</ul>
<p>En Colombia, la Resolución 1995 de 1999 regula cómo se lleva y se custodia; consulta el plazo vigente con tu secretaría de salud.</p>`;

const FAQ_DATOS: Faq = {
  q: '¿Se guardan los datos del paciente que escribo aquí?',
  a: 'No. El documento se crea en tu navegador: no se envía a ningún servidor ni se guarda. Imprímelo o descárgalo antes de cerrar la página.',
};

export const HERRAMIENTAS: Herramienta[] = [
  {
    slug: 'odontograma',
    nombre: 'Odontograma online',
    grupo: 'Clínica dental',
    title: 'Odontograma online gratis para rellenar e imprimir',
    h1: 'Odontograma online para rellenar e imprimir',
    description: 'Odontograma interactivo para adulto, infantil y mixto, con numeración FDI, Universal y Palmer. Márcalo, imprímelo en PDF o descárgalo en blanco, sin registro.',
    intro: 'Marca caries, restauraciones, coronas o ausencias en cada diente, y el resumen se escribe solo. Gratis y sin registro.',
    html: `
<h2 id="que-es">Qué es un odontograma</h2>
<p>Un odontograma es el dibujo de la boca del paciente en el que se anota el estado de cada diente y lo que se le ha hecho. Permite ver de un vistazo qué hay que tratar, comparar visitas y explicarle el plan al paciente.</p>
<p>Se mira de frente: <strong>la derecha del paciente queda a la izquierda del dibujo</strong>. Cada diente se representa con un cuadrado dividido en cinco caras.</p>

<h2 id="como-se-llena">Cómo se llena un odontograma paso a paso</h2>
<ol>
  <li>Elige la dentición: adulto (32 dientes), infantil (20) o mixta, si conviven dientes de leche y permanentes.</li>
  <li>Comprueba la numeración que usa tu clínica. En España y Latinoamérica lo habitual es la FDI.</li>
  <li>Empieza por el cuadrante superior derecho del paciente y avanza en el sentido de las agujas del reloj, para no saltarte ningún diente.</li>
  <li>Marca primero los dientes ausentes y los implantes.</li>
  <li>Revisa las cinco caras de cada diente y marca la que corresponda.</li>
  <li>Anota en observaciones lo que el dibujo no recoge: movilidad, sensibilidad o radiografías pendientes.</li>
  <li>Pon fecha y nombre. El primero es el odontograma inicial y no se modifica: los cambios van en el de seguimiento.</li>
</ol>

<h2 id="caras">Las cinco caras del diente</h2>
<table>
  <thead><tr><th>Cara</th><th>Dónde está</th></tr></thead>
  <tbody>
    <tr><td>Vestibular</td><td>Hacia el labio o la mejilla</td></tr>
    <tr><td>Palatina o lingual</td><td>Hacia el paladar en los dientes de arriba; hacia la lengua en los de abajo</td></tr>
    <tr><td>Mesial</td><td>La más cercana a la línea media</td></tr>
    <tr><td>Distal</td><td>La más alejada de la línea media</td></tr>
    <tr><td>Oclusal o incisal</td><td>La que mastica en molares y premolares; el borde que corta en incisivos y caninos</td></tr>
  </tbody>
</table>

<h2 id="colores">Colores y símbolos del odontograma</h2>
<table>
  <thead><tr><th>Marca</th><th>Significado en esta herramienta</th></tr></thead>
  <tbody>
    <tr><td>Rojo</td><td>Por tratar: caries, fractura o extracción indicada</td></tr>
    <tr><td>Azul</td><td>Ya tratado: restauración, corona, endodoncia o implante; también el diente ausente</td></tr>
    <tr><td>Verde</td><td>Sellante</td></tr>
    <tr><td>Aspa sobre el diente</td><td>Ausente (azul) o extracción indicada (roja)</td></tr>
    <tr><td>Círculo</td><td>Corona</td></tr>
    <tr><td>Línea vertical</td><td>Endodoncia</td></tr>
  </tbody>
</table>
<p>Rojo para lo pendiente y azul para lo hecho es la convención más extendida, pero no es universal. Perú, por ejemplo, tiene una norma propia de odontograma. Usa la de tu país o tu universidad si es distinta.</p>

<h2 id="numeracion">Numeración FDI, Universal y Palmer</h2>
<table>
  <thead><tr><th>Sistema</th><th>Cómo funciona</th><th>Primer molar superior derecho</th></tr></thead>
  <tbody>
    <tr><td>FDI (dos dígitos)</td><td>El primer número es el cuadrante (1 a 4 en adultos, 5 a 8 en dientes de leche) y el segundo, el diente contado desde el centro</td><td>16</td></tr>
    <tr><td>Universal (EE. UU.)</td><td>Del 1 al 32 en adultos y de la A a la T en dientes de leche</td><td>3</td></tr>
    <tr><td>Palmer o Zsigmondy</td><td>Número del 1 al 8 con un ángulo que señala el cuadrante</td><td>6┘</td></tr>
  </tbody>
</table>

<h2 id="obligatorio">¿Es obligatorio?</h2>
<p>En México, sí: la NOM-013-SSA2-2015 pide un odontograma inicial con la nomenclatura de la Federación Dental Internacional y otro de seguimiento donde se anota el tratamiento de cada cita (numerales 9.2.2.8 y 9.2.2.9). En otros países forma parte de la historia clínica odontológica. Puedes completarla con nuestra <a href="/herramientas/historia-clinica-odontologica">plantilla de historia clínica odontológica</a>.</p>
`,
    faqs: [
      { q: '¿Para qué sirve un odontograma?', a: 'Para registrar el estado de cada diente y los tratamientos hechos, seguir su evolución entre visitas y explicar el plan de tratamiento al paciente. Forma parte de la historia clínica odontológica.' },
      { q: '¿Cuántos dientes tiene un odontograma infantil?', a: 'Veinte: los dientes de leche, numerados del 51 al 85 en el sistema FDI. Si el niño ya tiene dientes permanentes, usa el odontograma mixto.' },
      { q: '¿Qué significan el rojo y el azul en un odontograma?', a: 'En la convención más extendida, el rojo marca lo que está por tratar, como una caries, y el azul lo que ya está tratado, como una restauración. Algunos países y universidades usan otra.' },
      { q: '¿Puedo descargar el odontograma en PDF o en blanco?', a: 'Sí. «Imprimir o guardar PDF» incluye lo que has marcado, e «Imprimir en blanco» deja el dibujo vacío para rellenarlo a mano. En el diálogo de impresión, elige «Guardar como PDF».' },
      { ...FAQ_DATOS, q: '¿Se guardan los datos del paciente?' },
    ],
    sources: [LEYES.MX13],
    relacionadas: ['historia-clinica-odontologica', 'presupuesto-dental', 'consentimiento-informado-odontologia'],
    updated: '2026-12-25',
  },
  {
    slug: 'presupuesto-dental',
    nombre: 'Presupuesto dental',
    grupo: 'Clínica dental',
    title: 'Presupuesto dental: formato gratis en Word y PDF',
    h1: 'Presupuesto dental: rellénalo y descárgalo',
    description: 'Haz un presupuesto dental con tratamientos, piezas, descuento y total calculado. Descárgalo en Word o PDF, con tu moneda y sin registro.',
    intro: 'Añade los tratamientos y el total se calcula solo. Descárgalo en Word o PDF con la firma de aceptación.',
    html: `
<h2 id="que-incluye">Qué debe incluir un presupuesto dental</h2>
<ul>
  <li><strong>Quién y cuándo:</strong> datos de la clínica, del paciente y fecha.</li>
  <li><strong>Cada tratamiento por separado:</strong> con la pieza dental, la cantidad y el precio. «Rehabilitación completa: 3.000» genera desconfianza y llamadas.</li>
  <li><strong>Lo que no está incluido:</strong> radiografías, laboratorio, férulas o revisiones. Dilo en las notas.</li>
  <li><strong>El orden:</strong> qué es urgente y qué puede esperar.</li>
  <li><strong>Validez:</strong> hasta cuándo mantienes el precio.</li>
  <li><strong>Forma de pago:</strong> plazos y anticipo, si los hay.</li>
  <li><strong>Firma de aceptación</strong> de la clínica y del paciente.</li>
</ul>

<h2 id="como-presentarlo">Cómo presentarlo para que se entienda</h2>
<ol>
  <li>Enséñale primero el problema, con la radiografía o el <a href="/herramientas/odontograma">odontograma</a> delante.</li>
  <li>Explica qué pasa si no se trata y qué alternativas hay, incluida la más económica.</li>
  <li>Entrega el presupuesto por escrito y repasa cada línea.</li>
  <li>Acuerda el siguiente paso: una cita o un día para volver a hablar.</li>
</ol>

<h2 id="seguimiento">Qué hacer si el paciente «se lo piensa»</h2>
<p>Muchos presupuestos no se rechazan: se olvidan. Pregunta antes de que se vaya si puedes escribirle y qué día le viene bien. Un mensaje breve suele bastar:</p>
<blockquote>Hola, Ana. Te escribimos de Clínica Norte por el presupuesto que te dimos el martes. ¿Tienes alguna duda? Si quieres empezar, te buscamos cita.</blockquote>
<p>No nombres el tratamiento en el mensaje: es un dato de salud y cualquiera puede ver la pantalla.</p>
`,
    faqs: [
      { q: '¿El presupuesto dental sustituye al consentimiento informado?', a: 'No. El presupuesto recoge el precio y las condiciones; el consentimiento, los riesgos, beneficios y alternativas del tratamiento. Son dos documentos y se firman por separado.' },
      { q: '¿Cuánto tiempo debe ser válido un presupuesto dental?', a: 'Lo decide la clínica. Escribe siempre una fecha límite, por ejemplo 30 días, para no mantener precios antiguos.' },
      { q: '¿Cómo paso el presupuesto a PDF?', a: 'Pulsa «Imprimir o guardar PDF» y, en el diálogo de impresión, elige «Guardar como PDF» como destino.' },
      FAQ_DATOS,
    ],
    sources: [],
    relacionadas: ['odontograma', 'consentimiento-informado-odontologia', 'mensaje-confirmacion-cita'],
    updated: '2026-12-25',
  },
  {
    slug: 'consentimiento-informado',
    nombre: 'Consentimiento informado (general)',
    grupo: 'Consentimientos',
    title: 'Consentimiento informado: ejemplo y formato en Word y PDF',
    h1: 'Consentimiento informado: formato para rellenar',
    description: 'Formato de consentimiento informado para rellenar y descargar en Word o PDF, con la norma de España, México, Colombia y Argentina y un ejemplo completo.',
    intro: 'Rellena el procedimiento, los riesgos y las alternativas, elige tu país y descarga el documento listo para firmar.',
    html: `
<h2 id="que-es">Qué es el consentimiento informado</h2>
<p>Es la aceptación libre de un paciente a que se le haga un procedimiento, después de haber recibido información que entiende. El papel firmado es la prueba, pero no lo sustituye: <strong>lo que cuenta es la conversación previa</strong>, con tiempo para preguntar.</p>

<h2 id="partes">Qué debe contener</h2>
<ol>
  <li>Datos del establecimiento, del profesional y del paciente, con lugar y fecha.</li>
  <li>Nombre del procedimiento y en qué consiste, sin tecnicismos.</li>
  <li>Beneficios esperados.</li>
  <li>Riesgos probables y los propios de ese paciente.</li>
  <li>Alternativas, incluida la de no tratarse.</li>
  <li>Que puede retirar el consentimiento cuando quiera.</li>
  <li>Firmas del paciente o su representante y del profesional.</li>
</ol>
${LEYES_CONSENTIMIENTO}

<h2 id="ejemplo">Ejemplo de consentimiento informado</h2>
<blockquote>
<p><strong>Procedimiento:</strong> infiltración en el hombro derecho.</p>
<p><strong>En qué consiste:</strong> inyectar un medicamento en la articulación para reducir la inflamación y el dolor.</p>
<p><strong>Riesgos probables:</strong> dolor en la zona durante uno o dos días y hematoma. Con poca frecuencia, infección o reacción al medicamento.</p>
<p><strong>Alternativas:</strong> medicación oral, fisioterapia o esperar.</p>
<p>He podido preguntar mis dudas y acepto de forma voluntaria. Sé que puedo cambiar de opinión antes del procedimiento.</p>
</blockquote>
<p>Es un ejemplo inventado, para ver el tono y el nivel de detalle.</p>

<h2 id="errores">Errores frecuentes</h2>
<ul>
  <li>Un único modelo genérico para todo, sin el procedimiento ni los riesgos concretos.</li>
  <li>Darlo a firmar en la sala de espera, sin explicación.</li>
  <li>No dejar copia al paciente ni guardarlo en su historia.</li>
  <li>Texto que el paciente no puede entender.</li>
</ul>
${REVISAR}
`,
    faqs: [
      { q: '¿Cuándo tiene que ser por escrito el consentimiento informado?', a: 'En España y Argentina, en cirugía, procedimientos invasivos y los que suponen riesgos para la salud; en el resto de casos puede ser verbal. En México, la NOM-004-SSA3-2012 detalla qué actos requieren carta de consentimiento.' },
      { q: '¿Quién firma si el paciente es menor?', a: 'Su representante legal, normalmente el padre, la madre o el tutor. La edad a la que un menor puede decidir por sí mismo cambia según el país y el procedimiento.' },
      { q: '¿El paciente puede cambiar de opinión después de firmar?', a: 'Sí. Puede retirar el consentimiento en cualquier momento, y conviene dejarlo por escrito.' },
      FAQ_DATOS,
    ],
    sources: [LEYES.ES, LEYES.MX, LEYES.CO, LEYES.AR],
    relacionadas: ['consentimiento-informado-psicologia', 'consentimiento-informado-odontologia', 'historia-clinica'],
    updated: '2026-12-25',
  },
  {
    slug: 'consentimiento-informado-psicologia',
    nombre: 'Consentimiento informado en psicología',
    grupo: 'Consentimientos',
    title: 'Consentimiento informado en psicología: formato Word y PDF',
    h1: 'Consentimiento informado en psicología',
    description: 'Formato de consentimiento informado para psicólogos: confidencialidad, honorarios, cancelaciones, terapia online y menores. Rellénalo y descárgalo en Word o PDF.',
    intro: 'Con confidencialidad y sus límites, honorarios y aviso de cancelación. Rellénalo y descárgalo en Word o PDF.',
    html: `
<h2 id="para-que">Para qué sirve</h2>
<p>El consentimiento informado en psicología explica al paciente cómo será la atención antes de empezar: qué se va a trabajar, qué queda en secreto y qué no, cuánto cuesta y qué pasa si falta a una sesión. Evita malentendidos y pone por escrito las reglas de la relación terapéutica.</p>

<h2 id="contenido">Qué debe incluir</h2>
<ul>
  <li><strong>Objetivo y enfoque</strong> de la atención, sin prometer resultados.</li>
  <li><strong>Modalidad, duración y frecuencia</strong> de las sesiones.</li>
  <li><strong>Honorarios y cancelaciones:</strong> con cuánta antelación hay que avisar y qué ocurre si no se avisa.</li>
  <li><strong>Confidencialidad y sus límites:</strong> riesgo grave para el paciente u otras personas, u orden judicial.</li>
  <li><strong>Registro de las sesiones:</strong> quién lo custodia y si se graba algo.</li>
  <li><strong>Voluntariedad:</strong> puede terminar cuando quiera.</li>
</ul>

<h2 id="online">Si la terapia es online</h2>
<p>Añade en «Enfoque y técnicas previstas» la plataforma que usas, que ambos estaréis en un lugar privado, qué hacer si se corta la conexión y un teléfono y una dirección por si hay una emergencia durante la sesión.</p>

<h2 id="menores">Si el paciente es menor</h2>
<p>Firma su representante legal. Acuerda desde el principio qué información recibirán los padres: el menor necesita saber qué se contará y qué no. Si los padres están separados, comprueba quién puede autorizar la atención.</p>
${LEYES_CONSENTIMIENTO}
<p>En Colombia, la psicología tiene además su propia norma, la Ley 1090 de 2006, que regula el secreto profesional y la custodia de las historias.</p>

<h2 id="faltas">La cláusula de cancelación, en la práctica</h2>
<p>Una regla de 24 horas solo funciona si el paciente la recuerda a tiempo. Envía el recordatorio antes de que venza el plazo: si pides 24 horas de aviso, recuérdalo 48 horas antes. Puedes escribirlo con el <a href="/herramientas/mensaje-confirmacion-cita">generador de mensajes de cita</a>.</p>
${REVISAR}
`,
    faqs: [
      { q: '¿Es obligatorio el consentimiento informado en psicología?', a: 'El consentimiento siempre es necesario. Que deba constar por escrito depende del país y del tipo de intervención, pero ponerlo por escrito es la práctica recomendable: deja claras la confidencialidad y las condiciones.' },
      { q: '¿Cuáles son los límites de la confidencialidad?', a: 'En general, el riesgo grave para el paciente o para otras personas y las obligaciones legales o judiciales. Deben explicarse antes de empezar, no cuando surge el problema.' },
      { q: '¿Sirve para terapia online?', a: 'Sí. Indica «online» en la modalidad y añade la plataforma, la privacidad del lugar y cómo actuar si hay una emergencia o se corta la conexión.' },
      FAQ_DATOS,
    ],
    sources: [LEYES.ES, LEYES.MX, LEYES.CO1090, LEYES.AR],
    relacionadas: ['historia-clinica-psicologica', 'consentimiento-informado', 'mensaje-confirmacion-cita'],
    updated: '2026-12-25',
  },
  {
    slug: 'consentimiento-informado-odontologia',
    nombre: 'Consentimiento informado odontológico',
    grupo: 'Consentimientos',
    title: 'Consentimiento informado en odontología: formato gratis',
    h1: 'Consentimiento informado en odontología',
    description: 'Consentimiento informado dental para extracción, endodoncia, implante, ortodoncia y blanqueamiento. Elige el tratamiento, adáptalo y descárgalo en Word o PDF.',
    intro: 'Elige el tratamiento y se rellenan riesgos, beneficios y alternativas. Ajústalo a tu paciente y descárgalo.',
    html: `
<h2 id="cuando">Cuándo hace falta en la clínica dental</h2>
<p>Pídelo por escrito en extracciones, cirugía, implantes, endodoncias y cualquier tratamiento invasivo o con riesgos. En ortodoncia y blanqueamiento también conviene: son tratamientos con expectativas estéticas, donde las quejas suelen venir de lo que el paciente esperaba.</p>

<h2 id="tratamientos">Qué explicar en cada tratamiento</h2>
<table>
  <thead><tr><th>Tratamiento</th><th>Lo que no puede faltar</th></tr></thead>
  <tbody>
    <tr><td>Extracción</td><td>Alveolitis, sangrado y alteración de la sensibilidad en muelas del juicio inferiores</td></tr>
    <tr><td>Endodoncia</td><td>Puede fracasar o necesitar otro tratamiento, y el diente suele requerir corona</td></tr>
    <tr><td>Implante</td><td>Puede no integrarse; efecto del tabaco y la diabetes; revisiones de por vida</td></tr>
    <tr><td>Ortodoncia</td><td>Higiene, uso de retenedores y duración aproximada, no garantizada</td></tr>
    <tr><td>Blanqueamiento</td><td>Sensibilidad temporal; no aclara empastes ni coronas; el resultado varía</td></tr>
  </tbody>
</table>
<p>El texto que rellena la herramienta recoge los riesgos habituales. <strong>Los del paciente los añades tú</strong>: anticoagulantes, bifosfonatos, diabetes, alergias, embarazo o tabaco.</p>
${LEYES_CONSENTIMIENTO}

<h2 id="proceso">Cómo hacerlo bien sin alargar la visita</h2>
<ol>
  <li>Explica el tratamiento con el <a href="/herramientas/odontograma">odontograma</a> o la radiografía delante.</li>
  <li>Entrega el documento el día del <a href="/herramientas/presupuesto-dental">presupuesto</a>, no el de la intervención, para que lo lea en casa.</li>
  <li>El día del tratamiento, pregunta si tiene dudas y firmad.</li>
  <li>Dale una copia y guarda la otra en su historia.</li>
</ol>
${REVISAR}
`,
    faqs: [
      { q: '¿Hace falta un consentimiento para cada tratamiento dental?', a: 'Sí, para cada tratamiento que lo requiera. Un consentimiento general firmado en la primera visita no informa de los riesgos de una extracción o un implante concretos.' },
      { q: '¿Quién debe firmar el consentimiento de un menor en el dentista?', a: 'Su padre, madre o tutor legal. Si lo acompaña un abuelo u otra persona, pide la autorización firmada antes de la cita.' },
      { q: '¿Sirve la firma digital?', a: 'Depende del país y del tipo de firma. Lo importante es poder demostrar quién firmó, cuándo y qué texto. Consulta los requisitos de tu país antes de dejar el papel.' },
      FAQ_DATOS,
    ],
    sources: [LEYES.ES, LEYES.MX, LEYES.CO, LEYES.AR],
    relacionadas: ['odontograma', 'historia-clinica-odontologica', 'presupuesto-dental'],
    updated: '2026-12-25',
  },
  {
    slug: 'consentimiento-informado-estetica',
    nombre: 'Consentimiento informado en estética',
    grupo: 'Consentimientos',
    title: 'Consentimiento informado en estética: formato gratis',
    h1: 'Consentimiento informado para tratamientos estéticos',
    description: 'Consentimiento informado para toxina botulínica, relleno de ácido hialurónico, peeling y depilación láser. Elige el tratamiento y descárgalo en Word o PDF.',
    intro: 'Elige el tratamiento y se rellenan riesgos, precauciones y alternativas. Un profesional debe revisarlo antes de usarlo.',
    html: `
<h2 id="antes">Antes de usarlo</h2>
<p><strong>Este modelo necesita la revisión de un profesional sanitario.</strong> Los riesgos salen de fuentes públicas, pero cambian con el producto, la dosis, la zona y la persona. Compáralos con el prospecto o el manual del equipo que usas. Quién puede aplicar cada tratamiento depende también de tu país.</p>

<h2 id="tratamientos">Qué no puede faltar en cada tratamiento</h2>
<table>
  <thead><tr><th>Tratamiento</th><th>Lo que hay que explicar</th><th>Lo que hay que preguntar</th></tr></thead>
  <tbody>
    <tr><td>Toxina botulínica</td><td>Efecto temporal, caída del párpado o la ceja y síntomas que son urgencia: dificultad para tragar, hablar o respirar</td><td>Enfermedades neuromusculares, embarazo, toxina reciente</td></tr>
    <tr><td>Relleno de ácido hialurónico</td><td>Inyección accidental en un vaso: es rara, pero puede dañar la piel o la visión</td><td>Alergias, coagulación, infección en la zona, rellenos previos</td></tr>
    <tr><td>Peeling químico</td><td>Cambios de color, tiempo de recuperación y protección solar</td><td>Herpes labial, isotretinoína, tendencia a cicatrices</td></tr>
    <tr><td>Depilación láser</td><td>Quemaduras, cambios de color y que reduce el vello, no siempre lo elimina</td><td>Bronceado reciente, medicación, tatuajes en la zona</td></tr>
  </tbody>
</table>

<h2 id="urgencias">Cuándo debe pedir ayuda el paciente</h2>
<p>Déjalo por escrito en «Cuidados posteriores», con un teléfono:</p>
<ul>
  <li><strong>Tras un relleno:</strong> dolor intenso, piel blanca o morada, cambios en la visión, debilidad en la cara o dificultad para hablar. Es una urgencia.</li>
  <li><strong>Tras la toxina botulínica:</strong> dificultad para tragar, hablar o respirar, o debilidad en el cuerpo. Es una urgencia, aunque hayan pasado días.</li>
  <li><strong>Tras un peeling o láser:</strong> ampollas, dolor que aumenta, pus o fiebre.</li>
</ul>

<h2 id="expectativas">Por qué importa más en estética</h2>
<p>El tratamiento no es necesario para la salud, así que quien lo pide debe poder comparar con calma el resultado, los riesgos y la opción de no hacer nada. Escribe qué resultado es realista y qué no se puede garantizar.</p>
<p>Las fotos del antes y el después van aparte. Tomarlas para la historia no permite publicarlas: para eso hace falta otro permiso.</p>
${LEYES_CONSENTIMIENTO}
${REVISAR}
`,
    faqs: [
      { q: '¿Hace falta consentimiento informado para el bótox o los rellenos?', a: 'Sí, por escrito. Son procedimientos con inyecciones y riesgos relevantes. Debe identificar el producto, la zona y los riesgos, y firmarse antes del tratamiento.' },
      { q: '¿Sirve un solo consentimiento para todas las sesiones?', a: 'Puede servir para un plan de sesiones iguales si lo dice claramente. Haz uno nuevo si cambian el producto, la zona o la salud del paciente, y confirma antes de cada sesión que nada ha cambiado.' },
      { q: '¿El consentimiento me permite publicar fotos del antes y el después?', a: 'No. Hace falta un permiso aparte que diga qué fotos, dónde y durante cuánto tiempo, y que se pueda retirar. Revisa también las normas de publicidad sanitaria de tu país.' },
      { q: '¿Se puede tratar a un menor?', a: 'Depende del tratamiento y del país, y algunos no lo permiten sin una razón médica. Consulta la norma local antes de dar la cita.' },
      FAQ_DATOS,
    ],
    sources: [
      { label: 'MedlinePlus: inyección de onabotulinumtoxinA', url: 'https://medlineplus.gov/spanish/druginfo/meds/a608013-es.html' },
      { label: 'FDA: rellenos dérmicos (en inglés)', url: 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers' },
      { label: 'American Academy of Dermatology: peeling químico, preguntas frecuentes (en inglés)', url: 'https://www.aad.org/public/cosmetic/younger-looking/chemical-peels-faqs' },
      { label: 'American Academy of Dermatology: cómo prepararse para un peeling (en inglés)', url: 'https://www.aad.org/public/cosmetic/younger-looking/chemical-peels-preparation' },
      { label: 'American Society of Plastic Surgeons: riesgos del peeling químico (en inglés)', url: 'https://www.plasticsurgery.org/cosmetic-procedures/chemical-peel/safety' },
      { label: 'American Academy of Dermatology: depilación láser, preguntas frecuentes (en inglés)', url: 'https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs' },
      LEYES.ES, LEYES.MX, LEYES.CO, LEYES.AR,
    ],
    relacionadas: ['historia-clinica-estetica', 'consentimiento-informado', 'mensaje-confirmacion-cita'],
    updated: '2026-12-25',
  },
  {
    slug: 'historia-clinica',
    nombre: 'Historia clínica (general)',
    grupo: 'Historias clínicas',
    title: 'Historia clínica: formato y ejemplo en Word y PDF',
    h1: 'Historia clínica: formato para rellenar',
    description: 'Formato de historia clínica con antecedentes, exploración, diagnóstico y plan. Rellénalo en línea, descárgalo en Word o PDF o imprímelo en blanco.',
    intro: 'Con todos los apartados, de la identificación al plan de tratamiento. Rellénalo aquí o imprímelo en blanco.',
    html: `
<h2 id="que-es">Qué es una historia clínica</h2>
<p>Es el conjunto de documentos sobre la salud de un paciente y la atención que recibe. Sirve para tratarlo mejor, para que otro profesional pueda continuar y como prueba de lo que se hizo.</p>

<h2 id="partes">Partes de la historia clínica</h2>
<ol>
  <li><strong>Identificación:</strong> quién es el paciente y quién lo atiende.</li>
  <li><strong>Motivo de consulta:</strong> con las palabras del paciente.</li>
  <li><strong>Padecimiento actual:</strong> cuándo empezó, cómo ha evolucionado y qué ha tomado.</li>
  <li><strong>Antecedentes:</strong> familiares, personales, alergias, medicación y hábitos.</li>
  <li><strong>Interrogatorio por aparatos y sistemas.</strong></li>
  <li><strong>Exploración física</strong> y signos vitales.</li>
  <li><strong>Pruebas</strong> de laboratorio, imagen y otras.</li>
  <li><strong>Diagnóstico, pronóstico y tratamiento.</strong></li>
  <li><strong>Notas de evolución</strong> de cada visita.</li>
</ol>
<p>Sigue el orden del numeral 6.1 de la NOM-004-SSA3-2012 mexicana, que coincide en lo esencial con la práctica de otros países.</p>

<h2 id="ejemplo">Ejemplo de historia clínica</h2>
<blockquote>
<p><strong>Motivo de consulta:</strong> «Me duele la rodilla al bajar escaleras».</p>
<p><strong>Padecimiento actual:</strong> dolor en la rodilla izquierda desde hace tres semanas, tras empezar a correr. Empeora al bajar escaleras y mejora con reposo. Ha tomado ibuprofeno con alivio parcial.</p>
<p><strong>Antecedentes:</strong> sin enfermedades conocidas, sin alergias. No fuma.</p>
<p><strong>Exploración:</strong> sin inflamación. Dolor a la presión sobre la rótula. Movilidad completa.</p>
<p><strong>Impresión diagnóstica:</strong> dolor femoropatelar.</p>
<p><strong>Plan:</strong> reducir la carga dos semanas, ejercicios y revisión.</p>
</blockquote>
<p>Es un caso inventado, para mostrar el nivel de detalle.</p>
${CONSERVAR}
${REVISAR}
`,
    faqs: [
      { q: '¿Quién puede ver la historia clínica?', a: 'El paciente y los profesionales que lo atienden. El resto del personal solo accede a lo que necesita para su trabajo: recepción, por ejemplo, no necesita ver el diagnóstico para dar una cita.' },
      { q: '¿Puedo llevar la historia clínica en papel?', a: 'En general sí, si es legible, está fechada, firmada y custodiada. Comprueba si tu país o región exige formato electrónico.' },
      { q: '¿Qué hago si me equivoco al escribirla?', a: 'No borres ni taches hasta hacerlo ilegible. Marca el error, escribe la corrección y añade fecha y firma.' },
      FAQ_DATOS,
    ],
    sources: [LEYES.MX, LEYES.ES, LEYES.CO1995, LEYES.AR],
    relacionadas: ['historia-clinica-odontologica', 'historia-clinica-psicologica', 'historia-clinica-fisioterapia'],
    updated: '2026-12-25',
  },
  {
    slug: 'historia-clinica-psicologica',
    nombre: 'Historia clínica psicológica',
    grupo: 'Historias clínicas',
    title: 'Historia clínica psicológica: formato en Word y PDF',
    h1: 'Historia clínica psicológica: formato para rellenar',
    description: 'Formato de historia clínica psicológica con motivo de consulta, antecedentes, examen mental, riesgo y plan. Rellénalo y descárgalo en Word o PDF.',
    intro: 'Del motivo de consulta al plan de intervención, con examen mental y valoración de riesgo.',
    html: `
<h2 id="partes">Qué lleva una historia clínica psicológica</h2>
<ol>
  <li><strong>Datos personales,</strong> con quién vive y contacto de emergencia.</li>
  <li><strong>Motivo de consulta</strong> en palabras del paciente, y quién lo deriva.</li>
  <li><strong>Problema actual:</strong> inicio, frecuencia, intensidad, desencadenantes y cómo le afecta.</li>
  <li><strong>Antecedentes:</strong> atención previa, medicación, familia, salud y consumo de sustancias.</li>
  <li><strong>Historia personal:</strong> desarrollo, estudios, trabajo y relaciones.</li>
  <li><strong>Examen mental</strong> y valoración de riesgo.</li>
  <li><strong>Pruebas</strong> aplicadas y resultados.</li>
  <li><strong>Formulación del caso,</strong> objetivos y plan.</li>
</ol>

<h2 id="examen-mental">Qué se observa en el examen mental</h2>
<table>
  <thead><tr><th>Área</th><th>Qué describir</th></tr></thead>
  <tbody>
    <tr><td>Aspecto y conducta</td><td>Arreglo personal, contacto visual, inquietud o lentitud</td></tr>
    <tr><td>Orientación, atención y memoria</td><td>Si sabe dónde está y qué día es, y si sigue la conversación</td></tr>
    <tr><td>Lenguaje y pensamiento</td><td>Ritmo, coherencia, ideas repetitivas o extrañas</td></tr>
    <tr><td>Estado de ánimo y afecto</td><td>Lo que dice sentir y lo que se observa</td></tr>
    <tr><td>Percepción</td><td>Si oye o ve cosas que otros no perciben</td></tr>
    <tr><td>Juicio e introspección</td><td>Si reconoce el problema y cómo toma decisiones</td></tr>
  </tbody>
</table>

<h2 id="redactar">Cómo redactarla</h2>
<ul>
  <li><strong>Separa lo que dice el paciente, lo que observas y lo que interpretas.</strong> «Refiere dormir cuatro horas» es distinto de «presenta insomnio».</li>
  <li>Escribe solo lo que sirva para la atención. El paciente puede pedir leerla, y un juez también.</li>
  <li>Evita etiquetas: describe la conducta.</li>
  <li>Si valoras un riesgo, anota qué preguntaste, qué respondió y qué hiciste.</li>
  <li>Guarda aparte los protocolos de las pruebas y tus notas personales, según las normas de tu país.</li>
</ul>
${CONSERVAR}
<p>Antes de empezar, firmad el <a href="/herramientas/consentimiento-informado-psicologia">consentimiento informado de psicología</a>.</p>
${REVISAR}
`,
    faqs: [
      { q: '¿Cuántas sesiones hacen falta para completarla?', a: 'Suele completarse durante las primeras sesiones. No hace falta terminarla en la primera: prioriza el motivo de consulta, los antecedentes relevantes y la valoración de riesgo.' },
      { q: '¿El paciente puede pedir una copia de su historia?', a: 'En general sí, es un derecho reconocido en España, Argentina y otros países. Puede haber límites para proteger datos de terceras personas y las anotaciones subjetivas del profesional.' },
      { q: '¿Sirve para niños y adolescentes?', a: 'Sí, ampliando el apartado de desarrollo con embarazo, hitos, escuela y dinámica familiar, y anotando quién da la información.' },
      FAQ_DATOS,
    ],
    sources: [LEYES.MX, LEYES.ES, LEYES.CO1090, LEYES.CO1995, LEYES.AR],
    relacionadas: ['consentimiento-informado-psicologia', 'historia-clinica', 'mensaje-confirmacion-cita'],
    updated: '2026-12-25',
  },
  {
    slug: 'historia-clinica-odontologica',
    nombre: 'Historia clínica odontológica',
    grupo: 'Historias clínicas',
    title: 'Historia clínica odontológica: formato en Word y PDF',
    h1: 'Historia clínica dental: formato para rellenar',
    description: 'Formato de historia clínica odontológica con antecedentes, alergias, exploración, odontograma y plan de tratamiento. Rellénalo y descárgalo en Word o PDF.',
    intro: 'Con antecedentes médicos y dentales, exploración y plan por fases. Rellénala aquí o imprímela en blanco.',
    html: `
<h2 id="partes">Partes de la historia clínica dental</h2>
<ol>
  <li>Identificación del paciente.</li>
  <li>Motivo de consulta y problema actual.</li>
  <li>Antecedentes médicos, alergias y medicación.</li>
  <li>Antecedentes dentales e higiene.</li>
  <li>Exploración extraoral e intraoral.</li>
  <li><a href="/herramientas/odontograma">Odontograma</a> y periodontograma.</li>
  <li>Radiografías y otras pruebas.</li>
  <li>Diagnóstico, pronóstico y plan de tratamiento.</li>
  <li><a href="/herramientas/consentimiento-informado-odontologia">Consentimientos informados</a> y notas de cada visita.</li>
</ol>

<h2 id="preguntas-clave">Las preguntas que no se pueden saltar</h2>
<table>
  <thead><tr><th>Pregunta</th><th>Por qué importa</th></tr></thead>
  <tbody>
    <tr><td>¿Toma anticoagulantes?</td><td>Riesgo de sangrado en extracciones y cirugía</td></tr>
    <tr><td>¿Toma o ha tomado bifosfonatos u otro tratamiento para los huesos?</td><td>Riesgo de osteonecrosis del maxilar tras una extracción</td></tr>
    <tr><td>¿Alergia a penicilina, anestesia o látex?</td><td>Cambia la medicación y el material</td></tr>
    <tr><td>¿Diabetes o hipertensión? ¿Está controlada?</td><td>Afecta a la cicatrización, la infección y la anestesia</td></tr>
    <tr><td>¿Problemas de corazón o prótesis valvular?</td><td>Puede necesitar profilaxis antibiótica</td></tr>
    <tr><td>¿Embarazo o lactancia?</td><td>Condiciona radiografías y medicación</td></tr>
  </tbody>
</table>
<p>Vuelve a preguntarlas en cada revisión: la medicación cambia, y el paciente rara vez avisa por su cuenta.</p>

<h2 id="mexico">Requisitos en México</h2>
<p>La NOM-013-SSA2-2015 pide, entre otros, exploración de la cavidad bucal, cabeza y cuello, signos vitales, peso y talla, un odontograma inicial y otro de seguimiento. El de seguimiento recoge las condiciones del alta y lo firma el paciente o su representante.</p>
${CONSERVAR}

<h2 id="antes">Gana tiempo antes de la primera visita</h2>
<p>Pide al paciente que venga diez minutos antes, o que traiga su lista de medicamentos y sus informes. Puedes avisarle con el <a href="/herramientas/mensaje-confirmacion-cita">mensaje de confirmación de la cita</a>. No le pidas que envíe datos de salud por el chat.</p>
${REVISAR}
`,
    faqs: [
      { q: '¿Cada cuánto se actualiza la historia clínica dental?', a: 'En cada visita se anota lo realizado. Alergias, enfermedades y medicación conviene revisarlas en cada revisión y antes de cualquier intervención.' },
      { q: '¿El odontograma forma parte de la historia clínica?', a: 'Sí. En México, la NOM-013-SSA2-2015 exige uno inicial y otro de seguimiento.' },
      { q: '¿Puede rellenarla la recepción?', a: 'La recepción puede recoger los datos de identificación. Los antecedentes y la exploración corresponden al profesional.' },
      FAQ_DATOS,
    ],
    sources: [LEYES.MX13, LEYES.MX, LEYES.ES, LEYES.CO1995, LEYES.AR],
    relacionadas: ['odontograma', 'consentimiento-informado-odontologia', 'presupuesto-dental'],
    updated: '2026-12-25',
  },
  {
    slug: 'historia-clinica-fisioterapia',
    nombre: 'Historia clínica de fisioterapia',
    grupo: 'Historias clínicas',
    title: 'Historia clínica de fisioterapia: formato Word y PDF',
    h1: 'Historia clínica de fisioterapia: formato para rellenar',
    description: 'Formato de historia clínica de fisioterapia: dolor, movilidad, fuerza, pruebas específicas, objetivos y evolución. Rellénalo y descárgalo en Word o PDF.',
    intro: 'Con valoración del dolor, movilidad, fuerza, objetivos y evolución por sesiones.',
    html: `
<h2 id="partes">Qué debe incluir la valoración</h2>
<ol>
  <li><strong>Motivo y objetivo del paciente:</strong> qué quiere poder volver a hacer.</li>
  <li><strong>Mecanismo de lesión</strong> y evolución.</li>
  <li><strong>Señales de alarma</strong> y contraindicaciones.</li>
  <li><strong>Dolor:</strong> dónde, cuánto y qué lo cambia.</li>
  <li><strong>Exploración:</strong> inspección, palpación, movilidad, fuerza y exploración neurológica.</li>
  <li><strong>Pruebas específicas</strong> y función.</li>
  <li><strong>Diagnóstico de fisioterapia,</strong> objetivos y plan.</li>
  <li><strong>Evolución</strong> de cada sesión.</li>
</ol>

<h2 id="alarma">Señales de alarma: cuándo derivar</h2>
<p>Deriva al médico, y a urgencias si es de aparición brusca, ante:</p>
<ul>
  <li>pérdida de control de la orina o las heces, o falta de sensibilidad en la zona genital;</li>
  <li>pérdida de fuerza que avanza;</li>
  <li>fiebre, pérdida de peso sin explicación o antecedentes de cáncer con dolor nuevo;</li>
  <li>dolor nocturno que no cede al cambiar de postura;</li>
  <li>traumatismo importante o sospecha de fractura;</li>
  <li>pantorrilla hinchada, caliente y dolorosa, o dolor en el pecho o falta de aire.</li>
</ul>

<h2 id="escalas">Escalas que se usan a menudo</h2>
<table>
  <thead><tr><th>Escala</th><th>Qué mide</th><th>Valores</th></tr></thead>
  <tbody>
    <tr><td>Escala numérica o EVA</td><td>Intensidad del dolor</td><td>0 (sin dolor) a 10 (el peor imaginable)</td></tr>
    <tr><td>Daniels</td><td>Fuerza muscular</td><td>0 (sin contracción) a 5 (normal)</td></tr>
    <tr><td>Goniometría</td><td>Movilidad articular</td><td>Grados, comparando con el otro lado</td></tr>
  </tbody>
</table>
<p>Usa siempre la misma escala y anota la fecha: lo que demuestra el avance es comparar dos medidas iguales.</p>

<h2 id="evolucion">Cómo escribir la evolución</h2>
<p>El formato SOAP ordena cada nota en cuatro líneas:</p>
<ul>
  <li><strong>S, subjetivo:</strong> «Duerme mejor, dolor 4 de 10».</li>
  <li><strong>O, objetivo:</strong> «Flexión de hombro 140°, antes 120°».</li>
  <li><strong>A, análisis:</strong> «Mejora según lo previsto».</li>
  <li><strong>P, plan:</strong> «Añadir trabajo de fuerza y revisar en una semana».</li>
</ul>
${CONSERVAR}
${REVISAR}
`,
    faqs: [
      { q: '¿Un fisioterapeuta debe llevar historia clínica?', a: 'Sí. Como cualquier profesional sanitario, debe registrar la valoración, el tratamiento y la evolución, con los requisitos de su país.' },
      { q: '¿Cuál es la diferencia entre diagnóstico médico y de fisioterapia?', a: 'El médico identifica la enfermedad o lesión. El de fisioterapia describe cómo afecta al movimiento y la función, y es el que orienta el plan de tratamiento.' },
      { q: '¿Cada cuánto conviene volver a valorar?', a: 'Haz una medida breve en cada sesión y una revisión completa a mitad y al final del plan, o antes si no mejora como se esperaba.' },
      FAQ_DATOS,
    ],
    sources: [LEYES.ES, LEYES.MX, LEYES.CO1995, LEYES.AR],
    relacionadas: ['historia-clinica', 'consentimiento-informado', 'mensaje-confirmacion-cita'],
    updated: '2026-12-25',
  },
  {
    slug: 'historia-clinica-estetica',
    nombre: 'Historia clínica de estética',
    grupo: 'Historias clínicas',
    title: 'Historia clínica de medicina estética: Word y PDF gratis',
    h1: 'Historia clínica de medicina estética: formato para rellenar',
    description: 'Ficha de medicina estética con antecedentes, tratamientos previos, fototipo, fotos, plan y registro de cada sesión. Rellénala y descárgala en Word o PDF.',
    intro: 'Con expectativas, tratamientos anteriores, fototipo y registro de producto y lote en cada sesión.',
    html: `
<h2 id="partes">Qué debe incluir</h2>
<ol>
  <li><strong>Motivo y expectativas:</strong> qué le preocupa y qué resultado espera, en sus palabras.</li>
  <li><strong>Antecedentes médicos:</strong> alergias, medicación, coagulación, enfermedades neuromusculares, embarazo.</li>
  <li><strong>Antecedentes estéticos:</strong> qué se ha hecho, dónde, con qué producto y cuándo.</li>
  <li><strong>Exploración</strong> de la piel y la zona, con fototipo y fotografías.</li>
  <li><strong>Valoración y plan,</strong> o la razón para no tratar.</li>
  <li><strong>Registro de cada sesión:</strong> producto, lote, cantidad, puntos e incidencias.</li>
</ol>

<h2 id="preguntas">Preguntas que cambian la decisión</h2>
<table>
  <thead><tr><th>Pregunta</th><th>Por qué importa</th></tr></thead>
  <tbody>
    <tr><td>¿Ha tomado isotretinoína?</td><td>Hay que saberlo antes de un peeling</td></tr>
    <tr><td>¿Le salen calenturas en el labio?</td><td>Un peeling puede reactivar el herpes</td></tr>
    <tr><td>¿Toma anticoagulantes o sangra con facilidad?</td><td>Más riesgo de hematoma con las inyecciones</td></tr>
    <tr><td>¿Ha tomado el sol o rayos UVA hace poco?</td><td>Más riesgo de quemadura y manchas con el láser</td></tr>
    <tr><td>¿Tiene alguna enfermedad de los músculos o los nervios?</td><td>Más riesgo de debilidad con la toxina botulínica</td></tr>
    <tr><td>¿Lleva algún relleno? ¿Cuál?</td><td>Condiciona el producto y la técnica</td></tr>
  </tbody>
</table>

<h2 id="fototipo">Fototipo de Fitzpatrick</h2>
<table>
  <thead><tr><th>Fototipo</th><th>Cómo reacciona al sol</th></tr></thead>
  <tbody>
    <tr><td>I</td><td>Siempre se quema, no se broncea</td></tr>
    <tr><td>II</td><td>Se quema con facilidad, se broncea poco</td></tr>
    <tr><td>III</td><td>A veces se quema, se broncea de forma gradual</td></tr>
    <tr><td>IV</td><td>Se quema poco, se broncea con facilidad</td></tr>
    <tr><td>V</td><td>Rara vez se quema, piel morena</td></tr>
    <tr><td>VI</td><td>Casi nunca se quema, piel muy oscura</td></tr>
  </tbody>
</table>

<h2 id="fotos">Fotografías que sirven para comparar</h2>
<p>Usa la misma luz, distancia, fondo y expresión en cada visita, sin maquillaje. Guárdalas con la historia, no en el teléfono personal, y pide un permiso aparte si quieres publicarlas.</p>
<p>Completa la ficha con el <a href="/herramientas/consentimiento-informado-estetica">consentimiento informado de estética</a>.</p>
${CONSERVAR}
${REVISAR}
`,
    faqs: [
      { q: '¿Un centro de estética debe llevar historia clínica?', a: 'Si presta atención sanitaria, sí, con los requisitos de su país. Un centro que solo hace tratamientos cosméticos puede tener otras obligaciones, pero le conviene registrar alergias, tratamientos y productos.' },
      { q: '¿Por qué hay que anotar el lote del producto?', a: 'Permite saber a quién se le aplicó si el fabricante retira un lote o aparece una reacción.' },
      { q: '¿Qué hago si las expectativas no son realistas?', a: 'Anótalo, explica los límites y no trates si crees que el resultado no va a satisfacer a la persona. Dejar escrito por qué no se trató también forma parte de la historia.' },
      FAQ_DATOS,
    ],
    sources: [
      { label: 'American Academy of Dermatology: cómo prepararse para un peeling (en inglés)', url: 'https://www.aad.org/public/cosmetic/younger-looking/chemical-peels-preparation' },
      { label: 'American Academy of Dermatology: depilación láser, preguntas frecuentes (en inglés)', url: 'https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs' },
      { label: 'FDA: rellenos dérmicos (en inglés)', url: 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers' },
      { label: 'MedlinePlus: inyección de onabotulinumtoxinA', url: 'https://medlineplus.gov/spanish/druginfo/meds/a608013-es.html' },
      LEYES.ES, LEYES.MX, LEYES.CO1995, LEYES.AR,
    ],
    relacionadas: ['consentimiento-informado-estetica', 'historia-clinica', 'mensaje-confirmacion-cita'],
    updated: '2026-12-25',
  },
  {
    slug: 'historia-clinica-oftalmologica',
    nombre: 'Historia clínica oftalmológica',
    grupo: 'Historias clínicas',
    title: 'Historia clínica oftalmológica: formato Word y PDF',
    h1: 'Historia clínica oftalmológica: formato para rellenar',
    description: 'Formato de historia clínica oftalmológica con agudeza visual, refracción, presión intraocular y fondo de ojo por cada ojo. Descárgalo en Word o PDF.',
    intro: 'Con agudeza visual, refracción, segmento anterior, presión y fondo de ojo, separados por ojo.',
    html: `
<h2 id="partes">Qué debe incluir</h2>
<ol>
  <li><strong>Motivo de consulta</strong> y qué ojo está afectado.</li>
  <li><strong>Antecedentes</strong> oculares, generales y familiares, y uso de gafas o lentillas.</li>
  <li><strong>Agudeza visual</strong> de cada ojo, sin corrección y con ella.</li>
  <li><strong>Refracción,</strong> si procede.</li>
  <li><strong>Pupilas, motilidad y campo visual.</strong></li>
  <li><strong>Segmento anterior</strong> con lámpara de hendidura y <strong>presión intraocular.</strong></li>
  <li><strong>Fondo de ojo,</strong> con las pupilas dilatadas cuando haga falta.</li>
  <li><strong>Diagnóstico y plan</strong> por ojo, y cuándo volver.</li>
</ol>

<h2 id="abreviaturas">Abreviaturas habituales</h2>
<table>
  <thead><tr><th>Abreviatura</th><th>Significado</th></tr></thead>
  <tbody>
    <tr><td>OD, OI, AO</td><td>Ojo derecho, ojo izquierdo, ambos ojos</td></tr>
    <tr><td>AV</td><td>Agudeza visual</td></tr>
    <tr><td>sc / cc</td><td>Sin corrección / con corrección</td></tr>
    <tr><td>PIO</td><td>Presión intraocular, en mmHg</td></tr>
    <tr><td>BMC</td><td>Biomicroscopía, con lámpara de hendidura</td></tr>
    <tr><td>FO</td><td>Fondo de ojo</td></tr>
    <tr><td>OCT</td><td>Tomografía de coherencia óptica</td></tr>
  </tbody>
</table>
<p>Escribe siempre el ojo derecho primero y no dejes un ojo en blanco: si es normal, anótalo.</p>

<h2 id="alarma">Señales de alarma: no esperes a la cita</h2>
<p>Necesita atención inmediata quien tenga:</p>
<ul>
  <li>pérdida brusca de visión, total o parcial;</li>
  <li>muchas moscas volantes nuevas o destellos;</li>
  <li>una sombra o cortina que tapa parte de la visión;</li>
  <li>ojo rojo con dolor, visión borrosa o molestia a la luz;</li>
  <li>un golpe fuerte, un cuerpo clavado o un producto químico en el ojo.</li>
</ul>
<p>Recepción debe conocer esta lista: son personas que no pueden esperar al primer horario libre.</p>

<h2 id="dilatacion">Si vas a dilatar</h2>
<p>Las gotas dejan la visión borrosa unas horas. Avisa al dar la cita de que no conviene venir conduciendo y de que traiga gafas de sol. Pregunta por alergias y por glaucoma: en raras ocasiones, las gotas provocan un ataque de glaucoma de ángulo estrecho. Anota el fármaco y la hora.</p>
${CONSERVAR}
${REVISAR}
`,
    faqs: [
      { q: '¿Cómo se anota la agudeza visual?', a: 'Por separado en cada ojo, primero sin corrección y luego con ella, indicando la escala: decimal (1,0), 20/20 o 6/6. Usa siempre la misma para poder comparar visitas.' },
      { q: '¿Qué significan OD y OI?', a: 'Ojo derecho y ojo izquierdo. AO significa ambos ojos.' },
      { q: '¿Se puede conducir después de una dilatación?', a: 'Es mejor que no. La visión puede quedar borrosa unas horas, así que conviene venir con otra persona o en transporte público, y traer gafas de sol.' },
      FAQ_DATOS,
    ],
    sources: [
      { label: 'MedlinePlus: examen oftalmológico estándar', url: 'https://medlineplus.gov/spanish/ency/article/003434.htm' },
      { label: 'American Academy of Ophthalmology: moscas volantes y destellos', url: 'https://www.aao.org/salud-ocular/enfermedades/moscas-volantes' },
      { label: 'MedlinePlus: desprendimiento de retina', url: 'https://medlineplus.gov/spanish/ency/article/001027.htm' },
      { label: 'National Eye Institute: uveítis (en inglés)', url: 'https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/uveitis' },
      LEYES.ES, LEYES.MX, LEYES.CO1995, LEYES.AR,
    ],
    relacionadas: ['historia-clinica', 'consentimiento-informado', 'mensaje-confirmacion-cita'],
    updated: '2026-12-25',
  },
  {
    slug: 'mensaje-confirmacion-cita',
    nombre: 'Mensajes para confirmar citas',
    grupo: 'Citas y WhatsApp',
    title: 'Mensaje de confirmación de cita: generador para WhatsApp',
    h1: 'Mensaje para confirmar una cita por WhatsApp',
    description: 'Genera mensajes para confirmar, recordar, cambiar o cancelar una cita médica por WhatsApp, de tú, usted o vos. Cópialos o ábrelos en WhatsApp.',
    intro: 'Elige qué quieres decir y cómo tratas a tus pacientes, y copia el mensaje o ábrelo en WhatsApp.',
    html: `
<h2 id="ejemplos">Ejemplos de mensajes para confirmar una cita</h2>
<p><strong>De tú</strong></p>
<blockquote>Hola, Ana. Te escribimos de Clínica Norte para confirmar tu cita el martes 12 de enero a las 10:30 con Dra. Gil. ¿Nos confirmas que vienes? Responde SÍ para confirmar o CAMBIAR si necesitas otro día.</blockquote>
<p><strong>De usted</strong></p>
<blockquote>Hola, Sr. Ruiz. Le escribimos de Clínica Norte para confirmar su cita el martes 12 de enero a las 10:30. ¿Nos confirma que viene? Responda SÍ para confirmar o CAMBIAR si necesita otro día.</blockquote>
<p><strong>De vos, con «turno»</strong></p>
<blockquote>Hola, Ana. Te escribimos de Clínica Norte para confirmar tu turno el martes 12 de enero a las 10:30. ¿Nos confirmás que venís? Respondé SÍ para confirmar o CAMBIAR si necesitás otro día.</blockquote>

<h2 id="que-lleva">Qué debe llevar el mensaje</h2>
<ul>
  <li><strong>Quién escribe:</strong> el nombre de la clínica, en la primera línea.</li>
  <li><strong>Día de la semana, fecha y hora.</strong> «El martes 12» evita más errores que «el 12».</li>
  <li><strong>Una sola pregunta</strong> y cómo responderla.</li>
  <li><strong>Una salida fácil para cambiar.</strong> Quien puede cambiar la cita avisa; quien no, falta.</li>
</ul>
<p><strong>Lo que no debe llevar:</strong> el tratamiento, el motivo de consulta ni resultados. Son datos de salud y cualquiera puede ver la pantalla del móvil.</p>

<h2 id="cuando">Cuándo enviarlo</h2>
<table>
  <thead><tr><th>Mensaje</th><th>Momento</th></tr></thead>
  <tbody>
    <tr><td>Cita reservada</td><td>Al darla</td></tr>
    <tr><td>Pedir confirmación</td><td>Uno o dos días antes, con tiempo para dar ese horario a otra persona si cancela</td></tr>
    <tr><td>El paciente no vino</td><td>El mismo día, sin reproches</td></tr>
  </tbody>
</table>
<p>Una revisión de estudios publicada en 2011 encontró que los recordatorios por teléfono o SMS reducían las ausencias en un 34 % respecto a la tasa sin recordatorio.</p>

<h2 id="no-contesta">Si el paciente no contesta</h2>
<ol>
  <li>Espera unas horas: mucha gente lee y contesta por la tarde.</li>
  <li>Envía un segundo mensaje, más corto.</li>
  <li>Llama si es una cita larga o difícil de cubrir.</li>
  <li>No canceles sin avisar, salvo que tus normas lo digan y el paciente las conozca.</li>
</ol>
<p>Si envías muchos mensajes cada día, mira las <a href="/blog/plantillas-whatsapp-recordatorio-citas">15 plantillas para la API de WhatsApp</a>, con la categoría que les da Meta.</p>
`,
    faqs: [
      { q: '¿Qué puedo decir para confirmar una cita?', a: 'Di quién eres, el día y la hora, y pide una respuesta sencilla. Por ejemplo: «Hola, Ana. Te escribimos de Clínica Norte para confirmar tu cita el martes 12 a las 10:30. Responde SÍ para confirmar o CAMBIAR si necesitas otro día».' },
      { q: '¿Cómo respondo yo, como paciente, para confirmar una cita?', a: 'Con una frase basta: «Confirmo mi cita del martes 12 a las 10:30, gracias». Si no puedes ir, avisa cuanto antes para que den ese horario a otra persona.' },
      { q: '¿Necesito permiso del paciente para escribirle por WhatsApp?', a: 'Informa al paciente de que usarás WhatsApp para gestionar sus citas y ofrécele otra vía. Para mensajes promocionales necesitas un permiso aparte.' },
      { q: '¿Puedo enviar las confirmaciones de forma automática?', a: 'Sí. Se puede hacer con la API de WhatsApp y una herramienta conectada a tu agenda. IAEVA, por ejemplo, envía el recordatorio, entiende la respuesta y cambia o cancela la cita en la agenda.' },
    ],
    sources: [{ label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' }],
    relacionadas: ['enlace-whatsapp-clinica', 'consentimiento-informado-psicologia', 'presupuesto-dental'],
    updated: '2026-12-25',
  },
  {
    slug: 'enlace-whatsapp-clinica',
    nombre: 'Enlace y QR de WhatsApp',
    grupo: 'Citas y WhatsApp',
    title: 'Crear link de WhatsApp y QR para tu clínica, gratis',
    h1: 'Crea el enlace y el QR de WhatsApp de tu clínica',
    description: 'Crea un link de WhatsApp con mensaje escrito y su código QR para tu clínica. Descarga el QR o imprime un cartel para recepción, gratis y sin registro.',
    intro: 'El paciente pulsa o escanea, y se abre el chat con tu clínica con el mensaje ya escrito.',
    html: `
<h2 id="como">Cómo se crea un link de WhatsApp</h2>
<p>El enlace oficial es <code>https://wa.me/</code> seguido del número completo: prefijo del país y teléfono, sin «+», espacios, guiones ni ceros delante. Para añadir un mensaje se escribe <code>?text=</code> y el texto codificado. La herramienta lo hace por ti.</p>
<table>
  <thead><tr><th>País</th><th>Prefijo</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>España</td><td>34</td><td>wa.me/34600000000</td></tr>
    <tr><td>México</td><td>52</td><td>wa.me/525500000000</td></tr>
    <tr><td>Colombia</td><td>57</td><td>wa.me/573000000000</td></tr>
    <tr><td>Argentina</td><td>54 9</td><td>wa.me/5491100000000</td></tr>
    <tr><td>Chile</td><td>56</td><td>wa.me/56900000000</td></tr>
    <tr><td>Perú</td><td>51</td><td>wa.me/51900000000</td></tr>
    <tr><td>República Dominicana</td><td>1</td><td>wa.me/18090000000</td></tr>
  </tbody>
</table>

<h2 id="donde">Dónde ponerlo para que te pidan cita</h2>
<ul>
  <li><strong>Perfil de Google de la clínica:</strong> es donde te busca quien ya necesita cita.</li>
  <li><strong>Biografía de Instagram</strong> y botón de contacto.</li>
  <li><strong>Web:</strong> un botón visible en el móvil, en todas las páginas.</li>
  <li><strong>Mostrador y puerta:</strong> el cartel con el QR, también para quien pasa con la clínica cerrada.</li>
  <li><strong>Tarjeta de cita y presupuesto:</strong> para cambiar la cita sin llamar.</li>
</ul>

<h2 id="mensaje">Qué mensaje dejar escrito</h2>
<p>Corto y con la intención: «Hola, quiero pedir una cita». Usa un texto distinto en cada sitio, por ejemplo «Hola, os he visto en Instagram y quiero pedir cita». Así sabrás de dónde viene cada paciente sin instalar nada.</p>
<p>No pidas en el mensaje síntomas ni datos de salud.</p>

<h2 id="contestar">El enlace trae mensajes: hay que contestarlos</h2>
<p>Muchos llegarán cuando la recepción está atendiendo la sala o la clínica está cerrada. Antes de poner el cartel, decide quién contesta y en cuánto tiempo, y activa al menos un mensaje de ausencia en WhatsApp Business. Si el volumen crece, compara <a href="/blog/whatsapp-business-app-o-api-clinica">la app de WhatsApp Business y la API</a>.</p>
`,
    faqs: [
      { q: '¿Caduca el código QR?', a: 'No. El QR contiene el enlace directo a tu número, sin intermediarios. Funciona mientras conserves ese número de WhatsApp.' },
      { q: '¿El paciente tiene que guardar mi número?', a: 'No. Al abrir el enlace se inicia el chat directamente, aunque no te tenga en sus contactos.' },
      { q: '¿Funciona con WhatsApp Business?', a: 'Sí. Funciona con WhatsApp, WhatsApp Business y los números conectados a la API.' },
      { q: '¿Guardáis mi número?', a: 'No. El enlace y el QR se crean en tu navegador, y no se envía nada a nuestros servidores.' },
    ],
    sources: [{ label: 'WhatsApp: cómo usar «clic para chatear»', url: 'https://faq.whatsapp.com/5913398998672934' }],
    relacionadas: ['mensaje-confirmacion-cita', 'presupuesto-dental', 'consentimiento-informado'],
    updated: '2026-12-25',
  },
];

export const getHerramienta = (slug?: string) => HERRAMIENTAS.find((h) => h.slug === slug);
