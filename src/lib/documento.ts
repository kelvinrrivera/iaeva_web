/**
 * Imprimir y descargar documentos hechos en el navegador (sección /herramientas).
 *
 * Todo ocurre en el equipo de quien lo usa: lo que se escribe puede ser un dato de salud, así
 * que no se envía ni se guarda en ningún sitio.
 */
const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c]);

const CSS = `
  @page { margin: 18mm }
  body { font: 11pt/1.5 Arial, Helvetica, sans-serif; color: #111 }
  h1 { font-size: 16pt; margin: 0 0 12pt } h2 { font-size: 12pt; margin: 14pt 0 4pt }
  p { margin: 0 0 7pt } table { width: 100%; border-collapse: collapse; margin: 8pt 0 }
  td, th { border: 1px solid #999; padding: 4pt 6pt; text-align: left; vertical-align: top }
  .num { text-align: right } .firmas td { border: 0; padding-top: 42pt; width: 50% }
  svg { max-width: 100%; height: auto }
`;

const page = (title: string, body: string) =>
  `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body>${body}</body></html>`;

/** Abre el diálogo de impresión, desde el que también se guarda como PDF. */
export function printHtml(title: string, body: string) {
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0';
  frame.srcdoc = page(title, body);
  frame.onload = () => {
    const w = frame.contentWindow!;
    // Se retira al cerrar el diálogo; en iOS `afterprint` puede no llegar y queda invisible.
    w.onafterprint = () => frame.remove();
    w.focus();
    w.print();
  };
  document.body.appendChild(frame);
}

export function saveBlob(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}

/** Documento editable: Word, Google Docs y LibreOffice abren este HTML como texto con formato. */
export function downloadWord(title: string, body: string, name: string) {
  saveBlob(new Blob(['\ufeff', page(title, body)], { type: 'application/msword' }), `${name}.doc`);
}
