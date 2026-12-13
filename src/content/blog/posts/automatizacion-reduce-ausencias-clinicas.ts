import type { Post } from '../types';

export const post: Post = {
  slug: 'automatizacion-reduce-ausencias-clinicas',
  title: 'Cómo la automatización reduce las ausencias en clínicas: lo que dice la evidencia',
  description:
    'Qué dicen las revisiones sistemáticas sobre recordatorios automáticos y ausencias de pacientes, cuánto reducen realmente y cómo aplicarlo en una clínica con WhatsApp.',
  date: '2025-05-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Gestión Médica',
  tags: ['automatización sanitaria', 'reducción de ausencias', 'recordatorios automáticos', 'evidencia'],
  coverImage: '/images/blog/evolucion-tecnologica-citas-medicas.webp',
  readingTime: '10 min de lectura',
  summary: [
    'Los recordatorios reducen las ausencias de forma consistente: un 34 % de media relativa en una revisión de 29 estudios.',
    'Los recordatorios automáticos funcionan algo menos que una llamada personal (29 % frente a 39 %), pero cuestan mucho menos y escalan.',
    'Enviar el recordatorio el día antes o la semana antes no cambió el resultado en esa revisión.',
    'La automatización rinde más cuando el paciente puede responder: confirmar, cambiar o cancelar en el mismo mensaje.',
  ],
  html: `
<h2 id="problema">El problema que se intenta resolver</h2>
<p>Una ausencia sin aviso deja un hueco que nadie ocupa: tiempo de un profesional pagado y sin actividad, y otro paciente que esperó más de lo necesario. Una revisión sistemática de 105 estudios (Dantas et al., 2018) estima la tasa media mundial en torno al 23 %. El olvido es una de las causas más citadas, y es la que mejor se combate con recordatorios.</p>

<h2 id="evidencia">Qué dice la evidencia</h2>
<h3>Hasvold y Wootton (2011): 29 estudios</h3>
<p>Revisaron estudios de recordatorios por teléfono, SMS y llamadas automáticas en citas hospitalarias. Casi todos encontraron beneficio. La <strong>reducción relativa media de las ausencias fue del 34 %</strong>. Los recordatorios automáticos redujeron un 29 % y las llamadas personales un 39 %. Recordar el día antes o la semana antes no marcó diferencia, y el coste medio por recordatorio fue de 0,41 €.</p>
<h3>Revisión Cochrane (2013): mensajes al móvil</h3>
<p>Ocho ensayos controlados con 6.615 participantes. Con evidencia de calidad moderada, los recordatorios por mensaje de texto aumentaron la asistencia frente a no recordar (riesgo relativo 1,14): <strong>del 67,8 % al 78,6 %</strong>. Tuvieron un efecto similar a las llamadas y costaron entre un 55 % y un 65 % menos por asistente.</p>
<h3>Qué no dice la evidencia</h3>
<p>No hay revisiones sistemáticas específicas de WhatsApp comparables a las de SMS. Es razonable esperar un efecto al menos similar, porque es un mensaje al móvil y además permite responder en el mismo hilo, pero conviene no prometer cifras que no están medidas.</p>

<h2 id="automatico-vs-manual">Automático frente a manual</h2>
<p>La llamada personal funciona algo mejor, pero no escala: 30 llamadas al día son horas de recepción. La automatización consigue la mayor parte del efecto a una fracción del coste y libera a recepción para lo que sí requiere una persona, como llamar a los pacientes que ya faltaron antes.</p>

<h2 id="como-aplicarlo">Cómo aplicarlo bien</h2>
<ul>
  <li><strong>Pide respuesta.</strong> Confirmar, cambiar o cancelar, en el mismo mensaje.</li>
  <li><strong>Conecta la cancelación con la lista de espera</strong>, para que el hueco se ocupe. Ver <a href="/blog/lista-de-espera-clinica-rellenar-huecos">cómo rellenar los huecos</a>.</li>
  <li><strong>Datos mínimos</strong> en el mensaje: clínica, profesional, día y hora. Ver <a href="/blog/plantillas-whatsapp-recordatorio-citas">plantillas de recordatorio</a>.</li>
  <li><strong>Mide antes y después</strong> durante al menos tres meses.</li>
</ul>

<h2 id="iaeva">Con IAEVA</h2>
<p>IAEVA envía recordatorios por WhatsApp con confirmación, permite cambiar o cancelar respondiendo al mensaje y avisa a la lista de espera. Para las demás medidas que reducen el no-show, lee la <a href="/blog/guia-2026-reducir-no-show">guía 2026 para reducir el no-show</a>.</p>
`,
  faqs: [
    {
      q: '¿Cuánto reducen las ausencias los recordatorios automáticos?',
      a: 'En la revisión de Hasvold y Wootton (2011), los recordatorios automáticos redujeron las ausencias un 29 % de media relativa y las llamadas personales un 39 %. La media de todos los recordatorios fue del 34 %.',
    },
    {
      q: '¿Es mejor recordar el día antes o la semana antes?',
      a: 'Esa misma revisión no encontró diferencias. Lo práctico es recordar con tiempo suficiente para que, si el paciente cancela, el hueco se pueda ofrecer a otra persona.',
    },
  ],
  sources: [
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
    { label: 'Gurol-Urganci I et al. Mobile phone messaging reminders for attendance at healthcare appointments. Cochrane Database Syst Rev. 2013', url: 'https://doi.org/10.1002/14651858.CD007458.pub3' },
    { label: 'Dantas LF et al. No-shows in appointment scheduling: a systematic literature review. Health Policy. 2018', url: 'https://doi.org/10.1016/j.healthpol.2018.02.002' },
  ],
};
