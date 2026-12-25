/**
 * Páginas por especialidad (2026-12-25). Las pinta `components/especialidad/PaginaEspecialidad`.
 *
 * Regla: solo lo que la app hace hoy. NO hay clases grupales ni control de aforo, series de
 * citas de una vez, vídeos de ejercicios, seguimiento clínico ni historia clínica, y así se dice.
 */
import type { EspecialidadId } from './conversaciones';

export interface Especialidad {
  id: Exclude<EspecialidadId, 'dental'>;
  ruta: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Un párrafo que responde de qué va, para quien solo lee eso. */
  resumen: string;
  haceTitulo: string;
  hace: { t: string; d: string }[];
  noHace: string[];
  herramientas: string[];
  faqs: { question: string; answer: string }[];
  cierre: string;
}

const PRECIO = 'El plan Consulta cuesta 39 USD al mes, el plan Clínica 79 y el plan Centro 149. Todos empiezan con 14 días de prueba.';

export const ESPECIALIDADES: Record<Especialidad['id'], Especialidad> = {
  fisioterapia: {
    id: 'fisioterapia',
    ruta: '/asistente-ia-fisioterapia',
    title: 'Asistente IA para fisioterapeutas: agenda por WhatsApp | IAEVA',
    description: 'Deja de interrumpir tus sesiones para contestar mensajes. IAEVA da citas, gestiona cambios y envía recordatorios por WhatsApp a tus pacientes de fisioterapia.',
    h1: 'El asistente con IA para fisioterapeutas que da las citas por WhatsApp',
    intro: 'Tienes las manos en el paciente y el teléfono no para. IAEVA responde, busca horario y apunta la cita mientras tú sigues con la sesión.',
    resumen: 'IAEVA es un asistente de WhatsApp para consultas y clínicas de fisioterapia. Reserva, cambia y cancela sesiones en tu agenda, avisa a la lista de espera cuando alguien cancela y pasa a tu equipo cualquier pregunta sobre el tratamiento.',
    haceTitulo: 'Qué resuelve en una consulta de fisioterapia',
    hace: [
      { t: 'Mueve sesiones sin llamadas', d: 'El paciente escribe que no llega y el asistente le propone otros horarios, con su fisio de siempre si así lo pide.' },
      { t: 'Avisa cuando alguien cancela', d: 'El horario que se libera se ofrece a quien esperaba uno antes. El primero que acepta se lo queda.' },
      { t: 'Da a cada servicio su duración', d: 'Primera valoración, punción seca, suelo pélvico o readaptación: tú defines los minutos y el margen de después, y la agenda los respeta.' },
      { t: 'Envía las instrucciones de cada servicio', d: 'Ropa cómoda, informes o radiografías. Las escribes una vez y el paciente las recibe al reservar.' },
      { t: 'Lleva los bonos de sesiones', d: 'Tu equipo asigna el bono y el saldo se descuenta desde el panel. Disponible en los planes Clínica y Centro.' },
      { t: 'Pide confirmación cuando hay riesgo', d: 'A las citas con más probabilidad de ausencia les escribe el día antes para que confirmen o cambien.' },
    ],
    noHace: [
      'No gestiona clases grupales ni controla el aforo de Pilates o yoga.',
      'No reserva de una vez toda una serie de sesiones: cada cita se elige por separado.',
      'No recomienda ejercicios ni valora el dolor. Esas preguntas llegan a tu equipo.',
    ],
    herramientas: ['historia-clinica-fisioterapia', 'consentimiento-informado', 'mensaje-confirmacion-cita'],
    faqs: [
      { question: '¿Cómo maneja las cancelaciones de última hora?', answer: 'El paciente cancela por WhatsApp y el horario vuelve a estar libre en tu agenda. IAEVA lo ofrece a las personas de la lista de espera y se lo queda la primera que acepta.' },
      { question: '¿Puede gestionar clases grupales de Pilates o yoga?', answer: 'Hoy no. IAEVA gestiona sesiones individuales, con un paciente por cita y profesional. Si tu centro vive sobre todo de las clases en grupo, necesitas un programa que controle el aforo.' },
      { question: '¿Puede reservar todas las sesiones de un tratamiento a la vez?', answer: 'No en un solo paso. El paciente reserva la siguiente sesión cuando quiera por WhatsApp, y tu equipo puede apuntar varias desde el panel.' },
      { question: '¿Puede dar recomendaciones antes de la sesión?', answer: 'Envía las que tú escribas para cada servicio, como traer ropa cómoda o una resonancia. No da consejos clínicos propios.' },
      { question: '¿Me compensa si trabajo por mi cuenta?', answer: 'Está pensado también para ese caso: si trabajas solo, no puedes parar una sesión para contestar. El plan Consulta cuesta 39 USD al mes, así que se paga con recuperar una o dos citas, según lo que cobres.' },
    ],
    cierre: 'Que el teléfono no interrumpa la próxima sesión',
  },

  estetica: {
    id: 'estetica',
    ruta: '/asistente-ia-estetica',
    title: 'Asistente IA para clínicas de estética por WhatsApp | IAEVA',
    description: 'IAEVA responde el WhatsApp de tu clínica de estética, agenda valoraciones y tratamientos, envía las indicaciones previas y pasa a tu equipo lo que pide criterio.',
    h1: 'El asistente con IA para clínicas de estética que agenda la valoración por WhatsApp',
    intro: 'Quien pregunta por un tratamiento a las diez de la noche suele escribir a varias clínicas. IAEVA le responde al momento y le deja la valoración reservada.',
    resumen: 'IAEVA es un asistente de WhatsApp para clínicas de medicina estética y centros de estética. Informa de los servicios y precios que tú publicas, reserva la valoración o la sesión y deja al profesional decidir si un tratamiento conviene.',
    haceTitulo: 'Qué resuelve en una clínica de estética',
    hace: [
      { t: 'Convierte la pregunta en una valoración', d: 'Explica en qué consiste el servicio con tus textos y propone horarios para que el profesional vea a la persona.' },
      { t: 'Da el precio solo si tú lo publicas', d: 'Si un tratamiento depende de la valoración, no inventa una cifra: lo dice y ofrece la cita o a tu equipo.' },
      { t: 'Envía las indicaciones previas', d: 'Venir sin maquillaje, no tomar el sol o traer la lista de medicamentos: lo que hayas escrito para ese servicio.' },
      { t: 'Reserva el tiempo real de cabina', d: 'Cada servicio lleva su duración y un margen después para preparar la sala.' },
      { t: 'Avisa cuando toca volver', d: 'Pones cada cuántos días se repite un tratamiento y escribe a quien dio permiso para recibir estos avisos.' },
      { t: 'Lleva los bonos de sesiones', d: 'Útil en láser o tratamientos por packs. El saldo se descuenta desde el panel, en los planes Clínica y Centro.' },
    ],
    noHace: [
      'No dice si un tratamiento le conviene a alguien ni promete resultados.',
      'No valora fotos: las deja en la bandeja para que las vea una persona.',
      'No responde sobre reacciones o molestias tras un tratamiento. Avisa al equipo y, si parece una urgencia, da el número de emergencias del país.',
    ],
    herramientas: ['consentimiento-informado-estetica', 'historia-clinica-estetica', 'mensaje-confirmacion-cita'],
    faqs: [
      { question: '¿Qué hace si alguien envía una foto y pregunta qué tratamiento necesita?', answer: 'Le dice que es un asistente con IA y que no puede ver imágenes, y deja la foto en la bandeja del equipo. Tu personal la ve y responde desde el mismo chat.' },
      { question: '¿Puede dar precios de bótox, rellenos o láser?', answer: 'Da los que tú hayas puesto en cada servicio. Si dejas uno sin precio, explica que depende de la valoración y ofrece una cita. Antes de publicar precios de medicamentos, revisa las normas de publicidad sanitaria de tu país.' },
      { question: '¿Sirve para sesiones que se repiten, como la depilación láser?', answer: 'Sí, con dos piezas: el bono de sesiones, que lleva el saldo, y el aviso de repetición, que escribe cuando han pasado los días que tú indicas. Cada sesión se reserva por separado.' },
      { question: '¿Puedo revisar los mensajes antes de que salgan?', answer: 'Sí. Con el modo de aprobación el asistente prepara la respuesta y espera a que alguien del equipo la envíe. Muchas clínicas pueden empezar así y pasar al modo automático después.' },
      { question: '¿Cuánto cuesta para una clínica de estética?', answer: `${PRECIO} Los bonos de sesiones están en Clínica y Centro.` },
    ],
    cierre: 'Que la próxima consulta de la noche acabe en una valoración',
  },

  psicologia: {
    id: 'psicologia',
    ruta: '/asistente-ia-psicologia',
    title: 'Asistente IA para psicólogos: citas por WhatsApp | IAEVA',
    description: 'IAEVA da las citas de tu consulta de psicología por WhatsApp mientras estás en sesión. Avisa de que es una IA, no hace terapia y pasa a una persona cuando hace falta.',
    h1: 'El asistente con IA para psicólogos que se ocupa solo de la agenda',
    intro: 'En sesión no se mira el teléfono. IAEVA responde a quien pide su primera cita o necesita cambiarla, sin entrar en lo que se habla en consulta.',
    resumen: 'IAEVA es un asistente de WhatsApp para psicólogos y centros de psicología. Reserva, cambia y cancela sesiones presenciales u online. No hace terapia, no da consejos y avisa desde el primer mensaje de que es una IA.',
    haceTitulo: 'Qué resuelve en una consulta de psicología',
    hace: [
      { t: 'Responde a quien da el primer paso', d: 'Pedir ayuda cuesta. Si alguien escribe por la noche, recibe respuesta y horarios sin esperar al día siguiente.' },
      { t: 'Reserva sin pedir explicaciones', d: 'Para dar la cita bastan el servicio, el día y la hora. El motivo de consulta se queda para la sesión.' },
      { t: 'Separa presencial y online', d: 'Creas un servicio para cada modalidad, con su duración, su precio y las indicaciones que quieras enviar.' },
      { t: 'Cambia citas con tacto', d: 'El paciente mueve o cancela por escrito, sin tener que justificarse por teléfono, y el horario vuelve a estar libre.' },
      { t: 'Cuida quién ve qué', d: 'En un centro con varios profesionales, cada uno ve solo a sus pacientes, y recepción ve lo necesario para gestionar la agenda.' },
      { t: 'Reacciona ante una crisis', d: 'Si detecta frases de riesgo, deja la agenda, muestra el número oficial de emergencias del país y avisa a tu equipo.' },
    ],
    noHace: [
      'No hace terapia, no da consejos ni acompaña entre sesiones.',
      'No es un servicio de crisis: la detección de frases de riesgo ayuda, pero puede fallar y no sustituye a una persona.',
      'No redacta notas de sesión ni guarda la historia clínica.',
    ],
    herramientas: ['consentimiento-informado-psicologia', 'historia-clinica-psicologica', 'mensaje-confirmacion-cita'],
    faqs: [
      { question: '¿El paciente sabe que habla con una IA?', answer: 'Sí. El primer mensaje lo dice y ofrece hablar con una persona. Puede pedirlo en cualquier momento de la conversación.' },
      { question: '¿Qué pasa si alguien escribe que quiere hacerse daño?', answer: 'IAEVA no sigue con la cita: responde con el número oficial de emergencias del país de la consulta y avisa al equipo. Es una red de seguridad, no un servicio de crisis, y puede no reconocer todas las formas de decirlo. Conviene que tu consulta explique a sus pacientes a quién llamar.' },
      { question: '¿Quién puede leer las conversaciones?', answer: 'Las personas de tu consulta a las que des acceso, según su rol. En un centro, cada profesional ve solo a sus pacientes. En la página de cumplimiento normativo explicamos cómo se tratan los datos.' },
      { question: '¿Sirve si paso consulta por mi cuenta?', answer: 'Sí. El plan Consulta es para un profesional y cuesta 39 USD al mes. También puedes dar acceso a una persona de recepción.' },
      { question: '¿Puedo cobrar las cancelaciones tardías con IAEVA?', answer: 'IAEVA no cobra a tus pacientes. Puedes explicar tu política en las instrucciones del servicio y recogerla en el consentimiento informado, que tienes gratis en nuestras plantillas.' },
    ],
    cierre: 'Que nadie se quede sin respuesta mientras estás en sesión',
  },

  oftalmologia: {
    id: 'oftalmologia',
    ruta: '/ophthalmology-patient-care',
    title: 'Asistente IA para clínicas de oftalmología | IAEVA',
    description: 'IAEVA da las citas de tu clínica oftalmológica por WhatsApp, avisa de lo que hay que saber antes de la revisión y pasa a tu equipo cualquier síntoma.',
    h1: 'El asistente con IA para clínicas de oftalmología que da las citas por WhatsApp',
    intro: 'Revisiones, pruebas y cirugías duran distinto y piden cosas distintas al paciente. IAEVA reserva cada una con su tiempo y envía lo que hay que saber antes de venir.',
    resumen: 'IAEVA es un asistente de WhatsApp para clínicas y consultas de oftalmología. Reserva, cambia y cancela citas, envía las indicaciones previas de cada prueba y deja en manos de tu equipo todo lo que suene a síntoma.',
    haceTitulo: 'Qué resuelve en una clínica oftalmológica',
    hace: [
      { t: 'Avisa antes de una dilatación', d: 'Si la prueba lleva gotas, el paciente recibe al reservar que no conviene venir conduciendo. El texto lo escribes tú.' },
      { t: 'Da a cada prueba su tiempo', d: 'Revisión, campo visual, OCT o preoperatorio: cada servicio tiene su duración y los profesionales que lo hacen.' },
      { t: 'Recuerda las revisiones', d: 'Indicas cada cuántos días conviene volver por un servicio y escribe a quien dio permiso para recibir estos avisos.' },
      { t: 'Ofrece los horarios que se liberan', d: 'Si alguien cancela, avisa a la lista de espera y el horario es de quien acepta primero.' },
      { t: 'Atiende notas de voz', d: 'Útil para quien ve mal o escribe con dificultad: el audio se transcribe y se borra después.' },
      { t: 'Reduce las ausencias', d: 'Escribe el día antes a las citas con más riesgo para que el paciente confirme o la cambie.' },
    ],
    noHace: [
      'No valora síntomas. Una pérdida de visión o un dolor de ojo pasan al equipo, no a un cuestionario.',
      'No hace seguimiento después de una cirugía ni da pautas de colirios.',
      'No guarda la historia clínica ni los resultados de las pruebas.',
    ],
    herramientas: ['historia-clinica-oftalmologica', 'consentimiento-informado', 'mensaje-confirmacion-cita'],
    faqs: [
      { question: '¿Qué hace IAEVA si un paciente cuenta un síntoma en el ojo?', answer: 'No lo interpreta. Le dice que eso debe verlo una persona del equipo y os pasa la conversación. Fuera de horario conviene que tu clínica tenga escrito qué debe hacer alguien con pérdida brusca de visión o dolor intenso.' },
      { question: '¿Puede hacer el seguimiento después de una cirugía?', answer: 'No. Puede dar la cita de revisión y enviar las instrucciones que hayas escrito para ese servicio, pero no pregunta por la evolución ni detecta complicaciones.' },
      { question: '¿Se integra con el programa de mi clínica?', answer: 'Se sincroniza con Google Calendar y tiene una API pública para conectar programas de gestión. También puedes usar la agenda de IAEVA e importar tus pacientes desde un archivo CSV.' },
      { question: '¿Cuánto cuesta?', answer: PRECIO },
    ],
    cierre: 'Que cada revisión llegue a tu agenda sin una llamada',
  },

  medico: {
    id: 'medico',
    ruta: '/medical-center-efficiency',
    title: 'Asistente IA para centros médicos y policlínicos | IAEVA',
    description: 'IAEVA da citas por WhatsApp en centros médicos con varias especialidades: elige profesional y horario, avisa a la lista de espera y pasa a tu equipo lo clínico.',
    h1: 'El asistente con IA para centros médicos que da citas con cada especialista',
    intro: 'Varias especialidades, varias agendas y un solo WhatsApp. IAEVA pregunta qué necesita el paciente, busca al profesional que lo atiende y reserva.',
    resumen: 'IAEVA es un asistente de WhatsApp para centros médicos y policlínicos. Conoce los servicios y horarios de cada profesional, reserva y cambia citas a cualquier hora y pasa a recepción lo que necesita a una persona.',
    haceTitulo: 'Qué resuelve en un centro médico',
    hace: [
      { t: 'Encuentra al profesional adecuado', d: 'Cada servicio va unido a quien lo realiza. El paciente elige especialista o el primer horario disponible.' },
      { t: 'Reparte el trabajo de recepción', d: 'Las conversaciones que piden una persona llegan a una bandeja compartida, donde se atienden o se pasan a un compañero.' },
      { t: 'Da a cada persona su acceso', d: 'Cada profesional ve su agenda y sus pacientes. Recepción ve lo que necesita para gestionar las citas.' },
      { t: 'Llena las cancelaciones', d: 'El horario que se libera se ofrece a la lista de espera y se lo queda quien acepta primero.' },
      { t: 'Recibe reservas también desde tu web', d: 'La página de reservas y el botón para tu web usan la misma agenda, con verificación por código de WhatsApp.' },
      { t: 'Enseña los números básicos', d: 'Citas atendidas, canceladas y ausencias, para ver si la agenda mejora mes a mes.' },
    ],
    noHace: [
      'No decide a qué especialista debe ir alguien según sus síntomas: no hace triaje.',
      'No coordina circuitos de varias pruebas ni mide los tiempos de la sala de espera.',
      'No sustituye a tu programa de historia clínica.',
    ],
    herramientas: ['historia-clinica', 'consentimiento-informado', 'mensaje-confirmacion-cita'],
    faqs: [
      { question: '¿Cómo gestiona IAEVA las citas con varios especialistas?', answer: 'Cada profesional tiene su horario y los servicios que realiza. El asistente solo ofrece horarios libres de quien puede atender lo que pide el paciente, y cada cita se reserva por separado.' },
      { question: '¿Puede orientar al paciente si no sabe a qué especialidad ir?', answer: 'Puede explicar los servicios que ofrecéis, pero no elige una especialidad a partir de síntomas. En ese caso pasa la conversación a recepción.' },
      { question: '¿Qué datos veo para gestionar el centro?', answer: 'Citas por estado, tasa de asistencia y ausencias, entre otros. No mide la ocupación de las salas ni los tiempos de espera.' },
      { question: '¿Cuánto cuesta para un centro con varios profesionales?', answer: PRECIO },
    ],
    cierre: 'Que todas tus especialidades respondan al mismo WhatsApp',
  },
};
