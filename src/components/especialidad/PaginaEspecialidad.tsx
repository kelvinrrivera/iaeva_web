import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, X } from 'lucide-react';
import { SIGNUP_URL } from '@/config/app-urls';
import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import Tarjeta from '@/components/herramientas/Tarjeta';
import ChatEjemplo from './ChatEjemplo';
import { conversacion, CONVERSACIONES } from '@/content/conversaciones';
import { HERRAMIENTAS } from '@/content/herramientas';
import { PLANS } from '@/content/platform';
import type { Especialidad } from '@/content/especialidades';
import { organizationSchema, createFAQSchema, socialProfiles } from '@/lib/schema';

const FOCO = 'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-iaeva-blue/50';
const Acciones = ({ claro = false }: { claro?: boolean }) => (
  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
    <a href={SIGNUP_URL} className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 text-lg font-semibold transition-colors ${claro ? 'bg-iaeva-customTeal text-white hover:bg-[#0b6156]' : 'bg-white text-iaeva-customTeal hover:bg-emerald-50'} ${FOCO}`}>Probar 14 días</a>
    <Link to="/reservar-demo" className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 text-lg font-semibold ring-1 ring-inset transition-colors ${claro ? 'text-iaeva-customTeal ring-iaeva-customTeal/60 hover:bg-white/60' : 'text-white ring-white/60 hover:bg-white/10'} ${FOCO}`}>Reservar una demo</Link>
  </div>
);

const PaginaEspecialidad = ({ e }: { e: Especialidad }) => {
  useEffect(() => { window.scrollTo(0, 0); }, [e.id]);
  const chat = conversacion(e.id);
  const herramientas = e.herramientas.map((s) => HERRAMIENTAS.find((h) => h.slug === s)).filter((h) => h !== undefined);
  return (
    <PageLayout>
      <SEOHead
        title={e.title}
        description={e.description}
        canonicalUrl={e.ruta}
        socialProfiles={socialProfiles}
        breadcrumbs={[{ name: 'Inicio', url: '/' }, { name: chat.enlace, url: e.ruta }]}
        structuredData={[organizationSchema, createFAQSchema(e.faqs), {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: chat.enlace,
          url: `https://iaeva.com${e.ruta}`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'es',
          description: e.resumen,
          offers: PLANS.map((p) => ({ '@type': 'Offer', name: p.name, price: String(p.usd), priceCurrency: 'USD' })),
          publisher: { '@id': 'https://iaeva.com/#organization' },
        }]}
      />

      <section className="bg-[#d6eeed] pb-16 pt-28 md:pb-24 md:pt-32">
        <div className="container mx-auto grid max-w-6xl items-center gap-12 px-4 lg:items-start md:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="lg:pt-16">
            <h1 className="text-balance text-gray-900 font-display text-4xl font-bold leading-[1.1] md:text-5xl">{e.h1}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-800 md:text-xl">{e.intro}</p>
            <Acciones claro />
          </div>
          <ChatEjemplo c={chat} />
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <p className="max-w-3xl text-xl leading-relaxed text-gray-800">{e.resumen}</p>
          <h2 className="mt-14 text-3xl font-bold text-gray-900 md:text-4xl">{e.haceTitulo}</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {e.hace.map((h) => (
              <div key={h.t} className="flex gap-4">
                <Check className="mt-1 h-6 w-6 shrink-0 text-iaeva-teal" aria-hidden="true" />
                <div>
                  <dt className="text-xl font-semibold text-gray-900">{h.t}</dt>
                  <dd className="mt-1.5 leading-relaxed text-gray-700">{h.d}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-iaeva-bg-light py-16 md:py-24">
        <div className="container mx-auto grid max-w-6xl gap-14 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Qué no hace</h2>
            <ul className="mt-6 space-y-4">
              {e.noHace.map((n) => (
                <li key={n} className="flex gap-3 leading-relaxed text-gray-800">
                  <X className="mt-1 h-5 w-5 shrink-0 text-gray-500" aria-hidden="true" />{n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Qué se sabe de los recordatorios</h2>
            <p className="mt-6 leading-relaxed text-gray-800">
              Una revisión de 29 estudios encontró que los recordatorios reducen las ausencias un 34 % de media (Hasvold y Wootton, 2011).
              No hay estudios equivalentes con WhatsApp, así que no te prometemos una cifra: en la prueba ves tus propios datos.
            </p>
            <Link to="/blog/automatizacion-reduce-ausencias-clinicas" className="mt-4 inline-flex min-h-11 items-center font-semibold text-iaeva-blue-dark underline underline-offset-4">Leer el resumen de los estudios</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Plantillas gratis para tu consulta</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3 md:gap-6">
            {herramientas.map((h) => <li key={h.slug}><Tarjeta h={h} compacta sizes="(min-width: 1152px) 352px, (min-width: 640px) 33vw, 100vw" /></li>)}
          </ul>
        </div>
      </section>

      <section className="bg-iaeva-bg-light py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Preguntas frecuentes</h2>
          <div className="mt-6 divide-y divide-gray-300">
            {e.faqs.map((f) => (
              <details key={f.question} className="group">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded py-5 text-lg font-semibold text-gray-900 [&::-webkit-details-marker]:hidden ${FOCO}`}>
                  {f.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-gray-600 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-6 leading-relaxed text-gray-800">{f.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 leading-relaxed text-gray-800">
            Mira también{' '}
            {CONVERSACIONES.filter((c) => c.id !== e.id).map((c, i, l) => (
              <span key={c.id}>
                <Link to={c.ruta} className="font-medium text-iaeva-blue-dark underline underline-offset-4">{c.enlace}</Link>
                {i < l.length - 2 ? ', ' : i === l.length - 2 ? ' e ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="bg-iaeva-customTeal py-16 text-white md:py-20">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="max-w-2xl text-balance text-3xl font-bold md:text-4xl">{e.cierre}</h2>
          <Acciones />
        </div>
      </section>
    </PageLayout>
  );
};

export default PaginaEspecialidad;
