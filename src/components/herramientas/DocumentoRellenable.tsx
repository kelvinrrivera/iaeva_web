import { useState } from 'react';
import { downloadWord, esc, printHtml } from '@/lib/documento';
import { DOCUMENTOS, PAISES, type Campo, type Pais } from '@/content/herramientas/documentos';
import { Button, Field, Privacy, inputClass } from './ui';

const LINE = '______________________';
const LINES = `<br>${'_'.repeat(74)}`.repeat(2);

const DocumentoRellenable = ({ slug }: { slug: string }) => {
  const doc = DOCUMENTOS[slug];
  const campos = doc.bloques.flatMap((b) => b.campos ?? []);
  const inicial = Object.fromEntries(campos.map((c) => [c.id, c.valor ?? '']));
  const [v, setV] = useState<Record<string, string>>(inicial);
  const [pais, setPais] = useState<Pais>('ES');

  const legal = doc.legal?.[pais];

  const html = (blank: boolean) => {
    const val = (id: string) => (blank ? '' : v[id]?.trim() ?? '');
    const campo = (c: Campo) => {
      const x = val(c.id);
      return `<p><b>${esc(c.label)}:</b> ${x ? esc(x).replace(/\n/g, '<br>') : c.largo ? LINES : LINE}</p>`;
    };
    const texto = (t: string) => `<p>${esc(t).replace(/\{(\w+)\}/g, (_, id) => esc(val(id) || LINE))}</p>`;
    const filas = [];
    for (let i = 0; i < doc.firmas.length; i += 2) {
      filas.push(`<tr>${doc.firmas.slice(i, i + 2).map((f) => `<td>${esc(f)}</td>`).join('')}</tr>`);
    }
    return `<h1>${esc(doc.titulo)}</h1>${doc.bloques.map((b) =>
      `${b.titulo ? `<h2>${esc(b.titulo)}</h2>` : ''}${(b.campos ?? []).map(campo).join('')}${(b.texto ?? []).map(texto).join('')}`,
    ).join('')}${legal ? `<p style="font-size:9pt">${esc(legal)}</p>` : ''}<table class="firmas">${filas.join('')}</table>`;
  };

  return (
    <div>
      {(doc.legal || doc.preajustes) && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:max-w-xl">
          {doc.legal && (
            <Field label="País">
              <select className={inputClass} value={pais} onChange={(e) => setPais(e.target.value as Pais)}>
                {(Object.keys(PAISES) as Pais[]).map((p) => <option key={p} value={p}>{PAISES[p]}</option>)}
              </select>
            </Field>
          )}
          {doc.preajustes && (
            <Field label={doc.preajustes.label}>
              <select
                className={inputClass}
                defaultValue=""
                onChange={(e) => {
                  const p = doc.preajustes!.opciones[e.target.value];
                  if (p) setV({ ...v, ...p });
                }}
              >
                <option value="">Elige para rellenar el texto</option>
                {Object.keys(doc.preajustes.opciones).map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
          )}
        </div>
      )}

      <div className="space-y-8">
        {doc.bloques.map((b, i) => (
          <fieldset key={b.titulo ?? i}>
            {b.titulo && <legend className="mb-3 text-lg font-semibold text-gray-900">{b.titulo}</legend>}
            {b.campos && (
              <div className="grid gap-4 sm:grid-cols-2">
                {b.campos.map((c) => (
                  <Field key={c.id} label={c.label} className={c.largo ? 'sm:col-span-2' : 'flex flex-col justify-end'}>
                    {c.largo
                      ? <textarea rows={3} className={inputClass} placeholder={c.ejemplo} value={v[c.id]} onChange={(e) => setV({ ...v, [c.id]: e.target.value })} />
                      : <input className={inputClass} autoComplete="off" placeholder={c.ejemplo} value={v[c.id]} onChange={(e) => setV({ ...v, [c.id]: e.target.value })} />}
                  </Field>
                ))}
              </div>
            )}
            {b.texto?.map((t) => (
              <p key={t} className="mt-3 max-w-3xl text-gray-700">{t.replace(/\{(\w+)\}/g, (_, id) => v[id]?.trim() || '____')}</p>
            ))}
          </fieldset>
        ))}
      </div>
      {legal && <p className="mt-4 text-sm text-gray-600">{legal}</p>}

      <div className="mt-8 flex flex-wrap gap-2">
        <Button primary onClick={() => printHtml(doc.titulo, html(false))}>Imprimir o guardar PDF</Button>
        <Button onClick={() => downloadWord(doc.titulo, html(false), slug)}>Descargar en Word</Button>
        <Button onClick={() => printHtml(doc.titulo, html(true))}>Imprimir en blanco</Button>
      </div>
      <Privacy />
    </div>
  );
};

export default DocumentoRellenable;
