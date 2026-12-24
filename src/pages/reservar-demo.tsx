import { useEffect, useRef, useState } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import { organizationSchema, generateBreadcrumbs, socialProfiles } from '@/lib/schema';
import { APP_URL, DEMO_BOOKING_URL, SALES_WHATSAPP_URL } from '@/config/app-urls';

// En el prerenderizado no se pide la agenda: el HTML guardado lleva solo el texto.
const PRERENDER = typeof navigator !== 'undefined' && navigator.webdriver && !window.location.search.includes('agenda=');

const ReservarDemo = () => {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== APP_URL || e.source !== frame.current?.contentWindow) return;
      if (e.data?.source !== 'iaeva-booking') return;
      if (e.data.type === 'resize' && typeof e.data.height === 'number') setHeight(Math.max(420, e.data.height));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <PageLayout>
      <SEOHead
        title="Reserva una demo de IAEVA para tu clínica"
        description="Elige día y hora para una videollamada de 10 minutos y mira cómo contestaría IAEVA a los pacientes de tu clínica por WhatsApp. Gratis y sin compromiso."
        canonicalUrl="/reservar-demo"
        keywords="demo IAEVA, demo asistente WhatsApp clínica, demo software citas clínica"
        structuredData={[organizationSchema]}
        socialProfiles={socialProfiles}
        breadcrumbs={generateBreadcrumbs([{ name: 'Inicio', url: '/' }, { name: 'Reserva una demo', url: '/reservar-demo' }])}
      />
      <div className="bg-iaeva-bg-light pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight text-gray-900 md:text-5xl md:leading-tight">
            Te enseñamos IAEVA con los servicios de tu clínica
          </h1>
          <p className="mb-8 mt-4 max-w-2xl text-lg text-gray-700">
            Una videollamada de 10 minutos con Kelvin, fundador de IAEVA. Elige la hora y te llega la confirmación por WhatsApp, igual que a tus pacientes.
          </p>
          {!PRERENDER && (
            <iframe
              ref={frame}
              src={DEMO_BOOKING_URL}
              title="Elige día y hora para la demo"
              className="block w-full border-0"
              style={{ height, colorScheme: 'light' }}
            />
          )}
          <p className="mt-6 text-gray-700">
            ¿Prefieres escribir?{' '}
            <a href={SALES_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-iaeva-blue-dark underline underline-offset-4">
              Habla con IAEVA por WhatsApp
            </a>
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default ReservarDemo;
