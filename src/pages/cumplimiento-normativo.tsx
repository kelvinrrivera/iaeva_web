import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import { organizationSchema, generateBreadcrumbs, socialProfiles, createFAQSchema } from '@/lib/schema';
import { SIGNUP_URL } from '@/config/app-urls';
import { MARKETS, MEASURES, COMPLIANCE_DISCLAIMER, LAST_REVIEWED } from '@/content/platform';

const FAQS = [
  {
    question: '¿IAEVA cumple el AI Act (Reglamento europeo de Inteligencia Artificial)?',
    answer:
      'IAEVA es un sistema de riesgo limitado: gestiona citas y no diagnostica, no trata ni prioriza pacientes. La obligación que le aplica es la de transparencia del artículo 50, en vigor desde el 2 de agosto de 2026: el paciente debe saber que habla con una IA. IAEVA lo avisa en el primer mensaje, lo confirma siempre que se le pregunta y no permite que la clínica lo oculte.',
  },
  {
    question: '¿Qué cambió con el Ómnibus Digital?',
    answer:
      'El Reglamento (UE) 2026/1744 aplazó las obligaciones de los sistemas de alto riesgo hasta diciembre de 2027 y agosto de 2028, pero no la transparencia de los chatbots, que sigue aplicando desde agosto de 2026. Como IAEVA no es de alto riesgo, su calendario no cambia.',
  },
  {
    question: '¿IAEVA guarda la historia clínica de mis pacientes?',
    answer:
      'No. Guarda lo necesario para la agenda: nombre, teléfono, citas, visitas y las conversaciones de WhatsApp. Las notas de voz se borran tras transcribirlas, como máximo a las 24 horas.',
  },
  {
    question: '¿Dónde se guardan los datos?',
    answer: 'La base de datos está alojada en la Unión Europea, en Irlanda. Cada clínica solo puede ver sus propios datos.',
  },
  {
    question: '¿Quién es el responsable de los datos de los pacientes?',
    answer:
      'La clínica es la responsable del tratamiento. IAEVA trata los datos por cuenta de la clínica, como encargado, y solo para prestar el servicio.',
  },
  {
    question: '¿Puede IAEVA enviar mensajes promocionales a mis pacientes?',
    answer:
      'Solo a quienes dieron permiso, y ese permiso queda registrado con su fecha. Los recordatorios de cita no son publicidad. Fuera de la ventana de 24 horas de WhatsApp solo se envían plantillas aprobadas por Meta.',
  },
];

const CumplimientoNormativo = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbs = generateBreadcrumbs([
    { name: 'Inicio', url: '/' },
    { name: 'Cumplimiento normativo', url: '/cumplimiento-normativo' },
  ]);

  return (
    <PageLayout>
      <SEOHead
        title="Cumplimiento normativo: AI Act, RGPD y leyes de datos por país | IAEVA"
        description="Cómo cumple IAEVA el AI Act, el RGPD y las leyes de protección de datos de México, Colombia, Argentina, Chile y República Dominicana: aviso de IA, sin diagnóstico, supervisión humana y datos en la UE."
        canonicalUrl="/cumplimiento-normativo"
        keywords="AI Act clínicas, cumplimiento RGPD asistente IA, chatbot WhatsApp protección de datos, ley 1581 chatbot, LFPDPPP asistente virtual, artículo 50 AI Act"
        structuredData={[organizationSchema, createFAQSchema(FAQS)]}
        socialProfiles={socialProfiles}
        breadcrumbs={breadcrumbs}
      />

      <main>
        <section className="pt-28 pb-14 bg-iaeva-bg-light">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <nav aria-label="Ruta" className="text-sm text-gray-500">
              <Link to="/" className="hover:text-iaeva-blue-dark">Inicio</Link> / Cumplimiento normativo
            </nav>
            <h1 className="mt-4 text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
              Cumplimiento normativo en cada país
            </h1>
            <p className="mt-6 text-lg text-gray-700 leading-relaxed max-w-3xl">
              IAEVA es un asistente de WhatsApp que gestiona la agenda de clínicas y centros de salud. Esta página
              explica qué leyes aplican en cada mercado donde está disponible y qué hace el producto para cumplirlas.
            </p>
            <p className="mt-3 text-sm text-gray-500">
              Revisado el <time dateTime={LAST_REVIEWED}>13 de diciembre de 2026</time>.
            </p>
          </div>
        </section>

        <section aria-labelledby="ai-act" className="py-14 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 id="ai-act" className="text-2xl md:text-3xl font-display font-bold text-gray-900">
              Reglamento europeo de Inteligencia Artificial (AI Act)
            </h2>
            <div className="mt-5 space-y-4 text-gray-700 leading-relaxed">
              <p>
                El Reglamento (UE) 2024/1689, conocido como AI Act o RIA, clasifica los sistemas de IA por su riesgo.
                IAEVA es un sistema de <strong>riesgo limitado</strong>: su finalidad es administrativa (dar citas,
                horarios y precios). No diagnostica, no recomienda tratamientos y no ordena a los pacientes por gravedad,
                así que no es un producto sanitario ni un sistema de triaje de alto riesgo.
              </p>
              <p>
                La obligación que le aplica es la de <strong>transparencia del artículo 50</strong>, en vigor desde el 2
                de agosto de 2026: quien habla con una IA tiene que saberlo. El Ómnibus Digital (Reglamento UE
                2026/1744) aplazó las obligaciones de alto riesgo, pero no esta.
              </p>
              <p>
                En España la supervisión corresponde a la Agencia Española de Supervisión de la Inteligencia Artificial
                (AESIA).
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="medidas" className="py-14 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 id="medidas" className="text-2xl md:text-3xl font-display font-bold text-gray-900">
              Qué hace el producto
            </h2>
            <dl className="mt-8 space-y-8">
              {MEASURES.map((m) => (
                <div key={m.title}>
                  <dt className="text-lg font-semibold text-gray-900">{m.title}</dt>
                  <dd className="mt-2 text-gray-700 leading-relaxed">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="paises" className="py-14 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 id="paises" className="text-2xl md:text-3xl font-display font-bold text-gray-900">
              Leyes de protección de datos por país
            </h2>
            <dl className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
              {MARKETS.map((m) => (
                <div key={m.code} className="grid gap-2 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-semibold text-gray-900">{m.name}</dt>
                  <dd className="text-gray-700 leading-relaxed">
                    <ul className="space-y-1">
                      {m.laws.map((l) => <li key={l}>{l}</li>)}
                    </ul>
                    {m.note && <p className="mt-2 text-sm text-gray-500">{m.note}</p>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-gray-700 leading-relaxed">
              En todos los países se aplica además la Política de WhatsApp Business de Meta: el paciente inicia la
              conversación o da su permiso, y los mensajes fuera de la ventana de 24 horas usan plantillas aprobadas.
            </p>
          </div>
        </section>

        <section aria-labelledby="preguntas" className="py-14 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 id="preguntas" className="text-2xl md:text-3xl font-display font-bold text-gray-900">Preguntas frecuentes</h2>
            <dl className="mt-8 space-y-8">
              {FAQS.map((f) => (
                <div key={f.question}>
                  <dt className="text-lg font-semibold text-gray-900">{f.question}</dt>
                  <dd className="mt-2 text-gray-700 leading-relaxed">{f.answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-12 text-sm text-gray-500">{COMPLIANCE_DISCLAIMER}</p>
            <a
              href={SIGNUP_URL}
              className="mt-8 inline-block rounded-full bg-iaeva-blue-dark px-7 py-3 font-semibold text-white hover:bg-iaeva-blue"
            >
              Probar 7 días gratis
            </a>
          </div>
        </section>
      </main>
    </PageLayout>
  );
};

export default CumplimientoNormativo;
