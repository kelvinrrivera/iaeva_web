/**
 * Conversaciones de ejemplo por especialidad (2026-12-25).
 *
 * Las usan el selector de la portada y la cabecera de cada página de especialidad. Solo
 * enseñan cosas que la app hace hoy: avisar de que es una IA, proponer horarios, reservar,
 * mover, enviar las instrucciones del servicio y pasar la conversación a una persona.
 */
export type EspecialidadId = 'medico' | 'dental' | 'estetica' | 'fisioterapia' | 'psicologia' | 'oftalmologia';

export interface Mensaje {
  de: 'paciente' | 'ia';
  texto: string;
  opciones?: string[];
  hora: string;
}
export interface Conversacion {
  id: EspecialidadId;
  /** Botón del selector. */
  nombre: string;
  ruta: string;
  /** Texto del enlace a su página. */
  enlace: string;
  mensajes: Mensaje[];
}

const AVISO = 'Te atiende el asistente con IA de la clínica 🤖. Si prefieres hablar con una persona del equipo, dímelo.';

export const CONVERSACIONES: Conversacion[] = [
  {
    id: 'medico', nombre: 'Centro médico', ruta: '/medical-center-efficiency', enlace: 'IAEVA para centros médicos',
    mensajes: [
      { de: 'paciente', texto: 'Hola, necesito cita con pediatría para mi hija', hora: '20:14' },
      { de: 'ia', texto: `${AVISO} Para pediatría tengo libre mañana:`, opciones: ['9:30, Dra. Ruiz', '12:00, Dr. Peña', '17:15, Dra. Ruiz'], hora: '20:14' },
      { de: 'paciente', texto: 'A las 17:15 con la Dra. Ruiz', hora: '20:15' },
      { de: 'ia', texto: 'Listo ✅ Mañana a las 17:15 con la Dra. Ruiz. Trae la cartilla de vacunación, por favor.', hora: '20:15' },
      { de: 'paciente', texto: '¿Me mandáis la dirección?', hora: '20:16' },
      { de: 'ia', texto: 'Claro, te envío la ubicación 📍. Si necesitas cambiar la cita, escríbeme por aquí.', hora: '20:16' },
    ],
  },
  {
    id: 'dental', nombre: 'Clínica dental', ruta: '/dental-clinic-assistant', enlace: 'IAEVA para clínicas dentales',
    mensajes: [
      { de: 'paciente', texto: 'Quería una limpieza dental. ¿Qué horarios tenéis?', hora: '21:05' },
      { de: 'ia', texto: `${AVISO} La limpieza dura 45 minutos. Mañana tengo libre:`, opciones: ['10:00', '11:30', '16:00'], hora: '21:05' },
      { de: 'paciente', texto: 'A las 11:30 me viene bien', hora: '21:06' },
      { de: 'ia', texto: 'Listo ✅ Te he reservado mañana a las 11:30.', hora: '21:06' },
      { de: 'paciente', texto: 'Gracias. ¿Y cuánto costaría una ortodoncia?', hora: '21:07' },
      { de: 'ia', texto: 'Eso depende de la valoración, así que te paso con recepción para que te informe.', hora: '21:07' },
    ],
  },
  {
    id: 'estetica', nombre: 'Estética', ruta: '/asistente-ia-estetica', enlace: 'IAEVA para clínicas de estética',
    mensajes: [
      { de: 'paciente', texto: 'Hola, me interesa un peeling. ¿Me iría bien para las manchas?', hora: '22:31' },
      { de: 'ia', texto: `${AVISO} Si te conviene o no lo decide el profesional en la valoración. ¿Te busco una? El jueves tengo:`, opciones: ['11:00', '16:30', '18:00'], hora: '22:31' },
      { de: 'paciente', texto: 'A las 18:00, perfecto', hora: '22:33' },
      { de: 'ia', texto: 'Reservada ✅ Valoración el jueves a las 18:00. Ven sin maquillaje y trae la lista de medicamentos que tomas.', hora: '22:33' },
      { de: 'paciente', texto: 'Genial, gracias', hora: '22:34' },
      { de: 'ia', texto: 'A ti. Si necesitas cambiarla, escríbeme por aquí.', hora: '22:34' },
    ],
  },
  {
    id: 'fisioterapia', nombre: 'Fisioterapia', ruta: '/asistente-ia-fisioterapia', enlace: 'IAEVA para fisioterapia',
    mensajes: [
      { de: 'paciente', texto: 'Hola, hoy no llego a la sesión de las 18:00. ¿Se puede pasar a otro día?', hora: '13:20' },
      { de: 'ia', texto: `${AVISO} Sin problema. Con Marta, tu fisio, tengo libre:`, opciones: ['Mañana, 9:00', 'Mañana, 19:00', 'Viernes, 17:30'], hora: '13:20' },
      { de: 'paciente', texto: 'Mañana a las 19:00', hora: '13:22' },
      { de: 'ia', texto: 'Cambiada ✅ Mañana a las 19:00 con Marta. Recuerda traer ropa cómoda.', hora: '13:22' },
      { de: 'paciente', texto: '¿Puedo ponerme calor hasta entonces?', hora: '13:23' },
      { de: 'ia', texto: 'Eso tiene que responderlo tu fisio. Le paso la conversación al equipo.', hora: '13:23' },
    ],
  },
  {
    id: 'psicologia', nombre: 'Psicología', ruta: '/asistente-ia-psicologia', enlace: 'IAEVA para psicología',
    mensajes: [
      { de: 'paciente', texto: 'Hola, me gustaría empezar terapia. ¿Tenéis sesiones online?', hora: '23:10' },
      { de: 'ia', texto: `${AVISO} Sí, la primera sesión puede ser online y dura 50 minutos. Esta semana tengo:`, opciones: ['Miércoles, 10:00', 'Jueves, 19:00', 'Viernes, 13:00'], hora: '23:10' },
      { de: 'paciente', texto: 'El jueves a las 19:00', hora: '23:12' },
      { de: 'ia', texto: 'Reservada ✅ Jueves a las 19:00, online. Busca un sitio tranquilo donde puedas hablar con intimidad.', hora: '23:12' },
      { de: 'paciente', texto: '¿Tengo que contar algo antes?', hora: '23:13' },
      { de: 'ia', texto: 'No hace falta: lo hablarás con tu psicólogo en la sesión. Si necesitas cambiarla, escríbeme por aquí.', hora: '23:13' },
    ],
  },
  {
    id: 'oftalmologia', nombre: 'Oftalmología', ruta: '/ophthalmology-patient-care', enlace: 'IAEVA para oftalmología',
    mensajes: [
      { de: 'paciente', texto: 'Buenas, quería una revisión de la vista', hora: '19:48' },
      { de: 'ia', texto: `${AVISO} La revisión dura 40 minutos. El lunes tengo libre:`, opciones: ['9:20', '12:40', '18:00'], hora: '19:48' },
      { de: 'paciente', texto: 'A las 12:40', hora: '19:50' },
      { de: 'ia', texto: 'Reservada ✅ Lunes a las 12:40. No vengas conduciendo: pueden ponerte gotas que dejan la vista borrosa unas horas. Trae tus gafas.', hora: '19:50' },
      { de: 'paciente', texto: 'Vale. ¿Puedo ir con lentillas?', hora: '19:51' },
      { de: 'ia', texto: 'Prefiero que te lo confirme el equipo. Les paso tu pregunta.', hora: '19:51' },
    ],
  },
];

export const conversacion = (id: EspecialidadId) => CONVERSACIONES.find((c) => c.id === id)!;
