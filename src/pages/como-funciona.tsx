import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import ConversationDemo from '@/components/como-funciona/ConversationDemo';
import { organizationSchema, generateBreadcrumbs, socialProfiles, createFAQSchema } from '@/lib/schema';
import { SIGNUP_URL } from '@/config/app-urls';
import { buildSituations } from '@/content/como-funciona';

const FAQS = [
  {
    question: '¿El paciente sabe que habla con una IA?',
    answer: 'Sí. IAEVA lo dice en el primer mensaje y ofrece hablar con una persona del equipo. La clínica no puede ocultar ese aviso.',
  },
  {
    question: '¿Puedo entrar yo en una conversación?',
    answer: 'Cuando quieras. Respondes desde la bandeja con el mismo número de la clínica y la IA se queda en pausa en ese chat.',
  },
  {
    question: '¿Puede dar una cita a una hora ocupada?',
    answer: 'IAEVA solo ofrece los horarios que tu agenda tiene libres para la duración de ese servicio, y no reserva hasta que el paciente confirma.',
  },
  {
    question: '¿Da consejos médicos?',
    answer: 'No. No diagnostica ni recomienda medicación. Pasa esas preguntas a tu equipo y, si el mensaje parece una urgencia, indica al paciente que llame a emergencias.',
  },
];

const ComoFunciona = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbs = generateBreadcrumbs([
    { name: 'Inicio', url: '/' },
    { name: 'Cómo funciona', url: '/como-funciona' },
  ]);

  return (
    <PageLayout>
      <SEOHead
        title="Cómo funciona IAEVA: citas por WhatsApp paso a paso"
        description="Mira qué pasa cuando un paciente escribe por WhatsApp a tu clínica: IAEVA consulta la agenda, ofrece horarios libres, confirma la cita y avisa a tu equipo."
        canonicalUrl="/como-funciona"
        keywords="cómo funciona asistente WhatsApp clínica, citas por WhatsApp, chatbot citas clínica, agenda automática WhatsApp"
        structuredData={[organizationSchema, createFAQSchema(FAQS)]}
        socialProfiles={socialProfiles}
        breadcrumbs={breadcrumbs}
      />
      <div className="bg-iaeva-bg-light pb-16 pt-28 md:pt-32">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h1 className="max-w-3xl font-display text-3xl font-bold text-gray-900 md:text-5xl md:leading-tight">
            Qué pasa cuando un paciente escribe a tu clínica por WhatsApp
          </h1>
          <p className="mb-7 mt-4 max-w-2xl text-lg text-gray-700">
            Elige qué escribe el paciente y avanza paso a paso. A un lado, su conversación; al otro, lo que ocurre en tu clínica.
          </p>
          <ConversationDemo />
        </div>
      </div>

      <section aria-labelledby="por-escrito" className="bg-white py-14">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h2 id="por-escrito" className="font-display text-2xl font-bold text-gray-900 md:text-3xl">Los tres casos, por escrito</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {buildSituations().map((s) => (
              <div key={s.id}>
                <h3 className="text-lg font-semibold text-gray-900">{s.label}</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-gray-700 marker:text-gray-500">
                  {s.steps.map((step) => (
                    <li key={step.title}>{step.title}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="preguntas" className="bg-gray-50 py-14">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <h2 id="preguntas" className="font-display text-2xl font-bold text-gray-900 md:text-3xl">Preguntas frecuentes</h2>
          <dl className="mt-8 space-y-8">
            {FAQS.map((f) => (
              <div key={f.question}>
                <dt className="text-lg font-semibold text-gray-900">{f.question}</dt>
                <dd className="mt-2 leading-relaxed text-gray-700">{f.answer}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={SIGNUP_URL} className="inline-block rounded-full bg-iaeva-blue-dark px-7 py-3 font-semibold text-white hover:bg-sky-800">
              Probar 14 días gratis
            </a>
            <Link to="/cumplimiento-normativo" className="font-medium text-iaeva-blue-dark underline underline-offset-4">
              Cómo protege los datos de tus pacientes
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ComoFunciona;
