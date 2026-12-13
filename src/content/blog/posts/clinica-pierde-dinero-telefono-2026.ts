import type { Post } from '../types';

export const post: Post = {
  slug: 'clinica-pierde-dinero-telefono-2026',
  title: 'Por qué tu clínica pierde pacientes en el teléfono (y cómo arreglarlo en 2026)',
  description:
    'Llamadas sin contestar, horario limitado y recepción saturada: por qué el teléfono hace perder pacientes nuevos y cómo pasar las citas a WhatsApp sin perder el trato humano.',
  date: '2026-01-12',
  updated: '2026-12-13',
  authorId: 'kelvin',
  category: 'Gestión Médica',
  tags: ['llamadas perdidas', 'recepción clínica', 'pacientes nuevos', 'WhatsApp citas'],
  coverImage: '/images/blog/receptionist_overwhelmed_phone.png',
  readingTime: '7 min de lectura',
  summary: [
    'El teléfono solo funciona cuando alguien puede cogerlo: fuera de horario, en la hora punta o mientras recepción atiende a alguien en el mostrador, se pierden llamadas.',
    'Un paciente nuevo que no consigue cita suele probar en otra clínica; el coste no se ve, pero existe.',
    'Pasar la petición de citas a WhatsApp permite atender a todos a la vez y a cualquier hora, con un asistente que da la cita y una persona para lo demás.',
    'Mide tus llamadas perdidas antes de decidir: la mayoría de centralitas y operadores lo registran.',
  ],
  html: `
<h2 id="el-problema">El problema no es la recepcionista, es el canal</h2>
<p>Una persona solo puede atender una llamada a la vez. Si está con un paciente en el mostrador, con otra llamada o fuera de horario, la llamada siguiente se pierde. Y las llamadas no llegan repartidas: se concentran a primera hora y después de comer, justo cuando recepción está más ocupada.</p>

<h2 id="cuanto">Cuánto se pierde</h2>
<p>No hay una cifra universal y desconfía de quien te la dé: depende de tu volumen, tu horario y tu equipo. Lo que sí puedes hacer es medirlo. La mayoría de centralitas y operadores registran las llamadas no contestadas. Con ese dato:</p>
<blockquote><strong>Pacientes perdidos al mes ≈ llamadas perdidas × porcentaje de llamadas que eran para pedir cita × porcentaje que no vuelve a llamar</strong></blockquote>
<p>Multiplicado por el valor de un paciente nuevo (no solo la primera cita, sino las siguientes), sale lo que cuesta el canal. Para el otro gran agujero, las ausencias, mira <a href="/blog/coste-ausencias-pacientes-calculo">cómo calcular su coste</a>.</p>

<h2 id="por-que-whatsapp">Por qué WhatsApp lo resuelve mejor que más teléfono</h2>
<ul>
  <li><strong>Es asíncrono.</strong> El paciente escribe cuando le viene bien y nadie tiene que estar libre en ese segundo.</li>
  <li><strong>Escala.</strong> Un asistente puede atender muchas conversaciones a la vez, también de noche.</li>
  <li><strong>Queda por escrito.</strong> Día, hora y dirección quedan en el chat del paciente.</li>
  <li><strong>Es el canal que ya usan tus pacientes</strong> en España y Latinoamérica.</li>
</ul>

<h2 id="sin-perder-trato">Sin perder el trato humano</h2>
<p>El miedo habitual es que el paciente sienta que habla con una máquina. Dos reglas lo evitan: que el asistente diga desde el principio que es una IA y ofrezca hablar con una persona, y que el traspaso a recepción sea inmediato cuando hace falta. Así funciona el <a href="/blog/colaboracion-ia-humanos-salud">modelo híbrido IA + equipo</a>.</p>

<h2 id="pasos">Cómo hacer la transición</h2>
<ol>
  <li>Pon tu número de WhatsApp en la web, Google Business Profile y redes, junto o en lugar del teléfono para citas.</li>
  <li>Añade un mensaje en el contestador: «para pedir o cambiar cita, escríbenos por WhatsApp al…».</li>
  <li>Configura el asistente con tus servicios, horarios y profesionales.</li>
  <li>Mantén el teléfono para urgencias y para quien lo prefiera.</li>
</ol>
<p>IAEVA es un asistente de WhatsApp para clínicas que da citas con tu agenda a cualquier hora. Más en <a href="/recepcionista-virtual-medica">recepcionista virtual para clínicas</a>.</p>
`,
  faqs: [
    {
      q: '¿Los pacientes mayores usarán WhatsApp para pedir cita?',
      a: 'Muchos ya lo usan a diario. Un asistente que entiende mensajes escritos con naturalidad y notas de voz lo pone más fácil. Y el teléfono puede seguir disponible para quien lo prefiera.',
    },
    {
      q: '¿Tengo que quitar el teléfono?',
      a: 'No. Lo práctico es dirigir las peticiones de cita a WhatsApp y mantener el teléfono para urgencias y casos que lo necesiten.',
    },
  ],
  sources: [
    { label: 'WhatsApp Business: diferencias entre WhatsApp y WhatsApp Business', url: 'https://business.whatsapp.com/whatsapp-vs-whatsapp-business' },
  ],
};
