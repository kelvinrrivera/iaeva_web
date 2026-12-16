import type { Post } from '../types';

export const post: Post = {
  slug: 'ia-vs-call-center-costes-2026',
  title: 'IA y equipo humano: el modelo híbrido para la recepción de la clínica en 2026',
  description:
    'Recepción propia, call center externo o asistente con IA: qué cuesta cada opción, qué cubre y por qué el modelo híbrido suele ser el más eficiente.',
  date: '2026-01-15',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Gestión Médica',
  tags: ['call center clínica', 'costes recepción', 'modelo híbrido', 'asistente IA'],
  coverImage: '/images/blog/ai_vs_call_center_comparison.png',
  readingTime: '8 min de lectura',
  summary: [
    'Hay tres formas de cubrir la recepción a distancia: más personal propio, un call center externo o un asistente con IA.',
    'El personal propio conoce la clínica pero tiene horario; el call center amplía horario pero no conoce a tus pacientes y cobra por minuto o llamada; la IA atiende 24/7 a coste fijo pero solo lo administrativo.',
    'El modelo híbrido combina lo mejor: la IA resuelve citas y recordatorios y el equipo propio se queda con lo que necesita una persona.',
    'Compara con tus propios números: volumen de contactos, horario que quieres cubrir y coste por hora de recepción.',
  ],
  html: `
<h2 id="opciones">Las tres opciones</h2>
<table>
  <thead><tr><th></th><th>Personal propio</th><th>Call center externo</th><th>Asistente con IA</th></tr></thead>
  <tbody>
    <tr><td>Horario</td><td>El del contrato</td><td>Ampliado, según lo que pagues</td><td>24/7</td></tr>
    <tr><td>Conoce la clínica</td><td>Sí</td><td>Poco</td><td>Lo que configures (servicios, precios, agenda)</td></tr>
    <tr><td>Coste</td><td>Fijo, por persona</td><td>Variable, por minuto o por llamada</td><td>Cuota fija mensual</td></tr>
    <tr><td>Picos de demanda</td><td>Se satura</td><td>Depende del contrato</td><td>Atiende en paralelo</td></tr>
    <tr><td>Criterio y empatía</td><td>Sí</td><td>Variable</td><td>No para casos complejos: deriva</td></tr>
  </tbody>
</table>

<h2 id="cuentas">Cómo hacer las cuentas</h2>
<p>No te fíes de comparativas con cifras genéricas: los sueldos, las tarifas y el volumen cambian mucho entre países y clínicas. Haz estas tres cuentas con tus datos:</p>
<ol>
  <li><strong>Coste por contacto atendido hoy</strong> = coste mensual de recepción dedicada a teléfono y mensajes ÷ contactos atendidos al mes.</li>
  <li><strong>Contactos perdidos</strong> = llamadas no contestadas + mensajes respondidos tarde o fuera de horario.</li>
  <li><strong>Parte automatizable</strong> = porcentaje de contactos que son pedir, cambiar o confirmar cita, o preguntar horarios y precios.</li>
</ol>
<p>Si la parte automatizable es alta (suele serlo), la IA libera horas de recepción y recupera los contactos fuera de horario. Si la mayoría de contactos son clínicos o complejos, el ahorro será menor.</p>

<h2 id="hibrido">Por qué el modelo híbrido</h2>
<p>El call center amplía horario, pero no conoce a tus pacientes ni tu agenda y cobra más cuanto más se usa. La IA conoce tu agenda y no tiene horario, pero no debe tratar asuntos clínicos ni delicados. Tu equipo tiene criterio, pero no puede estar en todas partes. El modelo híbrido asigna cada cosa a quien la hace mejor:</p>
<ul>
  <li><strong>IA</strong>: citas, cambios, recordatorios, lista de espera, preguntas frecuentes, a cualquier hora.</li>
  <li><strong>Equipo propio</strong>: dudas clínicas, urgencias, quejas, presupuestos, atención presencial.</li>
</ul>
<p>Cómo se reparte el trabajo en la práctica: <a href="/blog/colaboracion-ia-humanos-salud">colaboración IA + humanos en la clínica</a>.</p>

<h2 id="iaeva">Con IAEVA</h2>
<p>IAEVA cuesta de 39 a 149 USD al mes según el tamaño de la clínica, sin permanencia, y se puede <a href="https://app.iaeva.com/signup">probar 14 días gratis</a>. Para estimar el retorno con tus números, usa la <a href="/calculadora-roi">calculadora de ROI</a>.</p>
`,
  faqs: [
    {
      q: '¿Un asistente con IA sustituye a un call center?',
      a: 'Para lo administrativo (citas, cambios, recordatorios, información) puede hacerlo a coste fijo y 24/7. Para urgencias y asuntos que requieren criterio, el asistente debe derivar a una persona del equipo.',
    },
    {
      q: '¿Qué parte de los contactos de una clínica se puede automatizar?',
      a: 'Depende de la clínica. Revisa una semana de llamadas y mensajes y cuenta cuántos son pedir, cambiar o confirmar citas o preguntar horarios y precios: esa es la parte automatizable.',
    },
  ],
  sources: [],
};
