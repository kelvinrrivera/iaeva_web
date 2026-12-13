import type { Post } from '../types';

export const post: Post = {
  slug: 'ventajas-asistente-virtual-ia-gestion-citas',
  title: '10 ventajas de implementar un asistente virtual con IA en la gestión de citas',
  description:
    'Las ventajas reales de un asistente virtual con IA para citas médicas (atención 24/7, menos ausencias, lista de espera, recepción liberada) y los límites que conviene conocer.',
  date: '2025-05-15',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Tecnología Sanitaria',
  tags: ['asistente virtual', 'IA en salud', 'citas médicas', 'gestión de citas'],
  coverImage: '/images/blog/covers/ventajas-asistente-virtual-ia-gestion-citas.webp',
  readingTime: '9 min de lectura',
  summary: [
    'Un asistente virtual con IA atiende a los pacientes por WhatsApp a cualquier hora y da citas con la agenda real.',
    'Sus ventajas principales: no se pierden citas fuera de horario, menos ausencias gracias a los recordatorios y huecos ocupados con la lista de espera.',
    'Libera a recepción de lo repetitivo para que se ocupe de lo que necesita a una persona.',
    'Tiene límites: no debe tratar asuntos clínicos y debe decir siempre que es una IA.',
  ],
  html: `
<h2 id="ventajas">Las 10 ventajas</h2>
<h3>1. Atención a cualquier hora</h3>
<p>Muchos pacientes piden cita por la noche o el fin de semana. El asistente responde en el momento y la cita queda reservada, en lugar de esperar al día siguiente.</p>
<h3>2. Ningún paciente esperando</h3>
<p>Atiende muchas conversaciones a la vez. En hora punta, nadie se queda sin respuesta porque recepción está ocupada.</p>
<h3>3. Menos ausencias</h3>
<p>Los recordatorios son la medida con más evidencia: una revisión de 29 estudios encontró una reducción relativa media de las ausencias del 34 % (Hasvold y Wootton, 2011). Ver <a href="/blog/automatizacion-reduce-ausencias-clinicas">lo que dice la evidencia</a>.</p>
<h3>4. Huecos de cancelación ocupados</h3>
<p>Cuando alguien cancela, el asistente avisa a la lista de espera y reserva al primero que confirma. Ver <a href="/blog/lista-de-espera-clinica-rellenar-huecos">cómo funciona</a>.</p>
<h3>5. Cambiar una cita sin llamar</h3>
<p>Si el paciente puede cambiar su cita por WhatsApp, avisa en lugar de faltar.</p>
<h3>6. Recepción libre para lo importante</h3>
<p>Lo repetitivo (pedir, cambiar, confirmar, preguntar horarios) lo hace el asistente. Recepción se queda con la atención presencial, las dudas complejas y los pacientes que necesitan a una persona.</p>
<h3>7. Una sola agenda</h3>
<p>Las citas se escriben directamente en la agenda, o en el programa de gestión mediante integración, sin copiarlas a mano. Ver <a href="/blog/integrar-whatsapp-software-gestion-clinica">integrar WhatsApp con tu software</a>.</p>
<h3>8. Respuestas coherentes</h3>
<p>Precios, horarios e instrucciones salen siempre de la misma información configurada por la clínica.</p>
<h3>9. Notas de voz y lenguaje natural</h3>
<p>Un asistente con IA entiende «¿me podéis pasar lo del martes al jueves por la tarde?» o una nota de voz, algo que un menú de botones no resuelve.</p>
<h3>10. Datos para decidir</h3>
<p>Cuántas citas entran por WhatsApp, a qué horas, cuántas ausencias y cuántos traspasos a una persona: información para ajustar horarios y equipo.</p>

<h2 id="limites">Los límites que conviene conocer</h2>
<ul>
  <li><strong>No es un profesional sanitario.</strong> No debe valorar síntomas, recomendar tratamientos ni decidir urgencias. Ver <a href="/blog/que-puede-hacer-chatbot-clinica">qué puede y qué no puede hacer</a>.</li>
  <li><strong>Debe decir que es una IA.</strong> Obligatorio en la UE desde el 2 de agosto de 2026 (artículo 50 del AI Act).</li>
  <li><strong>Depende de la configuración.</strong> Si faltan datos de la clínica, deriva más a recepción.</li>
</ul>

<h2 id="iaeva">IAEVA</h2>
<p>IAEVA es un asistente virtual con IA para el WhatsApp de clínicas: da citas, envía recordatorios, gestiona la lista de espera y pasa a tu equipo lo que necesita una persona. Disponible en España, México, Colombia, Argentina, Chile y República Dominicana. <a href="https://app.iaeva.com/signup">Pruébalo 7 días gratis</a>.</p>
`,
  faqs: [
    {
      q: '¿Qué diferencia hay entre un asistente virtual con IA y un chatbot?',
      a: 'Un chatbot clásico sigue un menú de opciones. Un asistente con IA entiende mensajes escritos con naturalidad y notas de voz, y responde con la información y la agenda de la clínica.',
    },
    {
      q: '¿Los pacientes aceptan hablar con un asistente virtual?',
      a: 'La mayoría solo quiere resolver su cita rápido. Lo importante es que sepan desde el principio que es una IA y que puedan pedir una persona en cualquier momento.',
    },
  ],
  sources: [
    { label: 'Hasvold PE, Wootton R. Use of telephone and SMS reminders to improve attendance at hospital appointments: a systematic review. J Telemed Telecare. 2011', url: 'https://doi.org/10.1258/jtt.2011.110707' },
    { label: 'Reglamento (UE) 2024/1689 de Inteligencia Artificial', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
  ],
};
