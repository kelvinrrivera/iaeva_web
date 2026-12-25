import { CheckCheck } from 'lucide-react';
import type { Conversacion } from '@/content/conversaciones';

/**
 * Conversación de ejemplo, como se ve en el teléfono del paciente. Es una imagen, no un chat:
 * sin campo de texto ni botones que no hacen nada.
 */
const ChatEjemplo = ({ c, animar = false }: { c: Conversacion; animar?: boolean }) => (
  <figure className="mx-auto w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] bg-[#efeae2] text-left shadow-[0_2px_4px_rgba(14,72,78,0.12),0_32px_64px_-24px_rgba(14,72,78,0.45)]">
    <div className="flex items-center gap-3 bg-[#0b6156] px-4 py-3 text-white">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-semibold" aria-hidden="true">IA</span>
      <div>
        <p className="font-semibold leading-tight">{c.nombre}</p>
        <p className="text-sm text-white/85">Asistente con IA</p>
      </div>
    </div>
    <ol key={c.id} className="space-y-2.5 px-3 py-4">
      {c.mensajes.map((m, i) => (
        <li
          key={i}
          className={`flex ${m.de === 'paciente' ? 'justify-end' : 'justify-start'} ${animar ? 'motion-safe:animate-fade-in' : ''}`}
          style={animar ? { animationDelay: `${i * 140}ms`, animationFillMode: 'backwards' } : undefined}
        >
          <div className={`max-w-[86%] rounded-2xl px-3.5 py-2 text-[15px] leading-snug text-gray-900 shadow-sm ${m.de === 'paciente' ? 'rounded-tr-sm bg-[#d9fdd3]' : 'rounded-tl-sm bg-white'}`}>
            <span className="sr-only">{m.de === 'paciente' ? 'Paciente: ' : 'Asistente: '}</span>
            {m.texto}
            {m.opciones && (
              <ul className="mt-1.5 space-y-1">
                {m.opciones.map((o) => <li key={o} className="rounded-lg bg-[#eef6f5] px-2.5 py-1 font-medium text-[#0b6156]">{o}</li>)}
              </ul>
            )}
            <span className="mt-0.5 flex items-center justify-end gap-1 text-xs text-gray-600">
              {m.hora}
              {m.de === 'paciente' && <CheckCheck className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />}
            </span>
          </div>
        </li>
      ))}
    </ol>
    <figcaption className="px-4 pb-4 text-center text-xs text-gray-700">Conversación de ejemplo</figcaption>
  </figure>
);

export default ChatEjemplo;
