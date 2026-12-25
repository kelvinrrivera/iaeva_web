import '@/lib/blog/blog.css';
import { useEffect, type ComponentType } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import NotFound from '@/pages/NotFound';
import { createFAQSchema } from '@/lib/schema';
import { SIGNUP_URL, salesWhatsAppUrl } from '@/config/app-urls';
import Tarjeta from '@/components/herramientas/Tarjeta';
import { getHerramienta } from '@/content/herramientas';
import DocumentoRellenable from '@/components/herramientas/DocumentoRellenable';
import EnlaceWhatsApp from '@/components/herramientas/EnlaceWhatsApp';
import MensajeCita from '@/components/herramientas/MensajeCita';
import Odontograma from '@/components/herramientas/Odontograma';
import PresupuestoDental from '@/components/herramientas/PresupuestoDental';

const COMPONENTES: Record<string, ComponentType> = {
  odontograma: Odontograma,
  'presupuesto-dental': PresupuestoDental,
  'mensaje-confirmacion-cita': MensajeCita,
  'enlace-whatsapp-clinica': EnlaceWhatsApp,
};

const fecha = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

const HerramientaPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const h = getHerramienta(slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!h) return <NotFound />;

  const url = `/herramientas/${h.slug}`;
  const Tool = COMPONENTES[h.slug];

  return (
    <PageLayout>
      <SEOHead
        title={`${h.title} | IAEVA`}
        description={h.description}
        canonicalUrl={url}
        ogImage={`/images/herramientas/${h.slug}-og.jpg`}
        breadcrumbs={[{ name: 'Inicio', url: '/' }, { name: 'Herramientas', url: '/herramientas' }, { name: h.nombre, url }]}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            '@id': `https://iaeva.com${url}#app`,
            name: h.nombre,
            description: h.description,
            url: `https://iaeva.com${url}`,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            browserRequirements: 'Requiere JavaScript',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
            image: `https://iaeva.com/images/herramientas/${h.slug}-og.jpg`,
            inLanguage: 'es',
            dateModified: h.updated,
            publisher: { '@id': 'https://iaeva.com/#organization' },
            ...(h.sources.length ? { citation: h.sources.map((s) => s.url) } : {}),
          },
          createFAQSchema(h.faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <div className="bg-iaeva-bg-light pb-10 pt-24 md:pt-28">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <nav aria-label="Migas de pan" className="mb-4 text-sm">
            <Link to="/herramientas" className="text-iaeva-blue-dark underline underline-offset-4">Herramientas para clínicas</Link>
          </nav>
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight text-gray-900 md:text-5xl md:leading-tight">{h.h1}</h1>
          <p className="mb-8 mt-4 max-w-2xl text-lg text-gray-700">{h.intro}</p>
          {/* `key`: al pasar de un documento a otro no se arrastra lo escrito. */}
          <div className="rounded-2xl bg-white p-4 shadow-sm md:p-8">
            {Tool ? <Tool /> : <DocumentoRellenable key={h.slug} slug={h.slug} />}
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4 py-12 md:px-6">
        <div className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-primary blog-content" dangerouslySetInnerHTML={{ __html: h.html }} />

        <section aria-labelledby="preguntas-frecuentes" className="mt-12">
          <h2 id="preguntas-frecuentes" className="text-2xl font-bold text-gray-900">Preguntas frecuentes</h2>
          <dl className="mt-6 space-y-6">
            {h.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-gray-900">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-gray-700">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="iaeva" className="mt-14 rounded-2xl bg-iaeva-customTeal p-7 text-white md:p-9">
          <h2 id="iaeva" className="text-2xl font-bold">¿Quién contesta el WhatsApp mientras atiendes?</h2>
          <p className="mt-3 text-white/90">
            IAEVA responde a tus pacientes, da y cambia citas en tu agenda y envía los recordatorios. Si hace falta una persona, avisa a tu equipo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/reservar-demo" className="inline-flex min-h-[44px] items-center rounded-lg bg-white px-5 font-semibold text-iaeva-customTeal hover:bg-gray-100">Reservar una demo</Link>
            <a href={SIGNUP_URL} className="inline-flex min-h-[44px] items-center rounded-lg border border-white/70 px-5 font-semibold hover:bg-white/10">Probar 14 días gratis</a>
          </div>
          <p className="mt-4 text-sm text-white/90">
            O pregúntale directamente:{' '}
            <a href={salesWhatsAppUrl(`Hola, vengo de la herramienta «${h.nombre}» y quiero saber cómo funciona IAEVA en mi clínica.`)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              habla con IAEVA por WhatsApp
            </a>. La prueba pide tarjeta y puedes cancelar antes de que termine.
          </p>
        </section>

        <section aria-labelledby="relacionadas" className="mt-12">
          <h2 id="relacionadas" className="text-xl font-bold text-gray-900">También te puede servir</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {h.relacionadas.map((s) => <li key={s}><Tarjeta h={getHerramienta(s)!} sizes="(min-width: 768px) 230px, (min-width: 640px) 33vw, 100vw" compacta /></li>)}
          </ul>
        </section>

        {h.sources.length > 0 && (
          <section aria-labelledby="fuentes" className="mt-12">
            <h2 id="fuentes" className="text-xl font-bold text-gray-900">Fuentes</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-gray-700">
              {h.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="text-sky-800 underline">{s.label}</a></li>)}
            </ol>
          </section>
        )}
        <p className="mt-8 text-sm text-gray-600">Actualizado el <time dateTime={h.updated}>{fecha(h.updated)}</time>.</p>
      </div>
    </PageLayout>
  );
};

export default HerramientaPage;
