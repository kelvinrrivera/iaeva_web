import { useState } from 'react';
import { downloadWord, esc, printHtml } from '@/lib/documento';
import { Button, Field, Privacy, inputClass } from './ui';

const MONEDAS: Record<string, string> = {
  EUR: 'Euro', MXN: 'Peso mexicano', COP: 'Peso colombiano', ARS: 'Peso argentino', CLP: 'Peso chileno', PEN: 'Sol', DOP: 'Peso dominicano', USD: 'Dólar',
};
const TRATAMIENTOS = ['Revisión y diagnóstico', 'Limpieza dental', 'Empaste o resina', 'Endodoncia', 'Corona', 'Extracción', 'Implante', 'Blanqueamiento', 'Ortodoncia', 'Férula de descarga', 'Radiografía panorámica'];
interface Linea { id: number; tratamiento: string; pieza: string; cantidad: string; precio: string }

/** Acepta «1.200,50», «1,200.50» y «1200.5». */
export function numero(s: string): number {
  const t = s.replace(/[^\d.,]/g, '');
  const i = Math.max(t.lastIndexOf('.'), t.lastIndexOf(','));
  const decimales = i >= 0 && t.length - i - 1 <= 2;
  const n = Number(decimales ? `${t.slice(0, i).replace(/[.,]/g, '')}.${t.slice(i + 1)}` : t.replace(/[.,]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

const nueva = (id: number): Linea => ({ id, tratamiento: '', pieza: '', cantidad: '1', precio: '' });

const PresupuestoDental = () => {
  const [d, setD] = useState({ clinica: '', paciente: '', fecha: '', validez: '30 días', pago: '', notas: '' });
  const [moneda, setMoneda] = useState('EUR');
  const [descuento, setDescuento] = useState('');
  const [lineas, setLineas] = useState<Linea[]>([nueva(1), nueva(2)]);

  const fmt = (n: number) => new Intl.NumberFormat(moneda === 'EUR' ? 'es-ES' : 'es-MX', {
    style: 'currency', currency: moneda, currencyDisplay: moneda === 'EUR' ? 'symbol' : 'code',
  }).format(n);
  const total = (l: Linea) => numero(l.cantidad) * numero(l.precio);
  const subtotal = lineas.reduce((s, l) => s + total(l), 0);
  const rebaja = subtotal * Math.min(100, numero(descuento)) / 100;
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD({ ...d, [k]: e.target.value });
  const edit = (id: number, k: keyof Linea, value: string) => setLineas(lineas.map((l) => (l.id === id ? { ...l, [k]: value } : l)));

  const html = () => {
    const dato = (k: string, v: string) => `<p><b>${k}:</b> ${v ? esc(v) : '______________________'}</p>`;
    return `<h1>Presupuesto dental</h1>${dato('Clínica', d.clinica)}${dato('Paciente', d.paciente)}${dato('Fecha', d.fecha)}${dato('Válido durante', d.validez)}
      <table><tr><th>Tratamiento</th><th>Pieza</th><th class="num">Cantidad</th><th class="num">Precio</th><th class="num">Total</th></tr>
      ${lineas.filter((l) => l.tratamiento || l.precio).map((l) => `<tr><td>${esc(l.tratamiento)}</td><td>${esc(l.pieza)}</td><td class="num">${esc(l.cantidad)}</td><td class="num">${fmt(numero(l.precio))}</td><td class="num">${fmt(total(l))}</td></tr>`).join('')}
      ${rebaja ? `<tr><td colspan="4" class="num">Subtotal</td><td class="num">${fmt(subtotal)}</td></tr><tr><td colspan="4" class="num">Descuento (${esc(descuento)} %)</td><td class="num">−${fmt(rebaja)}</td></tr>` : ''}
      <tr><td colspan="4" class="num"><b>Total</b></td><td class="num"><b>${fmt(subtotal - rebaja)}</b></td></tr></table>
      ${d.pago ? dato('Forma de pago', d.pago) : ''}${d.notas ? `<p>${esc(d.notas).replace(/\n/g, '<br>')}</p>` : ''}
      <table class="firmas"><tr><td>Firma de la clínica</td><td>Aceptado por el paciente (firma y fecha)</td></tr></table>`;
  };

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Clínica"><input className={inputClass} autoComplete="off" value={d.clinica} onChange={set('clinica')} /></Field>
        <Field label="Paciente"><input className={inputClass} autoComplete="off" value={d.paciente} onChange={set('paciente')} /></Field>
        <Field label="Fecha"><input className={inputClass} autoComplete="off" value={d.fecha} onChange={set('fecha')} /></Field>
        <Field label="Válido durante"><input className={inputClass} autoComplete="off" value={d.validez} onChange={set('validez')} /></Field>
        <Field label="Moneda">
          <select className={inputClass} value={moneda} onChange={(e) => setMoneda(e.target.value)}>
            {Object.entries(MONEDAS).map(([k, n]) => <option key={k} value={k}>{n} ({k})</option>)}
          </select>
        </Field>
        <Field label="Descuento (%)"><input className={inputClass} inputMode="decimal" autoComplete="off" placeholder="0" value={descuento} onChange={(e) => setDescuento(e.target.value)} /></Field>
      </div>

      <datalist id="tratamientos-dentales">{TRATAMIENTOS.map((t) => <option key={t} value={t} />)}</datalist>
      <fieldset className="mt-8">
        <legend className="mb-3 text-lg font-semibold text-gray-900">Tratamientos</legend>
        <div className="space-y-4">
          {lineas.map((l, i) => (
            <div key={l.id} className="grid grid-cols-6 items-end gap-3 border-b border-gray-200 pb-4 md:grid-cols-12">
              <Field label={`Tratamiento ${i + 1}`} className="col-span-6 md:col-span-4">
                <input className={inputClass} list="tratamientos-dentales" autoComplete="off" value={l.tratamiento} onChange={(e) => edit(l.id, 'tratamiento', e.target.value)} />
              </Field>
              <Field label="Pieza" className="col-span-2"><input className={inputClass} autoComplete="off" placeholder="36" value={l.pieza} onChange={(e) => edit(l.id, 'pieza', e.target.value)} /></Field>
              <Field label="Cantidad" className="col-span-2 md:col-span-1"><input className={inputClass} inputMode="numeric" autoComplete="off" value={l.cantidad} onChange={(e) => edit(l.id, 'cantidad', e.target.value)} /></Field>
              <Field label="Precio" className="col-span-2"><input className={inputClass} inputMode="decimal" autoComplete="off" value={l.precio} onChange={(e) => edit(l.id, 'precio', e.target.value)} /></Field>
              <p className="col-span-4 pb-2 text-right font-medium tabular-nums text-gray-900 md:col-span-2">{fmt(total(l))}</p>
              <Button className="col-span-2 px-2 md:col-span-1" aria-label={`Quitar tratamiento ${i + 1}`} disabled={lineas.length === 1} onClick={() => setLineas(lineas.filter((x) => x.id !== l.id))}>Quitar</Button>
            </div>
          ))}
        </div>
        <Button className="mt-4" onClick={() => setLineas([...lineas, nueva(Math.max(...lineas.map((l) => l.id)) + 1)])}>Añadir tratamiento</Button>
      </fieldset>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <Field label="Forma de pago (opcional)"><input className={inputClass} autoComplete="off" value={d.pago} onChange={set('pago')} /></Field>
          <Field label="Notas (opcional)"><textarea rows={3} className={inputClass} value={d.notas} onChange={set('notas')} /></Field>
        </div>
        <dl aria-live="polite" className="self-start rounded-xl bg-gray-50 p-5 text-gray-800">
          {rebaja > 0 && <>
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{fmt(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Descuento</dt><dd className="tabular-nums">−{fmt(rebaja)}</dd></div>
          </>}
          <div className="mt-1 flex justify-between text-xl font-bold text-gray-900"><dt>Total</dt><dd className="tabular-nums">{fmt(subtotal - rebaja)}</dd></div>
          <p className="mt-2 text-sm text-gray-600">Si tu país aplica impuestos a algún tratamiento, inclúyelos en el precio.</p>
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button primary onClick={() => printHtml('Presupuesto dental', html())}>Imprimir o guardar PDF</Button>
        <Button onClick={() => downloadWord('Presupuesto dental', html(), 'presupuesto-dental')}>Descargar en Word</Button>
      </div>
      <Privacy />
    </div>
  );
};

export default PresupuestoDental;
