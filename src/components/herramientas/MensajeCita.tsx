import { useState } from 'react';
import { Button, CopyButton, Field, inputClass } from './ui';
import { MENSAJES, componer, type Palabra, type Trato } from './mensajes-datos';

const MensajeCita = () => {
  const [tipo, setTipo] = useState('confirmar');
  const [trato, setTrato] = useState<Trato>('tu');
  const [palabra, setPalabra] = useState<Palabra>('cita');
  const [d, setD] = useState({ paciente: '', clinica: '', profesional: '', dia: '', hora: '', direccion: '' });
  const [telefono, setTelefono] = useState('');
  const texto = componer(tipo, trato, palabra, d);
  const digits = telefono.replace(/\D/g, '');
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement>) => setD({ ...d, [k]: e.target.value });

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid content-start gap-4 sm:grid-cols-2">
        <Field label="Qué quieres decir" className="sm:col-span-2">
          <select className={inputClass} value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {Object.entries(MENSAJES).map(([k, m]) => <option key={k} value={k}>{m.nombre}</option>)}
          </select>
        </Field>
        <Field label="Trato">
          <select className={inputClass} value={trato} onChange={(e) => setTrato(e.target.value as Trato)}>
            <option value="tu">Tú</option>
            <option value="usted">Usted</option>
            <option value="vos">Vos</option>
          </select>
        </Field>
        <Field label="Cómo lo llamáis">
          <select className={inputClass} value={palabra} onChange={(e) => setPalabra(e.target.value as Palabra)}>
            <option value="cita">Cita</option>
            <option value="turno">Turno</option>
            <option value="hora">Hora (Chile)</option>
          </select>
        </Field>
        <Field label="Paciente"><input className={inputClass} autoComplete="off" placeholder="Ana" value={d.paciente} onChange={set('paciente')} /></Field>
        <Field label="Clínica"><input className={inputClass} autoComplete="off" placeholder="Clínica Norte" value={d.clinica} onChange={set('clinica')} /></Field>
        <Field label="Día"><input className={inputClass} autoComplete="off" placeholder="martes 12 de enero" value={d.dia} onChange={set('dia')} /></Field>
        <Field label="Hora"><input className={inputClass} autoComplete="off" placeholder="10:30" value={d.hora} onChange={set('hora')} /></Field>
        <Field label="Profesional (opcional)"><input className={inputClass} autoComplete="off" placeholder="Dra. Gil" value={d.profesional} onChange={set('profesional')} /></Field>
        <Field label="Dirección (opcional)"><input className={inputClass} autoComplete="off" placeholder="Calle Mayor 8" value={d.direccion} onChange={set('direccion')} /></Field>
      </div>
      <div>
        <div className="rounded-xl bg-[#e7ddd3] p-5">
          <p aria-live="polite" className="ml-auto max-w-md whitespace-pre-line rounded-lg rounded-tr-none bg-[#d9fdd3] px-4 py-3 text-gray-900 shadow-sm">{texto}</p>
        </div>
        <div className="mt-4"><CopyButton primary text={texto} label="Copiar mensaje" /></div>
        <div className="mt-5 flex flex-wrap items-end gap-2">
          <Field label="Teléfono con prefijo (opcional)" className="grow">
            <input className={inputClass} type="tel" autoComplete="off" placeholder="34 600 000 000" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
          </Field>
          <Button
            disabled={telefono !== '' && digits.length < 8}
            onClick={() => window.open(`https://wa.me/${digits}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')}
          >
            Abrir en WhatsApp
          </Button>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          El mensaje se crea en tu navegador. Si pulsas «Abrir en WhatsApp», pasa a tu WhatsApp y lo envías tú.
        </p>
      </div>
    </div>
  );
};

export default MensajeCita;
