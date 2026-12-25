import { useRef, useState } from 'react';
import { esc, printHtml, saveBlob } from '@/lib/documento';
import { cn } from '@/lib/utils';
import { Button, Field, Privacy, inputClass } from './ui';
import {
  FACE_MARKS, ROWS, TOOTH_MARKS, faceAt, faceName, isUpper, label, summary,
  type Chart, type Dentition, type Face, type FaceMark, type Numbering, type Tooth, type ToothMark,
} from './odontograma-datos';

type Brush = FaceMark | ToothMark | 'borrar';
const CELL = 46;
const S = 36; // lado del diente
const ROW_H = 74;
const EMPTY: Tooth = { faces: {}, marks: [] };

const SIDES = {
  top: `0,0 ${S},0 ${S * 0.7},${S * 0.3} ${S * 0.3},${S * 0.3}`,
  bottom: `0,${S} ${S},${S} ${S * 0.7},${S * 0.7} ${S * 0.3},${S * 0.7}`,
  left: `0,0 ${S * 0.3},${S * 0.3} ${S * 0.3},${S * 0.7} 0,${S}`,
  right: `${S},0 ${S * 0.7},${S * 0.3} ${S * 0.7},${S * 0.7} ${S},${S}`,
} as const;

const Mark = ({ kind }: { kind: ToothMark }) => {
  const p = { stroke: TOOTH_MARKS[kind].color, strokeWidth: 3, fill: 'none', pointerEvents: 'none' as const, strokeLinecap: 'round' as const };
  if (kind === 'ausente' || kind === 'extraccion') return <path d={`M2 2L${S - 2} ${S - 2}M${S - 2} 2L2 ${S - 2}`} {...p} />;
  if (kind === 'corona') return <circle cx={S / 2} cy={S / 2} r={S / 2 + 2} {...p} strokeWidth={2.5} />;
  if (kind === 'endodoncia') return <path d={`M${S / 2} 4V${S - 4}`} {...p} />;
  if (kind === 'implante') return <path d={`M${S / 2 - 7} 8H${S / 2 + 7}M${S / 2 - 5} 15H${S / 2 + 5}M${S / 2 - 3} 22H${S / 2 + 3}M${S / 2} 8V29`} {...p} strokeWidth={2.5} />;
  return <path d={`M4 ${S - 4}L14 14L21 23L${S - 4} 4`} {...p} />;
};

const Odontograma = () => {
  const [dentition, setDentition] = useState<Dentition>('adulto');
  const [numbering, setNumbering] = useState<Numbering>('fdi');
  const [brush, setBrush] = useState<Brush>('caries');
  const [chart, setChart] = useState<Chart>({});
  const [past, setPast] = useState<Chart[]>([]);
  const [data, setData] = useState({ paciente: '', fecha: '', profesional: '', notas: '' });
  const svg = useRef<SVGSVGElement>(null);

  const rows = ROWS[dentition];
  const cols = Math.max(...rows.map((r) => r.length));
  const width = cols * CELL + 14;
  const height = rows.length * ROW_H + 6;
  const lines = summary(chart, rows, numbering);

  const paint = (t: number, face: Face) => {
    const cur = chart[t] ?? EMPTY;
    let next: Tooth;
    if (brush === 'borrar') next = EMPTY;
    else if (brush in FACE_MARKS) {
      const faces = { ...cur.faces };
      if (faces[face] === brush) delete faces[face];
      else faces[face] = brush as FaceMark;
      next = { ...cur, faces };
    } else {
      const m = brush as ToothMark;
      next = { ...cur, marks: cur.marks.includes(m) ? cur.marks.filter((x) => x !== m) : [...cur.marks, m] };
    }
    setPast((h) => [...h.slice(-49), chart]);
    setChart({ ...chart, [t]: next });
  };

  /** Copia del dibujo sin lo marcado, para la versión en blanco. */
  const svgMarkup = (blank: boolean) => {
    const copy = svg.current!.cloneNode(true) as SVGSVGElement;
    if (blank) {
      copy.querySelectorAll('[data-face]').forEach((el) => el.setAttribute('fill', '#fff'));
      copy.querySelectorAll('[data-marks]').forEach((el) => el.remove());
    }
    copy.removeAttribute('class');
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    return new XMLSerializer().serializeToString(copy);
  };

  const print = (blank: boolean) => {
    const line = (k: string, v: string) => `<p><b>${k}:</b> ${!blank && v ? esc(v) : '________________________________'}</p>`;
    printHtml('Odontograma', `<h1>Odontograma</h1>${line('Paciente', data.paciente)}${line('Fecha', data.fecha)}${line('Profesional', data.profesional)}
      ${svgMarkup(blank)}
      <p style="font-size:9pt">Rojo: por tratar. Azul: ya tratado. Verde: sellante.</p>
      <h2>Hallazgos</h2>${!blank && lines.length ? `<p>${lines.map(esc).join('<br>')}</p>` : '<p><br><br><br></p>'}
      <h2>Observaciones</h2><p>${!blank && data.notas ? esc(data.notas).replace(/\n/g, '<br>') : '<br><br><br>'}</p>
      <table class="firmas"><tr><td>Firma del profesional</td><td>Firma del paciente</td></tr></table>`);
  };

  const png = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = width * 2; c.height = height * 2;
      const g = c.getContext('2d')!;
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((b) => b && saveBlob(b, 'odontograma.png'));
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup(false))}`;
  };

  const brushes: { key: Brush; name: string; color: string }[] = [
    ...(Object.keys(FACE_MARKS) as FaceMark[]).map((key) => ({ key, ...FACE_MARKS[key] })),
    ...(Object.keys(TOOTH_MARKS) as ToothMark[]).map((key) => ({ key, ...TOOTH_MARKS[key] })),
    { key: 'borrar', name: 'Borrar diente', color: '#6b7280' },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:max-w-xl">
        <Field label="Dentición">
          <select className={inputClass} value={dentition} onChange={(e) => setDentition(e.target.value as Dentition)}>
            <option value="adulto">Adulto (32 dientes)</option>
            <option value="infantil">Infantil (20 dientes)</option>
            <option value="mixta">Mixta</option>
          </select>
        </Field>
        <Field label="Numeración">
          <select className={inputClass} value={numbering} onChange={(e) => setNumbering(e.target.value as Numbering)}>
            <option value="fdi">FDI (11 a 48)</option>
            <option value="universal">Universal, EE. UU. (1 a 32)</option>
            <option value="palmer">Palmer / Zsigmondy</option>
          </select>
        </Field>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium text-gray-700">Elige qué marcar y pulsa en el diente</legend>
        <div className="flex flex-wrap gap-2">
          {brushes.map((b) => (
            <button
              key={b.key}
              type="button"
              aria-pressed={brush === b.key}
              onClick={() => setBrush(b.key)}
              className={cn(
                'inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3 text-sm font-medium',
                brush === b.key ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50',
              )}
            >
              <span aria-hidden className="h-3 w-3 rounded-full border border-white" style={{ background: b.color }} />
              {b.name}
            </button>
          ))}
        </div>
      </fieldset>

      <p className="mt-5 text-sm text-gray-600 md:hidden">Desliza el dibujo hacia los lados para ver todos los dientes.</p>
      <div className="mt-2 overflow-x-auto rounded-xl border border-gray-200 bg-white p-3">
        <svg
          ref={svg}
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          role="group"
          aria-label="Odontograma: la derecha del paciente está a la izquierda"
          className="mx-auto block h-auto w-full"
          style={{ minWidth: cols * 42, maxWidth: cols * 64 }}
        >
          {rows.map((teeth, r) => teeth.map((t, i) => {
            const x = ((cols - teeth.length) / 2 + i) * CELL + 5 + (i >= teeth.length / 2 ? 6 : 0);
            const up = isUpper(t);
            const y = r * ROW_H + (up ? 24 : 6);
            const tooth = chart[t] ?? EMPTY;
            const face = (f: Face, shape: { points?: string }) => {
              const props = {
                'data-face': f,
                fill: tooth.faces[f] ? FACE_MARKS[tooth.faces[f]!].color : '#fff',
                stroke: '#374151',
                strokeWidth: 1,
                role: 'button',
                tabIndex: 0,
                'aria-label': `Diente ${label(t, numbering)}, cara ${faceName(t, f)}${tooth.faces[f] ? `: ${FACE_MARKS[tooth.faces[f]!].name}` : ''}`,
                className: 'cursor-pointer hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600',
                onClick: () => paint(t, f),
                onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); paint(t, f); } },
              };
              return shape.points
                ? <polygon key={f} points={shape.points} {...props} />
                : <rect key={f} x={S * 0.3} y={S * 0.3} width={S * 0.4} height={S * 0.4} {...props} />;
            };
            return (
              <g key={t} transform={`translate(${x} ${y})`}>
                <text x={S / 2} y={up ? -8 : S + 17} textAnchor="middle" fontSize={12} fontFamily="Arial, sans-serif" fontWeight={600} fill="#111827">
                  {label(t, numbering)}
                </text>
                {(Object.keys(SIDES) as (keyof typeof SIDES)[]).map((s) => face(faceAt(t, s), { points: SIDES[s] }))}
                {face('o', {})}
                <g data-marks="">{tooth.marks.map((m) => <Mark key={m} kind={m} />)}</g>
              </g>
            );
          }))}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Button disabled={!past.length} onClick={() => { setChart(past[past.length - 1]); setPast(past.slice(0, -1)); }}>Deshacer</Button>
        <Button disabled={!lines.length} onClick={() => { setPast([...past, chart]); setChart({}); }}>Vaciar</Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="grid content-start gap-4 sm:grid-cols-2">
          <Field label="Paciente" className="sm:col-span-2">
            <input className={inputClass} autoComplete="off" value={data.paciente} onChange={(e) => setData({ ...data, paciente: e.target.value })} />
          </Field>
          <Field label="Fecha">
            <input className={inputClass} autoComplete="off" placeholder="25/12/2026" value={data.fecha} onChange={(e) => setData({ ...data, fecha: e.target.value })} />
          </Field>
          <Field label="Profesional">
            <input className={inputClass} autoComplete="off" value={data.profesional} onChange={(e) => setData({ ...data, profesional: e.target.value })} />
          </Field>
          <Field label="Observaciones" className="sm:col-span-2">
            <textarea rows={3} className={inputClass} value={data.notas} onChange={(e) => setData({ ...data, notas: e.target.value })} />
          </Field>
        </div>
        <section aria-live="polite" className="rounded-xl bg-gray-50 p-5">
          <h2 className="text-base font-semibold text-gray-900">Hallazgos</h2>
          {lines.length
            ? <ul className="mt-2 space-y-1 text-gray-800">{lines.map((l) => <li key={l}>{l}</li>)}</ul>
            : <p className="mt-2 text-gray-600">Marca un diente y aquí aparecerá el resumen escrito, listo para imprimir.</p>}
        </section>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button primary onClick={() => print(false)}>Imprimir o guardar PDF</Button>
        <Button onClick={png}>Descargar imagen</Button>
        <Button onClick={() => print(true)}>Imprimir en blanco</Button>
      </div>
      <Privacy />
    </div>
  );
};

export default Odontograma;
