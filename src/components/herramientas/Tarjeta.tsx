import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { Herramienta } from '@/content/herramientas';

/** Tarjeta de una herramienta: toda ella es el enlace. */
const Tarjeta = ({ h, sizes, eager, compacta }: { h: Herramienta; sizes: string; eager?: boolean; compacta?: boolean }) => (
  <Link
    to={`/herramientas/${h.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(14,72,78,0.08),0_12px_32px_-16px_rgba(14,72,78,0.25)] transition-shadow duration-300 hover:shadow-[0_2px_4px_rgba(14,72,78,0.1),0_24px_48px_-16px_rgba(14,72,78,0.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-iaeva-blue/50"
  >
    <span className="block aspect-[3/2] overflow-hidden bg-[#d6eeed]">
      <img
        src={`/images/herramientas/${h.slug}.webp`}
        srcSet={`/images/herramientas/${h.slug}-640.webp 640w, /images/herramientas/${h.slug}.webp 1200w`}
        sizes={sizes}
        width={1200}
        height={805}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
      />
    </span>
    <span className={cn('flex flex-1 flex-col', compacta ? 'p-4' : 'p-5 md:p-6')}>
      <span className={cn('font-semibold text-gray-900 group-hover:text-iaeva-blue-dark', compacta ? 'text-base' : 'text-xl')}>{h.nombre}</span>
      {!compacta && <span className="mt-2 text-gray-700">{h.intro}</span>}
    </span>
  </Link>
);

export default Tarjeta;
