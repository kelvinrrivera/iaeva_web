import type { Post } from '../types';

export const post: Post = {
  slug: 'chatbot-whatsapp-clinica-dental',
  title: 'Chatbot de WhatsApp para clínicas dentales: qué debe hacer y cómo implantarlo',
  description:
    'Qué tareas puede llevar un asistente de WhatsApp en una clínica dental (primeras visitas, revisiones, tratamientos por fases) y dónde debe intervenir una persona.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Odontología',
  tags: ['chatbot clínica dental', 'WhatsApp dental', 'citas dentista', 'recordatorios dentales'],
  coverImage: '/images/blog/covers/chatbot-whatsapp-clinica-dental.webp',
  readingTime: '9 min de lectura',
  summary: [
    'En una clínica dental, el asistente de WhatsApp rinde más en tres cosas: primeras visitas fuera de horario, citas de tratamientos por fases y revisiones periódicas.',
    'Cada profesional (odontología general, ortodoncia, higiene) tiene su agenda y sus duraciones; el asistente tiene que respetarlas.',
    'El presupuesto y el dolor no se resuelven por chat: el asistente da el precio orientativo configurado y pasa a una persona las dudas clínicas y las urgencias.',
    'Los mensajes no deben nombrar el tratamiento: es un dato de salud y no hace falta para recordar la cita.',
  ],
  html: `
<h2 id="por-que-dental">Por qué la clínica dental es un buen caso</h2>
<p>La odontología combina mucho volumen de citas, tratamientos en varias sesiones (endodoncias, implantes, ortodoncia) y revisiones periódicas. Casi todo lo que llega por WhatsApp es administrativo: pedir hueco, cambiarlo, preguntar el precio de una limpieza o la dirección. Es exactamente lo que un asistente puede resolver sin intervención.</p>

<h2 id="tareas">Las tareas que más tiempo ahorran</h2>
<h3>Primeras visitas fuera de horario</h3>
<p>Muchos pacientes nuevos escriben por la noche o el fin de semana. Si nadie contesta, preguntan en otra clínica. El asistente da la primera cita en el momento, con el profesional y la duración correctos, y pide los datos mínimos para la ficha.</p>
<h3>Tratamientos por fases</h3>
<p>Cuando un tratamiento tiene varias sesiones, el asistente puede proponer la siguiente al terminar una, o recordar al paciente que tiene una sesión pendiente. Así se evitan tratamientos a medias, que son ingresos que no llegan y un problema clínico.</p>
<h3>Revisiones e higienes</h3>
<p>Las revisiones periódicas son el ejemplo típico de reactivación. Ojo: un mensaje de «te toca la revisión» enviado por iniciativa de la clínica es comunicación comercial y necesita el consentimiento del paciente. Tienes textos de ejemplo en <a href="/blog/plantillas-whatsapp-recordatorio-citas">plantillas de WhatsApp para clínicas</a>.</p>
<h3>Huecos por cancelación</h3>
<p>Un sillón vacío una hora es dinero perdido. Con una lista de espera, cuando alguien cancela el asistente ofrece el hueco a quien lo había pedido. Lo explicamos en <a href="/blog/lista-de-espera-clinica-rellenar-huecos">cómo rellenar los huecos</a>.</p>

<h2 id="configuracion">Lo que hay que configurar</h2>
<ul>
  <li><strong>Servicios con duración y precio orientativo</strong>: primera visita, limpieza, revisión, urgencia, consulta de ortodoncia…</li>
  <li><strong>Qué profesional hace qué</strong>: no todos los odontólogos hacen todo, y la higienista tiene su agenda.</li>
  <li><strong>Horarios por profesional y gabinete.</strong></li>
  <li><strong>Política de cancelación</strong> y con cuánta antelación se puede cambiar una cita.</li>
  <li><strong>Qué se pasa siempre a una persona</strong>: dolor, inflamación, traumatismos, presupuestos de tratamientos complejos, quejas.</li>
</ul>

<h2 id="limites">Dónde no debe entrar el asistente</h2>
<p>Un paciente que escribe «me duele mucho la muela y tengo la cara hinchada» no necesita un chatbot que valore la gravedad. Necesita que una persona lo vea cuanto antes y, si procede, que se le indique el número de emergencias. Un asistente que decide qué es urgente está haciendo triaje: además del riesgo clínico, eso lo convertiría en un sistema de alto riesgo según el AI Act. Lo correcto es derivar. Más en <a href="/blog/que-puede-hacer-chatbot-clinica">qué puede y qué no puede hacer un chatbot en una clínica</a>.</p>
<p>Con los presupuestos pasa algo parecido: el asistente puede dar el precio de una limpieza o de la primera visita, pero el de un tratamiento depende de la exploración.</p>

<h2 id="programa-gestion">Si la clínica ya usa un programa de gestión dental</h2>
<p>Lo importante es que la agenda sea una sola. Si el programa de gestión tiene API o puede recibir webhooks, el asistente escribe las citas allí y lee los huecos ocupados. Si no, al menos debe sincronizar con un calendario. Explicamos las opciones en <a href="/blog/integrar-whatsapp-software-gestion-clinica">cómo integrar WhatsApp con el software de gestión</a>.</p>

<p>Para la parte clínica tienes gratis un <a href="/herramientas/odontograma">odontograma online</a>, una <a href="/herramientas/presupuesto-dental">plantilla de presupuesto dental</a> y el <a href="/herramientas/consentimiento-informado-odontologia">consentimiento informado odontológico</a>.</p>

<h2 id="medir">Qué medir el primer mes</h2>
<ul>
  <li>Citas reservadas por WhatsApp y cuántas fuera del horario de recepción.</li>
  <li>Tasa de ausencias antes y después de los recordatorios.</li>
  <li>Huecos de cancelación recuperados con la lista de espera.</li>
  <li>Conversaciones que terminan en una persona, y por qué.</li>
</ul>
<p>IAEVA es un asistente de WhatsApp para clínicas que hace todo lo anterior. Puedes verlo aplicado a odontología en la página de <a href="/dental-clinic-assistant">asistente para clínicas dentales</a> o <a href="https://app.iaeva.com/signup">probarlo 14 días gratis</a>.</p>
`,
  faqs: [
    {
      q: '¿Un chatbot puede dar presupuestos dentales?',
      a: 'Puede dar los precios fijos que configure la clínica, como una limpieza o la primera visita. El presupuesto de un tratamiento depende de la exploración y debe darlo una persona.',
    },
    {
      q: '¿Qué hace el asistente si un paciente tiene dolor?',
      a: 'No valora la gravedad. Pasa la conversación a recepción para que le den hueco de urgencia y, si hay signos de gravedad, recuerda el número de emergencias.',
    },
    {
      q: '¿Funciona con pacientes mayores?',
      a: 'Un asistente con IA entiende mensajes escritos con naturalidad y notas de voz, lo que facilita el uso frente a los menús de botones. Y siempre se puede pedir hablar con una persona.',
    },
  ],
  sources: [
    { label: 'Reglamento (UE) 2024/1689 de Inteligencia Artificial', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
  ],
};
