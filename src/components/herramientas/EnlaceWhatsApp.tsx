import { useMemo, useState } from 'react';
import qrcode from 'qrcode-generator';
import { esc, printHtml, saveBlob } from '@/lib/documento';
import { numeroWa, PAISES_WA } from './telefono';
import { Button, CopyButton, Field, inputClass } from './ui';

const TEXTOS = [
  'Hola, quiero pedir una cita.',
  'Hola, quiero cambiar o cancelar mi cita.',
  'Hola, quiero información sobre un tratamiento.',
];

// Sin esto, la librería guarda los acentos en Latin-1 y algunos móviles los leen mal.
qrcode.stringToBytes = (s: string) => [...new TextEncoder().encode(s)];

const EnlaceWhatsApp = () => {
  const [pais, setPais] = useState('España');
  const [telefono, setTelefono] = useState('');
  const [texto, setTexto] = useState(TEXTOS[0]);
  const [clinica, setClinica] = useState('');
  const numero = numeroWa(pais, telefono);
  const cifras = PAISES_WA.find(([n]) => n === pais)?.[2];
  const enlace = numero ? `https://wa.me/${numero}${texto.trim() ? `?text=${encodeURIComponent(texto.trim())}` : ''}` : '';

  const svg = useMemo(() => {
    if (!enlace) return '';
    const qr = qrcode(0, 'M');
    qr.addData(enlace);
    qr.make();
    return qr.createSvgTag({ cellSize: 8, margin: 32, scalable: true });
  }, [enlace]);

  const png = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = 1200;
      const g = c.getContext('2d')!;
      g.imageSmoothingEnabled = false;
      g.drawImage(img, 0, 0, 1200, 1200);
      c.toBlob((b) => b && saveBlob(b, 'qr-whatsapp-clinica.png'));
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace('<svg ', '<svg width="1200" height="1200" '))}`;
  };

  const cartel = () => printHtml('Cartel de WhatsApp', `
    <div style="text-align:center;padding-top:40pt">
      <h1 style="font-size:32pt;margin-bottom:8pt">Pide tu cita por WhatsApp</h1>
      <p style="font-size:16pt">Escanea el código con la cámara de tu móvil</p>
      <div style="width:320pt;margin:20pt auto">${svg}</div>
      <p style="font-size:18pt"><b>+${esc(numero)}</b></p>
      ${clinica.trim() ? `<p style="font-size:16pt">${esc(clinica.trim())}</p>` : ''}
    </div>`);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="País">
            <select className={inputClass} value={pais} onChange={(e) => setPais(e.target.value)}>
              {PAISES_WA.map(([n, p]) => <option key={n} value={n}>{n} (+{p.replace('549', '54 9')})</option>)}
              <option value="">Otro país</option>
            </select>
          </Field>
          <Field label={pais ? 'WhatsApp de la clínica' : 'WhatsApp, con el prefijo del país'}>
            <input className={inputClass} type="tel" autoComplete="off" value={telefono} onChange={(e) => setTelefono(e.target.value)} aria-describedby="aviso-telefono" />
          </Field>
        </div>
        <p id="aviso-telefono" aria-live="polite" className="text-sm text-red-700 empty:hidden">
          {telefono && !numero && (cifras ? `En ${pais}, el número tiene ${cifras} cifras sin el prefijo.${pais === 'Argentina' ? ' Pon el código de área sin 0 y sin el 15.' : ''}` : 'Escribe el número completo con el prefijo del país.')}
        </p>
        <Field label="Mensaje que verá escrito el paciente">
          <textarea rows={3} className={inputClass} value={texto} onChange={(e) => setTexto(e.target.value)} />
        </Field>
        <div className="flex flex-wrap gap-2">
          {TEXTOS.map((t) => <Button key={t} onClick={() => setTexto(t)} className="font-medium">{t.replace(/^Hola, quiero /, '').replace(/\.$/, '')}</Button>)}
        </div>
        <Field label="Nombre de la clínica para el cartel (opcional)">
          <input className={inputClass} autoComplete="off" value={clinica} onChange={(e) => setClinica(e.target.value)} />
        </Field>
      </div>
      <div className="rounded-xl bg-gray-50 p-6">
        {enlace ? (
          <>
            <p className="break-all rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900">{enlace}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <CopyButton primary text={enlace} label="Copiar enlace" />
              <Button onClick={() => window.open(enlace, '_blank', 'noopener')}>Probar</Button>
            </div>
            <div role="img" aria-label="Código QR del enlace" className="mx-auto mt-6 w-56 overflow-hidden rounded-lg bg-white" dangerouslySetInnerHTML={{ __html: svg }} />
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Button onClick={png}>Descargar QR</Button>
              <Button onClick={cartel}>Imprimir cartel para recepción</Button>
            </div>
          </>
        ) : (
          <p className="text-gray-600">Escribe el número de WhatsApp y aquí aparecerán el enlace y el código QR.</p>
        )}
      </div>
    </div>
  );
};

export default EnlaceWhatsApp;
