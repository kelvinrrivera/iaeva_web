import type { Post } from '../types';

export const post: Post = {
  slug: 'guia-2026-reducir-no-show',
  title: 'Cómo reducir el no-show en tu clínica: 10 medidas con evidencia (2026)',
  description:
    'El no-show medio ronda el 23 %. Diez medidas para bajarlo en tu clínica, de más a menos impacto, con estudios: recordatorios, confirmación, lista de espera y más.',
  date: '2026-01-10',
  updated: '2026-12-25',
  authorId: 'kelvin',
  category: 'Gestión Médica',
  tags: ['no-show', 'reducir ausencias', 'recordatorios de citas', 'gestión de clínica'],
  coverImage: '/images/blog/no_show_clinic_waiting_room.png',
  readingTime: '9 min de lectura',
  summary: [
    'El no-show es el paciente que no viene y no avisa; la tasa media mundial ronda el 23 % según una revisión de 105 estudios.',
    'La medida con más evidencia son los recordatorios: reducen las ausencias en torno a un tercio de media.',
    'El recordatorio debe pedir confirmación, para que quien no puede venir avise y el hueco se ofrezca a la lista de espera.',
    'Los mayores factores de riesgo son la demora entre la reserva y la cita y haber faltado antes: actúa sobre ellos.',
  ],
  html: `
<h2 id="que-es">Qué es el no-show y cuánto hay</h2>
<p>Hablamos de <strong>no-show</strong> cuando el paciente no acude a la cita y no avisa. Es distinto de la cancelación: una cancelación con antelación deja un hueco que se puede ocupar; un no-show, no.</p>
<p>La revisión sistemática de Dantas y colaboradores (2018), con 105 estudios, sitúa la tasa media en torno al <strong>23 %</strong>, y encontró que los factores más asociados son la <strong>demora entre la reserva y la cita</strong> y el <strong>historial de ausencias previas</strong> del paciente. Son dos pistas directas sobre dónde actuar.</p>

<h2 id="medidas">10 medidas, de más a menos impacto</h2>
<h3>1. Recordatorios automáticos</h3>
<p>Es la medida con más evidencia. La revisión de Hasvold y Wootton (2011), con 29 estudios, encontró una reducción relativa media del 34 % de las ausencias, y no vio diferencia entre recordar el día antes o la semana antes. La revisión Cochrane de 2013 halló que la asistencia pasaba del 67,8 % al 78,6 % con recordatorios por mensaje al móvil. Por WhatsApp, además, el paciente responde en el mismo hilo. Tienes el texto preparado en las <a href="/blog/plantillas-whatsapp-recordatorio-citas">plantillas de recordatorio de citas</a>.</p>
<h3>2. Pedir confirmación, no solo informar</h3>
<p>Un recordatorio que pide «responde SÍ o CAMBIAR» convierte una ausencia probable en una cancelación avisada. Y una cancelación avisada se puede recuperar.</p>
<h3>3. Lista de espera conectada</h3>
<p>Cuando alguien cancela, el hueco se ofrece a quien estaba esperando. Lo explicamos en <a href="/blog/lista-de-espera-clinica-rellenar-huecos">cómo rellenar los huecos de las cancelaciones</a>.</p>
<h3>4. Facilitar el cambio de cita</h3>
<p>Muchos pacientes faltan porque cambiar la cita les obliga a llamar en horario de oficina. Si pueden cambiarla por WhatsApp a cualquier hora, avisan en vez de faltar.</p>
<h3>5. Reducir la demora</h3>
<p>Cuanto más lejos está la cita, más probable es la ausencia. Ofrece primero los huecos más cercanos y usa la lista de espera para adelantar citas.</p>
<h3>6. Atención especial a quien ya faltó</h3>
<p>El historial de ausencias es de los mejores predictores. A esos pacientes, un segundo recordatorio más cerca de la cita o una llamada de recepción.</p>
<h3>7. Política de cancelación clara</h3>
<p>Explica con cuánta antelación hay que avisar y por qué (otro paciente puede usar el hueco). Que esté en la confirmación de la cita.</p>
<h3>8. Buen primer contacto</h3>
<p>La primera visita es la que más se pierde. Confirma la cita, envía la dirección y qué traer, y deja claro cómo cambiarla.</p>
<h3>9. Tratamientos con la siguiente cita reservada</h3>
<p>En tratamientos por sesiones, reserva la siguiente antes de que el paciente se vaya o recuérdasela poco después.</p>
<h3>10. Medir cada mes</h3>
<p>Tasa de ausencias, cancelaciones avisadas y huecos recuperados. Sin medir no sabrás qué funciona. Para traducirlo a dinero: <a href="/blog/coste-ausencias-pacientes-calculo">cómo calcular el coste de las ausencias</a>.</p>

<p>¿Necesitas el texto del aviso? Usa el <a href="/herramientas/mensaje-confirmacion-cita">generador de mensajes para confirmar citas</a>.</p>

<h2 id="expectativas">Expectativas realistas</h2>
<p>Desconfía de quien promete eliminar las ausencias o reducirlas un 70 %. La evidencia publicada apunta a mejoras de en torno a un tercio con recordatorios; el resto se gana con lista de espera, menos demora y facilidad para cambiar. Combinadas, las medidas suman.</p>

<h2 id="automatizar">Automatizarlo por WhatsApp</h2>
<p>IAEVA envía los recordatorios, recoge la confirmación, deja cambiar o cancelar por WhatsApp a cualquier hora y avisa a la lista de espera cuando se libera un hueco. Más en <a href="/reduccion-absentismo">reducción del absentismo</a>.</p>
`,
  faqs: [
    {
      q: '¿Cuál es la forma más eficaz de reducir el no-show?',
      a: 'Los recordatorios con confirmación, según la evidencia disponible. La revisión de Hasvold y Wootton (2011) encontró una reducción relativa media del 34 % de las ausencias con recordatorios.',
    },
    {
      q: '¿Conviene cobrar por no venir?',
      a: 'Puede disuadir, pero genera fricción y no siempre es aplicable. Suele funcionar mejor facilitar la cancelación con aviso y aplicar una política clara solo a quien falta de forma repetida.',
    },
  ],
  sources: [
    { label: 'Dantas LF et al. No-shows in appointment scheduling: a systematic literature review. Health Policy. 2018', url: 'https://doi.org/10.1016/j.healthpol.2018.02.002' },
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
    { label: 'Gurol-Urganci I et al. Mobile phone messaging reminders for attendance at healthcare appointments. Cochrane Database Syst Rev. 2013', url: 'https://doi.org/10.1002/14651858.CD007458.pub3' },
  ],
};
