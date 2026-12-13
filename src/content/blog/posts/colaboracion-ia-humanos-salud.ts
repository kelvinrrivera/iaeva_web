import type { Post } from '../types';

export const post: Post = {
  slug: 'colaboracion-ia-humanos-salud',
  title: 'Colaboración IA + humanos en la clínica: cómo repartir el trabajo sin riesgos',
  description:
    'Qué hace la IA y qué hace el equipo en una recepción híbrida: traspaso de conversaciones, bandeja compartida, cuándo debe callar la IA y cómo encaja con el AI Act.',
  date: '2026-02-05',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Tendencias',
  tags: ['modelo híbrido', 'supervisión humana', 'traspaso a humano', 'recepción clínica'],
  coverImage: '/images/blog/doctor-using-iaeva.jpg',
  readingTime: '8 min de lectura',
  summary: [
    'En una recepción híbrida, la IA se encarga de lo repetitivo (citas, cambios, recordatorios) y el equipo de lo que necesita criterio o empatía.',
    'El traspaso es la pieza clave: la conversación pasa a una persona con todo el contexto y la IA deja de responder mientras atiende alguien.',
    'Una bandeja compartida permite ver todas las conversaciones, tomar el control, transferir a un compañero y devolver a la IA.',
    'El paciente siempre debe saber que habla con una IA y poder pedir una persona.',
  ],
  html: `
<h2 id="reparto">El reparto del trabajo</h2>
<table>
  <thead><tr><th>La IA</th><th>El equipo</th></tr></thead>
  <tbody>
    <tr><td>Dar, cambiar y cancelar citas</td><td>Dudas clínicas y posibles urgencias</td></tr>
    <tr><td>Recordatorios y confirmaciones</td><td>Quejas y situaciones delicadas</td></tr>
    <tr><td>Horarios, precios, dirección</td><td>Presupuestos que dependen de una exploración</td></tr>
    <tr><td>Avisar a la lista de espera</td><td>Pacientes que piden hablar con una persona</td></tr>
    <tr><td>Atender fuera de horario</td><td>Atención presencial</td></tr>
  </tbody>
</table>
<p>No es una cuestión de «IA contra recepcionistas». Es quitarle a recepción las decenas de mensajes iguales del día para que tenga tiempo para lo que solo puede hacer una persona.</p>

<h2 id="traspaso">El traspaso: la pieza que lo hace funcionar</h2>
<p>Un modelo híbrido falla cuando el paso de la IA a la persona es torpe: el paciente tiene que repetir todo, o la IA sigue contestando mientras la recepcionista escribe. Un buen traspaso tiene cuatro reglas:</p>
<ol>
  <li><strong>Disparadores claros</strong>: el paciente pide una persona, hay una consulta clínica, una queja, o la IA no sabe responder con los datos de la clínica.</li>
  <li><strong>Contexto completo</strong>: la persona ve toda la conversación y los datos de la cita.</li>
  <li><strong>La IA se calla</strong> mientras atiende una persona.</li>
  <li><strong>Vuelta a la IA</strong> cuando el equipo termina, para que siga con lo rutinario.</li>
</ol>

<h2 id="bandeja">La bandeja compartida</h2>
<p>En lugar de un móvil que pasa de mano en mano, todo el equipo ve las conversaciones en una bandeja: quién espera a una persona, quién está atendiendo, qué resolvió la IA. Desde ahí se puede <strong>atender</strong>, <strong>transferir</strong> a un compañero y <strong>devolver a la IA</strong>. Junto a la conversación, la ficha del paciente: visitas, última visita, ausencias y próxima cita.</p>

<h2 id="ai-act">Y el AI Act</h2>
<p>El AI Act exige supervisión humana formal (artículo 14) a los sistemas de alto riesgo, que en sanidad son por ejemplo los de triaje de urgencias. Un asistente de citas no lo es, pero aplicar el mismo principio, que una persona pueda intervenir siempre, es buena práctica y es lo que espera el paciente. La obligación que sí aplica a cualquier asistente es avisar de que es una IA (artículo 50). Lo explicamos en <a href="/blog/cumplir-ai-act-2026-clinicas">cómo cumplir el AI Act en una clínica</a>.</p>

<h2 id="medir">Cómo saber si el reparto funciona</h2>
<ul>
  <li><strong>Porcentaje de conversaciones resueltas por la IA</strong> sin intervención.</li>
  <li><strong>Tiempo de respuesta</strong> cuando la conversación pasa a una persona.</li>
  <li><strong>Motivos de traspaso</strong>: si muchos son por falta de información, completa los datos de la clínica.</li>
</ul>

<h2 id="iaeva">Con IAEVA</h2>
<p>IAEVA funciona así: la IA atiende por WhatsApp, y la bandeja compartida permite atender, transferir o devolver a la IA, que no interviene mientras atiende una persona. Más sobre los límites de la IA en <a href="/blog/que-puede-hacer-chatbot-clinica">qué puede y qué no puede hacer un chatbot en una clínica</a>.</p>
`,
  faqs: [
    {
      q: '¿Qué pasa si la IA y la recepcionista contestan a la vez?',
      a: 'En un sistema bien diseñado no ocurre: cuando una persona toma la conversación, la IA deja de responder hasta que se la devuelven.',
    },
    {
      q: '¿Cuántas conversaciones puede resolver la IA sola?',
      a: 'Depende de la clínica y de lo completos que estén sus datos (servicios, precios, horarios). Lo útil es medirlo el primer mes y revisar los motivos de traspaso.',
    },
  ],
  sources: [
    { label: 'Reglamento (UE) 2024/1689 de Inteligencia Artificial (arts. 14 y 50)', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
  ],
};
