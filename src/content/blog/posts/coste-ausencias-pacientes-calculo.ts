import type { Post } from '../types';

export const post: Post = {
  slug: 'coste-ausencias-pacientes-calculo',
  title: 'Cuánto le cuestan a tu clínica los pacientes que no vienen (y cómo calcularlo)',
  description:
    'Fórmula para calcular el coste de las ausencias en una clínica, con un ejemplo paso a paso, la tasa media según la evidencia y cuánto se puede recuperar con recordatorios.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Gestión Médica',
  tags: ['coste ausencias', 'no-show', 'absentismo pacientes', 'rentabilidad clínica'],
  coverImage: '/images/blog/covers/coste-ausencias-pacientes-calculo.webp',
  readingTime: '6 min de lectura',
  summary: [
    'Coste mensual de las ausencias = citas al mes × tasa de ausencias × ingreso medio por cita.',
    'Una revisión de 105 estudios sitúa la tasa media de ausencias en torno al 23 %, con grandes diferencias entre especialidades y países.',
    'Los recordatorios reducen las ausencias alrededor de un tercio según la evidencia; el resto del hueco solo se recupera si alguien lo ocupa.',
    'El cálculo con tus propios datos es lo único que vale: mira tu agenda de los últimos tres meses.',
  ],
  html: `
<h2 id="formula">La fórmula</h2>
<p>El coste directo de las ausencias es sencillo de calcular:</p>
<blockquote><strong>Coste mensual = citas al mes × tasa de ausencias × ingreso medio por cita</strong></blockquote>
<p>Es una estimación por lo bajo: no incluye el tiempo de recepción reorganizando la agenda, los tratamientos que se alargan ni el paciente que se quedó sin hueco porque estaba ocupado por alguien que no vino.</p>

<h2 id="datos">De dónde sacar cada dato</h2>
<ul>
  <li><strong>Citas al mes</strong>: tu agenda de los últimos tres meses, dividida entre tres.</li>
  <li><strong>Tasa de ausencias</strong>: citas en las que el paciente no vino ni avisó, entre el total de citas. Las cancelaciones con aviso cuéntalas aparte: esas se pueden recuperar.</li>
  <li><strong>Ingreso medio por cita</strong>: facturación del periodo entre el número de citas atendidas.</li>
</ul>
<p>Si no tienes tu tasa, la revisión sistemática de Dantas y colaboradores (2018), con 105 estudios, sitúa la media mundial en torno al <strong>23 %</strong>: más alta en África (43 %) y más baja en Oceanía (13 %). Úsala solo como referencia: en tu clínica puede ser muy distinta.</p>

<h2 id="ejemplo">Un ejemplo paso a paso</h2>
<p><em>Ejemplo ilustrativo con números redondos, no datos de un cliente.</em></p>
<p>Una clínica de fisioterapia con 600 citas al mes, una tasa de ausencias del 10 % y un ingreso medio de 40 USD por sesión:</p>
<ul>
  <li>Citas perdidas al mes: 600 × 0,10 = <strong>60</strong></li>
  <li>Coste mensual: 60 × 40 USD = <strong>2.400 USD</strong></li>
  <li>Coste anual: <strong>28.800 USD</strong></li>
</ul>

<h2 id="cuanto-se-recupera">Cuánto se puede recuperar</h2>
<p>Dos palancas, con evidencia distinta:</p>
<ol>
  <li><strong>Recordatorios.</strong> La revisión de Hasvold y Wootton (2011), con 29 estudios, encontró una reducción relativa media de las ausencias del <strong>34 %</strong> al enviar recordatorios. La revisión Cochrane sobre mensajes al móvil (2013) halló que la asistencia pasaba del 67,8 % sin recordatorio al 78,6 % con recordatorio. En el ejemplo, reducir un 34 % las 60 ausencias son unas 20 citas recuperadas al mes, unos 800 USD.</li>
  <li><strong>Lista de espera.</strong> El recordatorio con confirmación hace que más pacientes avisen antes de faltar; si ese hueco se ofrece enseguida a la lista de espera, se ocupa. Cómo hacerlo: <a href="/blog/lista-de-espera-clinica-rellenar-huecos">rellenar los huecos de las cancelaciones</a>.</li>
</ol>
<p>Desconfía de promesas de reducciones del 60 % o el 70 % sin estudio detrás: la evidencia publicada apunta a mejoras de en torno a un tercio con recordatorios.</p>

<h2 id="calculadora">Hazlo con tus números</h2>
<p>La <a href="/calculadora-roi">calculadora de ROI</a> hace estas cuentas con tus datos. Y para las estrategias que más funcionan, lee la <a href="/blog/guia-2026-reducir-no-show">guía para reducir el no-show</a>.</p>
`,
  faqs: [
    {
      q: '¿Qué tasa de ausencias es normal en una clínica?',
      a: 'Varía mucho por especialidad y país. Una revisión de 105 estudios (Dantas et al., 2018) estima una media del 23 %, pero muchas clínicas privadas con recordatorios están bastante por debajo. Lo útil es medir la propia.',
    },
    {
      q: '¿Las cancelaciones con aviso cuentan como ausencias?',
      a: 'No. Una cancelación con antelación deja un hueco que se puede ocupar. La ausencia es cuando el paciente no viene sin avisar.',
    },
  ],
  sources: [
    { label: 'Dantas LF et al. No-shows in appointment scheduling: a systematic literature review. Health Policy. 2018', url: 'https://doi.org/10.1016/j.healthpol.2018.02.002' },
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
    { label: 'Gurol-Urganci I et al. Mobile phone messaging reminders for attendance at healthcare appointments. Cochrane Database Syst Rev. 2013', url: 'https://doi.org/10.1002/14651858.CD007458.pub3' },
  ],
};
