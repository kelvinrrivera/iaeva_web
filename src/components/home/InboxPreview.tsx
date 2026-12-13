/**
 * Vista previa estática de la bandeja de WhatsApp de la app.
 *
 * Sustituye a la antigua simulación de panel (AgentChatWindow), que mostraba medicación,
 * alergias y pruebas de los pacientes. IAEVA no guarda historia clínica: lo que ve
 * recepción es el nombre de WhatsApp, los datos de la ficha (visitas, última visita,
 * ausencias) y los controles para atender, transferir o devolver la conversación a la IA.
 */

const CONVERSATIONS = [
  { name: 'Pedro Antonio Matos', initials: 'PM', color: 'bg-sky-600', last: '¿Cuánto cuesta el blanqueamiento?', time: '09:41', waiting: true, active: true },
  { name: 'Lucía Herrera', initials: 'LH', color: 'bg-teal-600', last: 'Perfecto, el jueves a las 10:00', time: '09:12' },
  { name: '+52 55 1234 5678', initials: '52', color: 'bg-slate-500', last: 'Hola, ¿atienden los sábados?', time: '08:55' },
];

const Bubble = ({ from, children }: { from: 'patient' | 'ai'; children: React.ReactNode }) => (
  <div className={from === 'patient' ? 'flex justify-start' : 'flex justify-end'}>
    <p
      className={
        from === 'patient'
          ? 'max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2 text-[13px] text-gray-800 shadow-sm'
          : 'max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-100 px-3.5 py-2 text-[13px] text-gray-800 shadow-sm'
      }
    >
      {children}
    </p>
  </div>
);

const InboxPreview = () => (
  <figure
    className="rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden text-left"
    aria-label="Vista previa de la bandeja de WhatsApp de IAEVA"
  >
    <div className="grid md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)_12rem] min-h-[30rem]">
      {/* Lista */}
      <ul className="hidden md:block border-r border-gray-100 bg-gray-50/70">
        {CONVERSATIONS.map((c) => (
          <li key={c.name} className={c.active ? 'flex gap-2.5 px-3 py-3 bg-white border-l-2 border-iaeva-blue-dark' : 'flex gap-2.5 px-3 py-3'}>
            <span className={`${c.color} h-9 w-9 shrink-0 rounded-full text-white text-xs font-semibold flex items-center justify-center`} aria-hidden="true">
              {c.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-gray-900">{c.name}</span>
              <span className="block truncate text-xs text-gray-500">{c.last}</span>
              {c.waiting && <span className="mt-1 inline-block rounded bg-amber-100 px-1.5 text-[10px] font-semibold text-amber-800">Espera a una persona</span>}
            </span>
          </li>
        ))}
      </ul>

      {/* Conversación */}
      <div className="flex flex-col bg-[#efeae2]">
        <div className="flex items-center justify-between gap-2 bg-white px-4 py-2.5 border-b border-gray-100">
          <p className="text-sm font-semibold text-gray-900">Pedro Antonio Matos</p>
          <p className="text-[11px] text-gray-500">Asistente con IA activo</p>
        </div>
        <div className="flex-1 space-y-2.5 p-4">
          <Bubble from="patient">Hola, quería cambiar mi cita del martes</Bubble>
          <Bubble from="ai">
            Te atiende el asistente con IA de Clínica Sonrisa 🤖. Si prefieres hablar con una persona del equipo,
            dímelo. Hola, Pedro: tengo libre el jueves a las 10:00 o a las 16:30. ¿Cuál te viene mejor?
          </Bubble>
          <Bubble from="patient">El jueves a las 10. ¿Y cuánto cuesta el blanqueamiento?</Bubble>
          <Bubble from="ai">
            Listo, tu cita queda el jueves a las 10:00. Sobre el blanqueamiento, te paso con recepción para darte el
            presupuesto.
          </Bubble>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-amber-200 bg-amber-50 px-4 py-2.5">
          <p className="mr-auto text-xs font-semibold text-amber-900">Espera a una persona</p>
          <span className="rounded-lg bg-iaeva-blue-dark px-3 py-1.5 text-xs font-semibold text-white">Atender yo</span>
          <span className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800">Transferir</span>
          <span className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800">Devolver a la IA</span>
        </div>
      </div>

      {/* Ficha */}
      <aside className="hidden lg:block border-l border-gray-100 p-4 text-[13px]">
        <span className="mx-auto h-14 w-14 rounded-full bg-sky-600 text-white font-semibold flex items-center justify-center" aria-hidden="true">PM</span>
        <p className="mt-2 text-center font-semibold text-gray-900">Pedro Antonio Matos</p>
        <p className="text-center text-xs text-gray-500">Paciente registrado</p>
        <dl className="mt-5 space-y-3">
          <div><dt className="text-xs text-gray-500">Visitas</dt><dd className="font-semibold text-gray-900">4</dd></div>
          <div><dt className="text-xs text-gray-500">Última visita</dt><dd className="font-semibold text-gray-900">21 sept 2026</dd></div>
          <div><dt className="text-xs text-gray-500">No vino</dt><dd className="font-semibold text-gray-900">1 vez</dd></div>
          <div><dt className="text-xs text-gray-500">Próxima cita</dt><dd className="font-semibold text-gray-900">Jueves, 10:00</dd></div>
        </dl>
      </aside>
    </div>
    <figcaption className="sr-only">
      Recepción ve las conversaciones con el nombre de WhatsApp de cada paciente y los datos de su ficha. Cuando el
      asistente pide ayuda, una persona puede atender, transferir la conversación a un compañero o devolvérsela a la IA.
    </figcaption>
  </figure>
);

export default InboxPreview;
