import type { Post } from '../types';

export const post: Post = {
  slug: 'que-puede-hacer-chatbot-clinica',
  title: 'Qué puede hacer (y qué no) un chatbot con IA en una clínica',
  description:
    'Límites de un asistente con IA en sanidad: citas, horarios y precios sí; diagnóstico, triaje y consejos médicos no. Por qué importa para el paciente y para el AI Act.',
  date: '2026-12-13',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Tecnología Sanitaria',
  tags: ['chatbot sanidad', 'IA en clínicas', 'triaje', 'AI Act', 'seguridad del paciente'],
  coverImage: '/images/blog/covers/que-puede-hacer-chatbot-clinica.webp',
  readingTime: '8 min de lectura',
  summary: [
    'Un chatbot de clínica debe limitarse a lo administrativo: citas, cambios, recordatorios, horarios, precios y preguntas frecuentes.',
    'No debe diagnosticar, recomendar tratamientos ni decidir qué es urgente: eso es criterio clínico y, en el caso del triaje, lo convertiría en un sistema de alto riesgo según el AI Act.',
    'Ante cualquier consulta clínica o posible urgencia, debe pasar la conversación a una persona y recordar el número de emergencias.',
    'Siempre debe decir que es una IA y permitir hablar con una persona.',
  ],
  html: `
<h2 id="la-linea">La línea: administrativo sí, clínico no</h2>
<p>La pregunta útil no es si la IA «sabe» de medicina, sino qué debe hacer un sistema que habla con pacientes sin que nadie lo supervise en tiempo real. La respuesta prudente es que se limite a lo que no requiere criterio clínico.</p>
<table>
  <thead><tr><th>Sí debe hacer</th><th>No debe hacer</th></tr></thead>
  <tbody>
    <tr><td>Dar, cambiar y cancelar citas con la agenda real</td><td>Valorar síntomas o decir si algo «es grave»</td></tr>
    <tr><td>Recordar citas y pedir confirmación</td><td>Decidir quién tiene prioridad por gravedad (triaje)</td></tr>
    <tr><td>Informar de horarios, precios, dirección y qué traer</td><td>Recomendar tratamientos, medicación o dosis</td></tr>
    <tr><td>Avisar a la lista de espera de un hueco libre</td><td>Interpretar resultados o informes</td></tr>
    <tr><td>Pasar la conversación a una persona</td><td>Hacerse pasar por una persona</td></tr>
  </tbody>
</table>

<h2 id="por-que">Por qué esa línea</h2>
<h3>Seguridad del paciente</h3>
<p>Los modelos de lenguaje pueden dar respuestas convincentes y equivocadas. En una consulta sobre horarios, un error es una molestia; en una pregunta sobre un dolor en el pecho, puede ser grave. Un asistente que no opina sobre síntomas elimina ese riesgo de raíz.</p>
<h3>El AI Act</h3>
<p>El Reglamento europeo de Inteligencia Artificial considera de <strong>alto riesgo</strong> los sistemas destinados a evaluar y clasificar llamadas de emergencia o a establecer prioridades en la atención sanitaria de urgencia (anexo III). Un sistema de alto riesgo necesita gestión de riesgos, documentación técnica, registro y supervisión humana formal. Tras el Ómnibus Digital, esas obligaciones se aplican desde diciembre de 2027. Un asistente que solo gestiona citas es de <strong>riesgo limitado</strong>: su obligación principal es la transparencia.</p>
<h3>Producto sanitario</h3>
<p>Un software cuya finalidad sea diagnosticar o proponer tratamientos puede considerarse producto sanitario según el Reglamento (UE) 2017/745, con su propio marcado y evaluación. Un asistente administrativo no lo es.</p>

<h2 id="derivar">Cómo derivar bien</h2>
<ul>
  <li><strong>Detectar y no opinar.</strong> Si el mensaje habla de síntomas, dolor, medicación o resultados, el asistente no responde sobre el fondo.</li>
  <li><strong>Emergencias primero.</strong> Si hay señales de urgencia, recuerda el número de emergencias del país (112 en España; 911 en México y República Dominicana; 107 para emergencias médicas en Argentina; 123 en Colombia; 131 para ambulancias en Chile).</li>
  <li><strong>Pasar a una persona con contexto.</strong> La conversación llega a recepción con todo lo hablado, para que nadie pregunte dos veces.</li>
  <li><strong>Callar mientras atiende una persona.</strong> Si alguien del equipo toma la conversación, la IA no interviene hasta que se la devuelvan.</li>
</ul>

<h2 id="transparencia">Transparencia: decir que es una IA</h2>
<p>Desde el 2 de agosto de 2026, el artículo 50 del AI Act obliga a informar a la persona de que interactúa con una IA, de forma clara y en la primera interacción. La AESIA lo resume así: deben avisarte si hablas con una IA y tienen prohibido fingir que son humanos. En la práctica, un primer mensaje como este cumple:</p>
<blockquote>Te atiende el asistente con IA de Clínica Sonrisa 🤖. Si prefieres hablar con una persona del equipo, dímelo.</blockquote>
<p>Más detalle en <a href="/blog/cumplir-ai-act-2026-clinicas">cómo cumplir el AI Act en una clínica</a>.</p>

<h2 id="iaeva">Cómo lo aplica IAEVA</h2>
<p>IAEVA está diseñado con esta línea: gestiona agenda y recepción, no opina sobre síntomas, da el número oficial de emergencias y avisa al equipo, y siempre se presenta como IA, sin que la clínica pueda desactivarlo. Las medidas completas están en <a href="/cumplimiento-normativo">cumplimiento normativo</a>.</p>
`,
  faqs: [
    {
      q: '¿Un chatbot puede decirle a un paciente si debe ir a urgencias?',
      a: 'No debería. Decidir si algo es urgente es triaje, que requiere criterio clínico y, en la UE, convertiría el sistema en uno de alto riesgo. Lo correcto es recordar el número de emergencias y pasar la conversación a una persona.',
    },
    {
      q: '¿Puede responder preguntas sobre la preparación de una prueba?',
      a: 'Puede dar las instrucciones generales que la clínica haya escrito y aprobado, como el ayuno previo. Las dudas personales sobre esas instrucciones deben pasar a un profesional.',
    },
    {
      q: '¿Es obligatorio decir que es una IA aunque el paciente no pregunte?',
      a: 'En la Unión Europea, sí, desde el 2 de agosto de 2026: el aviso debe darse en la primera interacción, salvo que sea evidente para una persona razonablemente informada.',
    },
  ],
  sources: [
    { label: 'Reglamento (UE) 2024/1689 de Inteligencia Artificial (art. 50 y anexo III)', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
    { label: 'AESIA: derechos de la ciudadanía y artículo 50', url: 'https://aesia.digital.gob.es/storage/media/derechosciudadania-art50.pdf' },
    { label: 'Reglamento (UE) 2017/745 sobre productos sanitarios', url: 'https://eur-lex.europa.eu/eli/reg/2017/745/oj' },
  ],
};
