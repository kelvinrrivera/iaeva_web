import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  BUSY,
  CLINIC,
  DEFAULT_HOUR,
  HOURS,
  PATIENT,
  buildSituations,
  type AgendaState,
  type Hour,
  type InboxState,
  type Message,
  type SituationId,
} from '@/content/como-funciona';

const STEP_MS = 4200;

/** La conversación a un lado y lo que ocurre dentro de la clínica al otro, siempre en el mismo paso. */
const ConversationDemo = () => {
  const [situationId, setSituationId] = useState<SituationId>('cita');
  const [hour, setHour] = useState<Hour>(DEFAULT_HOUR);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const situations = useMemo(() => buildSituations(hour), [hour]);
  const situation = situations.find((s) => s.id === situationId) ?? situations[0];
  const last = situation.steps.length - 1;
  const step = situation.steps[index];
  const messages = situation.steps.slice(0, index + 1).flatMap((s) => (s.message ? [s.message] : []));

  useEffect(() => {
    if (!playing) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setIndex((i) => i + 1), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, index, last]);

  // Solo se mueve el chat: la página no salta bajo el dedo de quien lee.
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ top: index === 0 ? 0 : el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [index, situationId]);

  const go = (next: number) => {
    setPlaying(false);
    setIndex(Math.min(last, Math.max(0, next)));
  };

  const pickSituation = (id: SituationId) => {
    setPlaying(false);
    setSituationId(id);
    setIndex(0);
  };

  const pickHour = (h: Hour) => {
    setPlaying(false);
    setHour(h);
    setIndex((i) => Math.max(i, 2));
  };

  return (
    <div>
      <div role="group" aria-label="Elige qué escribe el paciente" className="flex flex-wrap gap-2">
        {situations.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === situationId}
            onClick={() => pickSituation(s.id)}
            className={cn(
              'min-h-11 rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iaeva-blue-dark',
              s.id === situationId
                ? 'bg-iaeva-blue-dark text-white'
                : 'bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:ring-iaeva-blue-dark',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 lg:grid-cols-2">
        <div className="flex flex-col bg-[#E9F1EE]">
          <div className="flex items-center gap-3 bg-iaeva-purple px-5 py-3 text-white">
            <img src="/logo/icon.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full bg-white object-contain p-1" />
            <div>
              <p className="font-semibold leading-tight">{CLINIC}</p>
              <p className="text-xs text-white/80">Lo que ve el paciente en WhatsApp</p>
            </div>
          </div>
          <div
            ref={chatRef}
            tabIndex={0}
            role="log"
            aria-label="Conversación de WhatsApp"
            className="h-[23rem] space-y-3 overflow-y-auto overscroll-contain p-4 lg:h-[32rem]"
          >
            {messages.map((m, i) => (
              <Bubble key={`${situationId}-${i}`} message={m} selected={index >= 2 ? hour : undefined} onHour={pickHour} />
            ))}
          </div>
        </div>

        <div className="flex flex-col p-5 md:p-7">
          <p className="text-sm font-medium text-gray-500">
            Lo que pasa en tu clínica, paso {index + 1} de {situation.steps.length}
          </p>
          <div aria-live="polite" className="mt-2 min-h-[9.5rem] md:min-h-[8.5rem]">
            <h2 className="font-display text-xl font-bold text-gray-900 md:text-2xl">{step.title}</h2>
            <p className="mt-2 leading-relaxed text-gray-700">{step.detail}</p>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Paso anterior"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-gray-300 hover:ring-iaeva-blue-dark disabled:opacity-40"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            {index < last ? (
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-iaeva-blue-dark px-4 font-semibold text-white hover:bg-sky-800 sm:px-6"
              >
                Siguiente
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => go(0)}
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-iaeva-blue-dark px-4 font-semibold text-white hover:bg-sky-800 sm:px-6"
              >
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
                Volver al principio
              </button>
            )}
            {index < last && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-1 font-medium text-gray-700 hover:text-iaeva-blue-dark sm:px-3"
              >
                {playing ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
                {playing ? 'Pausar' : 'Ver seguido'}
              </button>
            )}
          </div>

          <div className="mt-6">
            {situation.panel === 'agenda' ? (
              <Agenda state={step.agenda ?? 'reposo'} hour={hour} chosen={index >= 2} />
            ) : (
              <Inbox state={step.inbox ?? 'iaeva'} preview={messages[messages.length - 1]?.text ?? ''} />
            )}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-500">Ejemplo con una clínica y una paciente inventadas.</p>
    </div>
  );
};

const Bubble = ({ message, selected, onHour }: { message: Message; selected?: Hour; onHour: (h: Hour) => void }) => {
  const mine = message.author === 'paciente';
  return (
    <div className={cn('flex motion-safe:animate-fade-in', mine ? 'justify-end' : 'justify-start')}>
      <div className={cn('max-w-[86%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug text-gray-900', mine ? 'rounded-br-md bg-[#D3F3DD]' : 'rounded-bl-md bg-white')}>
        <span className="sr-only">{mine ? 'Paciente: ' : message.author === 'equipo' ? 'Equipo: ' : 'IAEVA: '}</span>
        {message.author === 'equipo' && <p className="mb-1 text-xs font-semibold text-iaeva-purple">Escribe una persona</p>}
        <p className="whitespace-pre-line">{message.text}</p>
        {message.hours && (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {message.hours.map((h) => (
              <button
                key={h}
                type="button"
                aria-pressed={selected === h}
                aria-label={`Elegir las ${h}`}
                onClick={() => onHour(h)}
                className={cn(
                  'min-h-11 rounded-lg text-sm font-semibold ring-1 ring-inset',
                  selected === h ? 'bg-iaeva-blue-dark text-white ring-iaeva-blue-dark' : 'text-iaeva-blue-dark ring-iaeva-blue-dark/40 hover:bg-iaeva-bg-light',
                )}
              >
                {h}
              </button>
            ))}
          </div>
        )}
        {message.buttons && (
          <ul className="mt-3 divide-y divide-gray-200 border-t border-gray-200 text-center text-sm font-medium text-iaeva-blue-dark">
            {message.buttons.map((b) => (
              <li key={b} className="py-2">{b}</li>
            ))}
          </ul>
        )}
        <p className="mt-1 text-right text-[11px] text-gray-500">{message.time}</p>
      </div>
    </div>
  );
};

const Agenda = ({ state, hour, chosen }: { state: AgendaState; hour: Hour; chosen: boolean }) => {
  const booked = state === 'reservada' || state === 'recordada';
  const rows = [
    { hour: BUSY[0].hour, busy: BUSY[0].label },
    ...HOURS.map((h) => ({ hour: h as string, busy: undefined as string | undefined })),
    { hour: BUSY[1].hour, busy: BUSY[1].label },
  ];
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-gray-900">Agenda del jueves por la tarde</p>
      <ul className="space-y-1.5">
        {rows.map((r) => {
          const isMine = r.hour === hour;
          const isBooked = booked && isMine;
          const isPending = !booked && chosen && isMine;
          return (
            <li key={r.hour} className="grid grid-cols-[3.25rem_1fr] items-center gap-3 text-sm">
              <span className="tabular-nums text-gray-500">{r.hour}</span>
              <span
                className={cn(
                  'flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 py-1.5 transition-colors duration-300',
                  r.busy && 'bg-gray-100 text-gray-500',
                  !r.busy && !isBooked && state === 'reposo' && 'text-gray-500 ring-1 ring-inset ring-gray-200',
                  !r.busy && !isBooked && state === 'buscando' && 'bg-iaeva-bg-light text-iaeva-blue-dark ring-1 ring-inset ring-iaeva-blue',
                  !r.busy && !isBooked && booked && 'text-gray-500 ring-1 ring-inset ring-gray-200',
                  isPending && 'ring-2 ring-iaeva-blue-dark',
                  isBooked && 'bg-iaeva-purple font-semibold text-white',
                )}
              >
                {r.busy ?? (isBooked ? `${PATIENT}, limpieza` : isPending ? 'Elegido, sin confirmar' : 'Libre')}
                {isBooked && <span className="text-xs font-medium text-white/90">{state === 'recordada' ? 'Recordatorio enviado' : 'Nueva'}</span>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const INBOX: Record<InboxState, { label: string; tone: string }> = {
  iaeva: { label: 'La lleva IAEVA', tone: 'bg-iaeva-bg-light text-iaeva-blue-dark' },
  pendiente: { label: 'Esperando a tu equipo', tone: 'bg-amber-100 text-amber-900' },
  equipo: { label: 'La lleva Ana, IA en pausa', tone: 'bg-iaeva-purple text-white' },
};

const Inbox = ({ state, preview }: { state: InboxState; preview: string }) => (
  <div>
    <p className="mb-2 text-sm font-semibold text-gray-900">Bandeja de tu equipo</p>
    <div className={cn('rounded-lg p-4 ring-1 ring-inset transition-colors duration-300', state === 'pendiente' ? 'bg-amber-50 ring-amber-300' : 'ring-gray-200')}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-gray-900">{PATIENT}</p>
        <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', INBOX[state].tone)}>{INBOX[state].label}</span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-gray-600">{preview}</p>
    </div>
    <div className="mt-2 rounded-lg p-4 text-sm text-gray-500 ring-1 ring-inset ring-gray-200">
      <p className="font-medium text-gray-700">Otros pacientes</p>
      <p className="mt-1">IAEVA sigue respondiendo en las demás conversaciones.</p>
    </div>
  </div>
);

export default ConversationDemo;
