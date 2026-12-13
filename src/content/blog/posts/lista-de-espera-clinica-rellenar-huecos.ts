import type { Post } from '../types';

export const post: Post = {
  slug: 'lista-de-espera-clinica-rellenar-huecos',
  title: 'Lista de espera en la clínica: cómo rellenar los huecos de las cancelaciones',
  description:
    'Cómo montar una lista de espera que funcione: qué datos pedir, en qué orden avisar, cuánto tiempo dar para responder y cómo automatizarlo por WhatsApp.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Gestión Médica',
  tags: ['lista de espera', 'cancelaciones', 'huecos en la agenda', 'gestión de citas'],
  coverImage: '/images/blog/covers/lista-de-espera-clinica-rellenar-huecos.webp',
  readingTime: '7 min de lectura',
  summary: [
    'Una cancelación con antelación solo es una pérdida si nadie ocupa el hueco; una lista de espera convierte cancelaciones en citas.',
    'Para que funcione, cada entrada debe decir qué servicio, con qué profesional y en qué franjas puede venir el paciente.',
    'El aviso tiene que ser inmediato y con un plazo corto para responder; el primero que confirma se queda el hueco.',
    'Por WhatsApp se automatiza por completo: el sistema detecta la cancelación, avisa a los candidatos y reserva al que responde.',
  ],
  html: `
<h2 id="por-que">Por qué la lista de espera de papel no funciona</h2>
<p>Casi todas las clínicas tienen una lista de espera: un cuaderno, una nota en el ordenador o «llámame si se libera algo». El problema es el tiempo. Cuando alguien cancela, recepción tiene que encontrar la lista, mirar quién encaja, llamar a varias personas y esperar respuesta, normalmente mientras atiende a otros pacientes. Si el hueco es para mañana a primera hora, casi nunca da tiempo.</p>

<h2 id="datos">Qué datos guardar de cada paciente en espera</h2>
<ul>
  <li><strong>Servicio</strong> que necesita (y su duración).</li>
  <li><strong>Profesional</strong>, si tiene preferencia o si el servicio lo exige.</li>
  <li><strong>Franjas en las que puede venir</strong>: mañanas, tardes, días concretos, con cuánta antelación necesita que le avisen.</li>
  <li><strong>Fecha en que se apuntó</strong>, para respetar el orden.</li>
  <li><strong>Hasta cuándo</strong> le interesa: una lista con entradas de hace meses genera avisos inútiles.</li>
</ul>

<h2 id="orden">En qué orden avisar</h2>
<p>Hay dos estrategias razonables:</p>
<ol>
  <li><strong>Por orden de llegada</strong>, de uno en uno, con un plazo corto para responder. Es la más justa, pero lenta si el hueco está cerca.</li>
  <li><strong>A varios a la vez</strong>, y el primero que confirma se lo queda. Es la más rápida; a los demás hay que avisarles enseguida de que el hueco ya está ocupado para no generar frustración.</li>
</ol>
<p>Lo práctico es combinar: de uno en uno si el hueco es dentro de varios días, a varios a la vez si es para hoy o mañana.</p>

<h2 id="mensaje">Qué decir en el aviso</h2>
<blockquote>Hola, Laura. Se ha liberado un hueco en Clínica Sonrisa mañana a las 10:30. Estabas en la lista de espera: ¿lo quieres? Responde SÍ y te lo reservamos.</blockquote>
<p>Tienes más textos (incluido el de «ese hueco ya está ocupado») en <a href="/blog/plantillas-whatsapp-recordatorio-citas">plantillas de WhatsApp para clínicas</a>. Este aviso es una comunicación de servicio: el paciente pidió que le avisaran.</p>

<h2 id="recordatorios">La lista de espera necesita recordatorios</h2>
<p>La lista de espera solo recupera los huecos de quien cancela con antelación. El paciente que simplemente no aparece deja un hueco que ya no se puede ocupar. Por eso las dos piezas van juntas: el recordatorio con confirmación hace que el paciente que no puede venir avise antes, y la lista de espera ocupa ese hueco. La evidencia sobre recordatorios está en <a href="/blog/automatizacion-reduce-ausencias-clinicas">cómo la automatización reduce las ausencias</a>.</p>

<h2 id="automatizar">Cómo se automatiza</h2>
<ol>
  <li>El paciente pide una cita y no hay hueco que le encaje: el asistente le ofrece apuntarse a la lista de espera.</li>
  <li>Otro paciente cancela o cambia su cita por WhatsApp.</li>
  <li>El sistema busca en la lista a quien encaja por servicio, profesional y franja.</li>
  <li>Avisa por WhatsApp y reserva al primero que confirma, sin que recepción intervenga.</li>
</ol>
<p>IAEVA incluye la lista de espera en todos sus planes. Para ver cuánto te cuestan hoy los huecos vacíos, usa la <a href="/calculadora-roi">calculadora de ROI</a> o lee <a href="/blog/coste-ausencias-pacientes-calculo">cómo calcular el coste de las ausencias</a>.</p>
`,
  faqs: [
    {
      q: '¿Cuánto tiempo hay que dar al paciente para responder?',
      a: 'Depende de lo cerca que esté el hueco. Para una cita del mismo día, minutos; para una cita dentro de varios días, unas horas. Si no responde, se avisa al siguiente.',
    },
    {
      q: '¿Es legal avisar por WhatsApp a quien está en lista de espera?',
      a: 'Sí, si el paciente pidió que le avisaran. Es una comunicación relacionada con el servicio que solicitó, no publicidad.',
    },
  ],
  sources: [
    { label: 'Dantas LF et al. No-shows in appointment scheduling: a systematic literature review. Health Policy. 2018', url: 'https://doi.org/10.1016/j.healthpol.2018.02.002' },
  ],
};
