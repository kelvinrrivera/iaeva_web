import { Link } from 'react-router-dom';

import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';

/**
 * Página de error. Se prerenderiza como `dist/404.html`, que Cloudflare Pages sirve con
 * estado 404 a cualquier URL sin fichero propio (ver scripts/prerender.js).
 *
 * Los textos van en español directamente: las claves `404.*` nunca existieron en los
 * locales y la página mostraba «404.title» como título.
 */
const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/cumplimiento-normativo', label: 'Cumplimiento normativo' },
  { to: '/reduccion-absentismo', label: 'Reducir las ausencias' },
  { to: '/blog', label: 'Blog' },
];

const NotFound = () => (
  <PageLayout>
    <SEOHead
      title="Página no encontrada | IAEVA"
      description="Esta dirección no existe en iaeva.com. Vuelve al inicio o elige una de las páginas principales."
      noIndex
    />

    <div className="container mx-auto px-4 py-32 min-h-[70vh] flex items-center justify-center">
      <div className="max-w-md text-center">
        <p className="text-7xl font-display font-bold text-gray-200">404</p>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Esta página no existe</h1>
        <p className="mt-4 text-gray-600">
          Puede que el enlace esté mal escrito o que la página se haya movido.
        </p>
        <nav aria-label="Páginas principales" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-3">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="inline-block rounded-full border border-gray-200 px-5 py-2 font-medium text-iaeva-blue-dark hover:border-iaeva-blue"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  </PageLayout>
);

export default NotFound;
