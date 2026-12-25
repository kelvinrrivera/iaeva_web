import { useEffect } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import Tarjeta from '@/components/herramientas/Tarjeta';
import { HERRAMIENTAS } from '@/content/herramientas';

const GRUPOS = [...new Set(HERRAMIENTAS.map((h) => h.grupo))];

/** Columnas según cuántas hay en el grupo, para que ninguna fila quede coja. */
const REJILLA: Record<number, { cols: string; sizes: string }> = {
  2: { cols: 'sm:grid-cols-2', sizes: '(min-width: 1152px) 540px, (min-width: 640px) 50vw, 100vw' },
  3: { cols: 'md:grid-cols-3', sizes: '(min-width: 1152px) 352px, (min-width: 768px) 33vw, 100vw' },
  4: { cols: 'sm:grid-cols-2 lg:grid-cols-4', sizes: '(min-width: 1152px) 260px, (min-width: 640px) 50vw, 100vw' },
};

const HerramientasPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <PageLayout>
      <SEOHead
        title="Herramientas y plantillas gratis para clínicas | IAEVA"
        description="Odontograma online, consentimientos informados, historias clínicas, presupuesto dental y mensajes de cita. Gratis, sin registro y sin enviar datos de pacientes."
        canonicalUrl="/herramientas"
        ogImage="/images/herramientas/odontograma-og.jpg"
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
      <div className="bg-iaeva-bg-light pb-16 pt-24 md:pb-24 md:pt-28">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight text-gray-900 md:text-5xl md:leading-tight">Herramientas gratis para tu clínica</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-700">
            Rellena, imprime o descarga. Sin registro, y los datos de tus pacientes no salen de tu navegador.
          </p>
          <div className="mt-10 space-y-14 md:mt-12 md:space-y-20">
            {GRUPOS.map((g, i) => {
              const lista = HERRAMIENTAS.filter((h) => h.grupo === g);
              const { cols, sizes } = REJILLA[lista.length] ?? REJILLA[3];
              const id = g.replace(/\W/g, '');
              return (
                <section key={g} aria-labelledby={id}>
                  <h2 id={id} className="text-2xl font-bold text-gray-900 md:text-3xl">{g}</h2>
                  <ul className={`mt-6 grid gap-5 md:gap-6 ${cols}`}>
                    {lista.map((h) => <li key={h.slug}><Tarjeta h={h} sizes={sizes} eager={i === 0} /></li>)}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default HerramientasPage;
