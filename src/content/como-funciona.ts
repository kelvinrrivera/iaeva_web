/**
 * Demostración de /como-funciona: qué dice el paciente, qué responde IAEVA y qué pasa por
 * dentro. Datos inventados, comportamiento real:
 *  - el aviso de IA es el texto literal de la app (lib/ai/disclosure.ts);
 *  - la respuesta a preguntas clínicas también (lib/ai/policy.ts);
 *  - el recordatorio es la plantilla de 24 h (lib/whatsapp/template-seeder.ts).
 * Si cambian allí, hay que cambiarlos aquí.
 */
export type SituationId = 'cita' | 'persona' | 'clinica';
export type Hour = '15:30' | '16:15' | '17:00';
export type Author = 'paciente' | 'iaeva' | 'equipo';

export const HOURS: Hour[] = ['15:30', '16:15', '17:00'];
export const DEFAULT_HOUR: Hour = '16:15';

export interface Message {
  author: Author;
  time: string;
  text: string;
  /** Lista de horarios que el paciente puede tocar. */
  hours?: Hour[];
  buttons?: string[];
}

/** Estado de la agenda del jueves tras el paso. */
export type AgendaState = 'reposo' | 'buscando' | 'reservada' | 'recordada';
/** Quién lleva la conversación en la bandeja tras el paso. */
export type InboxState = 'iaeva' | 'pendiente' | 'equipo';

export interface Step {
  message?: Message;
  title: string;
  detail: string;
  agenda?: AgendaState;
  inbox?: InboxState;
}

export interface Situation {
  id: SituationId;
  label: string;
  panel: 'agenda' | 'bandeja';
  steps: Step[];
}

export const CLINIC = 'Clínica Ejemplo';
export const PATIENT = 'Laura Gómez';
export const DISCLOSURE = `Te atiende el asistente con IA de ${CLINIC} 🤖. Si prefieres hablar con una persona del equipo, dímelo.`;

/** El resto de la tarde del jueves, ya ocupado. */
export const BUSY: { hour: string; label: string }[] = [
  { hour: '14:45', label: 'Revisión' },
  { hour: '17:45', label: 'Ortodoncia' },
];

export function buildSituations(hour: Hour = DEFAULT_HOUR): Situation[] {
  return [
    {
      id: 'cita',
      label: 'Quiere una cita',
      panel: 'agenda',
      steps: [
        {
          message: { author: 'paciente', time: '21:40', text: 'Hola, quiero una limpieza el jueves por la tarde' },
          title: 'Llega un mensaje con la clínica cerrada',
          detail: 'IAEVA lo lee y entiende tres cosas: qué servicio quiere, qué día y a qué hora le viene bien.',
          agenda: 'reposo',
        },
        {
          message: { author: 'iaeva', time: '21:40', text: `${DISCLOSURE}\n\n¿Cuál de estos horarios del jueves te viene mejor?`, hours: HOURS },
          title: 'Consulta tu agenda antes de responder',
          detail: 'Solo ofrece horarios que están libres de verdad y en los que cabe una limpieza. En el primer mensaje avisa de que es una IA.',
          agenda: 'buscando',
        },
        {
          message: { author: 'paciente', time: '21:41', text: hour },
          title: 'El paciente elige con un toque',
          detail: 'Todavía no hay cita. IAEVA necesita el nombre y un sí antes de reservar.',
          agenda: 'buscando',
        },
        {
          message: { author: 'iaeva', time: '21:41', text: '¿A nombre de quién pongo la cita?' },
          title: 'Pide solo lo que falta',
          detail: 'Si el paciente ya vino antes, no le vuelve a preguntar lo que la clínica ya sabe.',
          agenda: 'buscando',
        },
        {
          message: { author: 'paciente', time: '21:42', text: PATIENT },
          title: 'Ya tiene todos los datos',
          detail: 'Servicio, día, hora y nombre. Falta que el paciente lo confirme.',
          agenda: 'buscando',
        },
        {
          message: {
            author: 'iaeva',
            time: '21:42',
            text: `Limpieza dental, jueves a las ${hour}, a nombre de ${PATIENT}. ¿Lo confirmo?`,
            buttons: ['✅ Confirmar', '✏️ Cambiar hora', '❌ Cancelar'],
          },
          title: 'Enseña el resumen y espera',
          detail: 'Nunca crea una cita sin que el paciente la confirme.',
          agenda: 'buscando',
        },
        {
          message: { author: 'paciente', time: '21:42', text: '✅ Confirmar' },
          title: 'La cita aparece en tu agenda',
          detail: `Las ${hour} dejan de ofrecerse a los demás pacientes. Tu equipo la encuentra hecha a la mañana siguiente.`,
          agenda: 'reservada',
        },
        {
          message: {
            author: 'iaeva',
            time: 'Miércoles',
            text: `Hola, Laura. Te recordamos desde ${CLINIC} que mañana tienes tu cita de limpieza dental a las ${hour}. Si no puedes venir, respóndenos por aquí y te ayudamos a cambiarla.`,
          },
          title: 'El día antes, se lo recuerda',
          detail: 'Si Laura no puede venir, lo dice ahí mismo y el horario vuelve a quedar libre con tiempo para otro paciente.',
          agenda: 'recordada',
        },
      ],
    },
    {
      id: 'persona',
      label: 'Pide una persona',
      panel: 'bandeja',
      steps: [
        {
          message: { author: 'paciente', time: '10:12', text: 'Hola, quiero hablar con alguien del equipo. Es por una factura' },
          title: 'El paciente no quiere hablar con una IA',
          detail: 'Es su derecho, y hay temas que no son para un asistente. IAEVA no insiste.',
          inbox: 'iaeva',
        },
        {
          message: { author: 'iaeva', time: '10:12', text: `${DISCLOSURE}\n\nClaro, aviso al equipo y te responden por aquí.` },
          title: 'Pasa la conversación y se calla',
          detail: 'La marca para tu equipo en la bandeja y deja de responder en ese chat.',
          inbox: 'pendiente',
        },
        {
          message: { author: 'equipo', time: '10:15', text: 'Hola, soy Ana, de recepción. Cuéntame qué ha pasado con la factura y lo miro.' },
          title: 'Ana responde desde la bandeja',
          detail: 'Ve todo lo hablado, así que el paciente no repite nada. Escribe desde el mismo número de la clínica.',
          inbox: 'equipo',
        },
      ],
    },
    {
      id: 'clinica',
      label: 'Hace una pregunta médica',
      panel: 'bandeja',
      steps: [
        {
          message: { author: 'paciente', time: '18:05', text: '¿Puedo tomar ibuprofeno para el dolor de muela?' },
          title: 'La pregunta necesita a un profesional',
          detail: 'IAEVA detecta que es una consulta sobre medicación, no una gestión de agenda.',
          inbox: 'iaeva',
        },
        {
          message: {
            author: 'iaeva',
            time: '18:05',
            text: 'Esa consulta la tiene que responder un profesional de la clínica, no yo. Le paso tu mensaje al equipo. Mientras tanto, puedo ayudarte con horarios o con tu cita.',
          },
          title: 'No diagnostica ni recomienda medicación',
          detail: 'La respuesta es un texto fijo. La IA no la redacta, así que no puede improvisar un consejo.',
          inbox: 'pendiente',
        },
        {
          message: { author: 'equipo', time: '18:09', text: 'Hola, soy Ana, de la clínica. Se lo consulto ahora a la doctora y te escribo por aquí.' },
          title: 'Contesta tu equipo',
          detail: 'Y si el mensaje parece una urgencia, IAEVA le indica que llame a emergencias o vaya a urgencias, y avisa a la clínica.',
          inbox: 'equipo',
        },
      ],
    },
  ];
}
