import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CONVERSACIONES, conversacion, type EspecialidadId } from '@/content/conversaciones';
import ChatEjemplo from './ChatEjemplo';

/** Elige una especialidad y la conversación de ejemplo cambia con ella. */
const SelectorEspecialidad = () => {
  const [id, setId] = useState<EspecialidadId>('medico');
  // Solo se anima cuando alguien pulsa: al cargar, la conversación ya está entera.
  const [tocado, setTocado] = useState(false);
  const c = conversacion(id);
  return (
    <div>
      <div role="group" aria-label="Elige tu especialidad" className="mb-8 flex flex-wrap justify-center gap-2">
        {CONVERSACIONES.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={o.id === id}
            onClick={() => { setId(o.id); setTocado(true); }}
            className={`min-h-11 rounded-full px-4 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-iaeva-blue/50 ${o.id === id ? 'bg-[#0b6156] text-white' : 'bg-white text-gray-800 shadow-sm ring-1 ring-gray-300 hover:bg-emerald-50'}`}
          >
            {o.nombre}
          </button>
        ))}
      </div>
      <div aria-live="polite"><ChatEjemplo c={c} animar={tocado} /></div>
      <p className="mt-6 text-center">
        <Link to={c.ruta} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#0b6156] underline underline-offset-4 hover:text-iaeva-blue-dark">
          {c.enlace} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
};

export default SelectorEspecialidad;
