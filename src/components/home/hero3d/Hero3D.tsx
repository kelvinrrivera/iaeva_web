import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { SIGNUP_URL } from '@/config/app-urls';
import { cn } from '@/lib/utils';
import { daylightAt, formatHour, isDark, isTwilight, isOpen, OPENS, wrapHour } from './daylight';
import type { ClinicScene } from './scene';

/**
 * Portada: una maqueta de clínica con la luz de la hora real de quien la visita. Al bajar,
 * el mensaje de un paciente entra por la puerta y acaba siendo una cita en la agenda.
 *
 * El texto es HTML y se pinta desde el primer momento. three.js se descarga después, y si
 * no hay WebGL, se pide menos movimiento o ahorro de datos, queda la imagen fija con el
 * mismo relato en vertical.
 */
const CHAPTERS: { from: number; to: number; title: string; text: string }[] = [
  { from: 0.13, to: 0.3, title: 'Un paciente te escribe', text: 'Quiere una limpieza el jueves. Si nadie le contesta, puede que pregunte en otra clínica.' },
  { from: 0.385, to: 0.52, title: 'IAEVA le responde al momento', text: 'Le dice que es una IA y le ofrece solo los horarios que tienes libres.' },
  { from: 0.585, to: 0.77, title: 'La cita entra en tu agenda', text: 'El paciente elige las 16:15 y confirma. Nadie de tu equipo ha tenido que parar lo que estaba haciendo.' },
];
const LAST_FROM = 0.89;
/** Tramo del recorrido en el que pasa la noche. */
const DAWN: [number, number] = [0.79, 0.93];

/**
 * El prerenderizado se hace una vez y vale para todas las horas: guarda la portada de día y
 * un guion mínimo que, al abrir la página, pone el cielo de la hora real antes de pintar.
 * Así no hay fogonazo de día a noche mientras carga la aplicación.
 */
const PRERENDER = typeof navigator !== 'undefined' && navigator.webdriver && !window.location.search.includes('hora=');
const SKY_SCRIPT = `(function(s){var h=new Date().getHours(),k=${JSON.stringify(
  Array.from({ length: 24 }, (_, h) => [daylightAt(h + 0.5).top, daylightAt(h + 0.5).bottom, isDark(h + 0.5) ? 1 : 0]),
)}[h];s.style.background='linear-gradient('+k[0]+','+k[1]+')';s.dataset.dark=!!k[2];document.documentElement.dataset.cielo=k[2]?'oscuro':'claro'})(document.currentScript.parentNode)`;

const nowHour = () => {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
};

/** `?hora=23.2` fija la hora: sirve para revisar la portada de noche y de día. */
const initialHour = () => {
  const q = Number(new URLSearchParams(window.location.search).get('hora') ?? NaN);
  if (PRERENDER) return { hour: 11, fixed: false };
  return Number.isFinite(q) ? { hour: wrapHour(q), fixed: true } : { hour: nowHour(), fixed: false };
};

const canAnimate = () => {
  if (PRERENDER) return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const net = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (net?.saveData) return false;
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
};

const Hero3D = () => {
  const [start] = useState(initialHour);
  const [hour, setHour] = useState(start.hour);
  const [custom, setCustom] = useState(start.fixed);
  const [animated, setAnimated] = useState(canAnimate);
  const [ready, setReady] = useState(false);

  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const outro = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const chapters = useRef<(HTMLDivElement | null)[]>([]);
  const hourRef = useRef(hour);
  hourRef.current = hour;

  useEffect(() => {
    if (custom || PRERENDER) return;
    const id = window.setInterval(() => setHour(nowHour()), 20_000);
    return () => window.clearInterval(id);
  }, [custom]);

  /** Fondo, color del texto y cabecera, según la hora que se está viendo. */
  const paint = useCallback((h: number) => {
    const d = daylightAt(h);
    const dark = isDark(h);
    const el = stage.current;
    if (el) {
      el.style.background = `linear-gradient(${d.top}, ${d.bottom})`;
      el.dataset.dark = String(dark);
      el.dataset.penumbra = String(isTwilight(h));
      el.style.setProperty('--velo', dark ? d.top : '#eef8fd');
    }
    const top = section.current?.getBoundingClientRect();
    const covered = !!top && top.top < 60 && top.bottom > 60;
    const root = document.documentElement;
    if (covered) root.dataset.cielo = dark ? 'oscuro' : 'claro';
    else delete root.dataset.cielo;
  }, []);

  // Versión fija: solo hay que pintar al cambiar la hora o al desplazarse.
  useEffect(() => {
    paint(hour);
    if (animated) return;
    const on = () => paint(hourRef.current);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [animated, hour, paint]);

  useEffect(() => () => { delete document.documentElement.dataset.cielo; }, []);

  useEffect(() => {
    if (!animated) return;
    const sec = section.current!;
    const el = stage.current!;
    let scene: ClinicScene | undefined;
    let raf = 0;
    let stopped = false;
    let onScreen = true;
    let progress = -1;
    let shownHour = hourRef.current;
    let last = 0;
    let lastMove = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.75 : 2);
    let slow = 0;
    let pause = 30;
    let lag = 33;
    let frames = 0;
    let painted = false;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const target = () => {
      const r = sec.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
    };

    const show = (node: HTMLElement | null, k: number, dy: number) => {
      if (!node) return;
      node.style.opacity = k.toFixed(3);
      node.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
      node.style.visibility = k < 0.02 ? 'hidden' : 'visible';
    };
    const step = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

    const texts = (p: number) => {
      show(intro.current, 1 - step(p, 0.045, 0.1), -60 * step(p, 0.045, 0.1));
      CHAPTERS.forEach((c, i) => {
        const inn = step(p, c.from - 0.03, c.from + 0.02);
        const out = step(p, c.to - 0.02, c.to + 0.03);
        show(chapters.current[i], inn * (1 - out), 36 * (1 - inn) - 36 * out);
      });
      // Dentro de la clínica la pared es clara: un velo del color del cielo sostiene el texto.
      if (veil.current) veil.current.style.opacity = (step(p, 0.31, 0.385) * (1 - step(p, 0.78, 0.84))).toFixed(3);
      const end = step(p, LAST_FROM - 0.03, LAST_FROM + 0.03);
      show(outro.current, end, 36 * (1 - end));
    };

    const loop = (now: number) => {
      raf = 0;
      if (stopped || !onScreen || document.hidden) return;
      raf = requestAnimationFrame(loop);
      const goal = target();
      if (progress < 0) progress = goal;
      const busy = Math.abs(goal - progress) > 0.0004 || now - lastMove < 1200;
      // En reposo basta con 30 imágenes por segundo: ahorra batería sin que se note.
      if (!busy && now - last < pause) return;
      const dt = Math.min(0.1, (now - last) / 1000 || 0.016);
      // Si el equipo no llega ni a eso, la vida de la clínica baja a la mitad de imágenes.
      if (!busy && pause < 60) {
        lag = lag * 0.95 + dt * 50;
        if (lag > 55) pause = 62;
      }
      last = now;
      progress += (goal - progress) * (1 - Math.exp(-dt * 7));
      if (Math.abs(goal - progress) < 0.0002) progress = goal;

      // La hora elegida se alcanza por el camino corto, sin saltos de luz.
      const gap = ((hourRef.current - shownHour + 36) % 24) - 12;
      shownHour += gap * (1 - Math.exp(-dt * 6));
      const k = step(progress, DAWN[0], DAWN[1]);
      const from = wrapHour(shownHour);
      const morning = OPENS + 0.75;
      const to = from < morning ? morning : morning + 24;
      const h = from + (to - from) * k * k * (3 - 2 * k);

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 4));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 4));
      texts(progress);
      paint(h);
      if (!scene) return;
      const t0 = performance.now();
      scene.render({ p: progress, hour: h, t: now / 1000, px: pointer.x, py: pointer.y, still: !busy });
      if (!painted) {
        painted = true;
        setReady(true);
      }
      // Por debajo de ~25 imágenes por segundo se baja la resolución. El umbral no salta en
      // pantallas limitadas a 30 (iPhone en ahorro de batería), donde bajarla no ayudaría.
      if (busy && ++frames > 20) {
        slow = slow * 0.92 + Math.max(dt * 1000, performance.now() - t0) * 0.08;
        if (slow > 42 && dpr > 1) {
          dpr = Math.max(1, dpr - 0.35);
          scene.resize(el.clientWidth, el.clientHeight, dpr);
          slow = 0;
          frames = 0;
        }
      }
    };
    const wake = () => {
      if (!raf && !stopped) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const onScroll = () => { lastMove = performance.now(); wake(); };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      lastMove = performance.now();
    };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) wake(); else paint(shownHour); });
    io.observe(sec);
    const ro = new ResizeObserver(() => { scene?.resize(el.clientWidth, el.clientHeight, dpr); lastMove = performance.now(); });
    ro.observe(el);
    const onLost = (e: Event) => { e.preventDefault(); setReady(false); setAnimated(false); };
    canvas.current!.addEventListener('webglcontextlost', onLost);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', wake);
    texts(target());
    wake();

    const load = async () => {
      try {
        const [{ createClinicScene }] = await Promise.all([
          import('./scene'),
          // Las texturas se dibujan una vez: antes tienen que estar las fuentes.
          Promise.race([
            Promise.all(['500 20px Inter', '600 20px Inter', '700 20px Inter', '800 20px Manrope'].map((f) => document.fonts.load(f))),
            new Promise((r) => window.setTimeout(r, 2500)),
          ]),
        ]);
        if (stopped) return;
        scene = createClinicScene(canvas.current!, { light: window.innerWidth < 768 });
        scene.resize(el.clientWidth, el.clientHeight, dpr);
        wake();
      } catch {
        if (!stopped) setAnimated(false);
      }
    };
    // En el prerenderizado no se carga: el HTML guardado lleva solo el texto.
    let idle = 0;
    if (!PRERENDER) idle = window.setTimeout(load, 120);

    return () => {
      stopped = true;
      window.clearTimeout(idle);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', wake);
      scene?.dispose();
    };
  }, [animated, paint]);

  const open = isOpen(hour);
  const poster = isDark(hour) ? 'noche' : 'dia';

  const introBlock = (
    <>
      <h1 id="hero-heading" className="portada-titular font-display font-extrabold leading-[1.04] tracking-tight">
        Tu clínica cierra.
        <br />
        Tu WhatsApp, no.
      </h1>
      <p className="portada-texto mt-5 max-w-md text-lg leading-relaxed text-[color:var(--suave)] lg:mt-6 lg:text-xl">
        IAEVA contesta a tus pacientes, les ofrece un horario libre y deja la cita en tu agenda. A cualquier hora.
      </p>
      <Actions secondary={{ to: '/reservar-demo', label: 'Reserva una demo' }} />
      <p className="portada-letra mt-4 hidden max-w-md text-sm text-[color:var(--suave)] sm:block">
        Sin permanencia. Si cancelas antes de que termine la prueba, no pagas nada.
      </p>
    </>
  );

  const outroBlock = (
    <>
      <h2 className={TITLE}>Por la mañana, ya está hecho</h2>
      <p className={TEXT}>Tu equipo abre la clínica con la cita puesta en la agenda. Tú decides cuándo intervenir en cada conversación.</p>
      <Actions secondary={{ to: '/reservar-demo', label: 'Reserva una demo' }} />
    </>
  );

  const clock = (
    <HourControl
      hour={hour}
      open={open}
      custom={custom}
      onChange={(h) => { setCustom(true); setHour(h); }}
      onReset={() => { setCustom(false); setHour(nowHour()); }}
    />
  );

  const posterImg = PRERENDER ? <script dangerouslySetInnerHTML={{ __html: SKY_SCRIPT }} /> : (
    <picture>
      <source media="(max-aspect-ratio: 95/100), (max-width: 1023px) and (max-aspect-ratio: 115/100)" srcSet={`/images/portada/${poster}-movil.webp`} />
      <img
        src={`/images/portada/${poster}.webp`}
        alt=""
        className={cn('absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-700', ready && 'opacity-0')}
      />
    </picture>
  );

  if (!animated) {
    return (
      <section ref={section} aria-labelledby="hero-heading">
        <div ref={stage} className="portada relative overflow-hidden">
          <div className="portada-escena relative">
            {posterImg}
            <div className={SHELL}><div className={COLUMN}>{introBlock}</div></div>
            <div className={cn(CLOCK, "portada-pie")}><div className="container mx-auto px-5 md:px-6">{clock}</div></div>
          </div>
          <div className="container relative mx-auto grid gap-10 px-4 pb-20 pt-6 md:grid-cols-2 md:px-6 lg:grid-cols-4">
            {CHAPTERS.map((c) => (
              <div key={c.title}>
                <h2 className="font-display text-2xl font-bold">{c.title}</h2>
                <p className="mt-2 leading-relaxed text-[color:var(--suave)]">{c.text}</p>
              </div>
            ))}
            <div>
              <h2 className="font-display text-2xl font-bold">Por la mañana, ya está hecho</h2>
              <p className="mt-2 leading-relaxed text-[color:var(--suave)]">Tu equipo abre la clínica con la cita puesta en la agenda.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={section} aria-labelledby="hero-heading" className="portada-tramo relative">
      <div ref={stage} className="portada portada-escena sticky top-0 overflow-hidden">
        {posterImg}
        <canvas ref={canvas} aria-hidden="true" className={cn('absolute inset-0 h-full w-full transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')} />
        <div ref={veil} aria-hidden="true" className="portada-velo absolute inset-0" style={{ opacity: 0 }} />
        <div ref={intro} className="absolute inset-0 [pointer-events:none] [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_input]:pointer-events-auto">
          <div className={SHELL}><div className={COLUMN}>{introBlock}</div></div>
          <div className={cn(CLOCK, "portada-pie")}><div className="container mx-auto px-5 md:px-6">{clock}</div></div>
        </div>
        {CHAPTERS.map((c, i) => (
          <Panel key={c.title} innerRef={(n) => { chapters.current[i] = n; }}>
            <h2 className={TITLE}>{c.title}</h2>
            <p className={TEXT}>{c.text}</p>
          </Panel>
        ))}
        <Panel innerRef={(n) => { outro.current = n; }}>{outroBlock}</Panel>
      </div>
    </section>
  );
};

const SHELL = 'container relative mx-auto h-full px-5 md:px-6';
const COLUMN = 'portada-columna pt-24 lg:flex lg:h-full lg:max-w-[36rem] lg:flex-col lg:justify-center lg:pb-24 lg:pt-20';
const CLOCK = 'absolute inset-x-0 bottom-4 lg:bottom-7';
const TITLE = 'portada-capitulo font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl';
const TEXT = 'mt-4 max-w-md lg:max-w-[22rem] xl:max-w-md text-lg leading-relaxed text-[color:var(--suave)] lg:mt-6 lg:text-xl';

const Panel = ({ children, innerRef }: { children: ReactNode; innerRef: (n: HTMLDivElement | null) => void }) => (
  <div ref={innerRef} style={{ opacity: 0, visibility: 'hidden' } as CSSProperties} className="absolute inset-0 [pointer-events:none] [&_a]:pointer-events-auto">
    <div className={SHELL}>
      <div className="portada-columna pt-24 lg:flex lg:h-full lg:max-w-[27rem] lg:flex-col lg:justify-center lg:pt-0">{children}</div>
    </div>
  </div>
);

const Actions = ({ secondary }: { secondary: { to: string; label: string } }) => (
  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
    <a
      href={SIGNUP_URL}
      data-test-id="hero-cta-primary"
      className="inline-flex min-h-12 items-center rounded-full bg-[color:var(--boton)] px-7 font-semibold text-[color:var(--boton-texto)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    >
      Probar 14 días gratis
    </a>
    <Link to={secondary.to} className="portada-segundo inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current">
      {secondary.label}
      <ArrowRight className="h-5 w-5" aria-hidden="true" />
    </Link>
  </div>
);

const HourControl = ({ hour, open, custom, onChange, onReset }: { hour: number; open: boolean; custom: boolean; onChange: (h: number) => void; onReset: () => void }) => {
  const label = `Son las ${formatHour(hour)}. ${open ? 'Tu equipo atiende la sala; IAEVA, el WhatsApp.' : 'La clínica está cerrada; IAEVA contesta.'}`;
  return (
    <div className={cn('portada-reloj mr-[4.25rem] rounded-2xl px-4 pb-1 pt-3 md:mr-0 md:w-[27rem]', PRERENDER && 'invisible')}>
      <div className="flex min-h-[1.5rem] items-center justify-between gap-3 text-[15px] font-medium leading-snug">
        <p>{label}</p>
        {custom && (
          <button type="button" onClick={onReset} className="-my-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold underline underline-offset-4">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Ahora</span>
          </button>
        )}
      </div>
      <input
        type="range"
        min={0}
        max={23.75}
        step={0.25}
        value={Math.round(hour * 4) / 4}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Cambia la hora y mira la clínica"
        aria-valuetext={label}
        className="portada-hora mt-1"
      />
    </div>
  );
};

export default Hero3D;
