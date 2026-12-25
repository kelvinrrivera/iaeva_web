import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import { HERRAMIENTAS } from '@/content/herramientas';

const GRUPOS = [...new Set(HERRAMIENTAS.map((h) => h.grupo))];

const HerramientasPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <PageLayout>
      <SEOHead
        title="Herramientas y plantillas gratis para clínicas | IAEVA"
        description="Odontograma online, consentimientos informados, historias clínicas, presupuesto dental y mensajes de cita. Gratis, sin registro y sin enviar datos de pacientes."
        canonicalUrl="/herramientas"
        breadcrumbs={[{ name: 'Inicio', url: '/' }, { name: 'Herramientas', url: '/herramientas' }]}
        structuredData={[{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': 'https://iaeva.com/herramientas#webpage',
          url: 'https://iaeva.com/herramientas',
          name: 'Herramientas y plantillas gratis para clínicas',
          inLanguage: 'es',
          isPartOf: { '@id': 'https://iaeva.com/#website' },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: HERRAMIENTAS.map((h, i) => ({ '@type': 'ListItem', position: i + 1, name: h.nombre, url: `https://iaeva.com/herramientas/${h.slug}` })),
          },
        }]}
      />
      <div className="bg-iaeva-bg-light pb-12 pt-24 md:pt-28">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight text-gray-900 md:text-5xl md:leading-tight">Herramientas gratis para tu clínica</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-700">
            Rellena, imprime o descarga. Sin registro, y los datos de tus pacientes no salen de tu navegador.
          </p>
        </div>
      </div>
      <div className="container mx-auto max-w-6xl space-y-12 px-4 py-12 md:px-6">
        {GRUPOS.map((g) => (
          <section key={g} aria-labelledby={g.replace(/\W/g, '')}>
            <h2 id={g.replace(/\W/g, '')} className="text-2xl font-bold text-gray-900">{g}</h2>
            <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
              {HERRAMIENTAS.filter((h) => h.grupo === g).map((h) => (
                <li key={h.slug} className="border-t border-gray-200 py-5">
                  <Link to={`/herramientas/${h.slug}`} className="text-lg font-semibold text-iaeva-blue-dark underline-offset-4 hover:underline">{h.nombre}</Link>
                  <p className="mt-1 text-gray-700">{h.intro}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageLayout>
  );
};

export default HerramientasPage;
