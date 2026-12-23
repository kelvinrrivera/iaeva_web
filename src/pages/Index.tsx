import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import Hero3D from '@/components/home/hero3d/Hero3D';
import Features from '@/components/home/Features';
import PainPoints from '@/components/home/PainPoints';
import ValueProof from '@/components/home/ValueProof';
import BookEverywhere from '@/components/home/BookEverywhere';
import HowItWorks from '@/components/home/HowItWorks';
import CTASection from '@/components/home/CTASection';
import IAEVAWhatsApp from '@/components/home/IAEVAWhatsApp';
import FAQ from '@/components/home/FAQ';
import TrustBadges from '@/components/home/TrustBadges';
import Integrations from '@/components/home/Integrations';
import Pricing from '@/components/home/Pricing';
import Compliance from '@/components/home/Compliance';
import SEOHead from '@/components/shared/SEOHead';
import { organizationSchema, sitelinksSearchBoxSchema, socialProfiles, createFAQSchema } from '@/lib/schema';
import { PLANS, MARKETS, FAQ_KEYS } from '@/content/platform';
import PageLayout from '@/components/layout/PageLayout';

const Index = () => {
  const { t, i18n } = useTranslation(['home', 'common']);

  // Efecto para forzar el scroll al inicio cuando se carga la página
  useEffect(() => {
    window.scrollTo(0, 0);

    // Prevenir el scroll automático al cargar la página
    if (history.scrollRestoration) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  // FAQPage con las mismas preguntas que muestra el componente FAQ.
  const faqData = createFAQSchema(
    FAQ_KEYS.map((n) => ({ question: t(`faq.question${n}`), answer: t(`faq.answer${n}`) }))
      .filter((f) => !f.question.startsWith('faq.'))
  );

  // SoftwareApplication: precios y países salen de `content/platform.ts`, la misma
  // fuente que la sección de precios, para que el marcado no se desvíe del texto.
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": "https://iaeva.com/#software",
    "name": "IAEVA",
    "url": "https://iaeva.com/",
    "applicationCategory": "BusinessApplication",
    "applicationSubCategory": "Asistente de WhatsApp para clínicas",
    "operatingSystem": "Web",
    "inLanguage": "es",
    "description": t('meta.description'),
    "areaServed": MARKETS.map((m) => ({ "@type": "Country", "name": m.name })),
    "offers": PLANS.map((p) => ({
      "@type": "Offer",
      "name": p.name,
      "price": String(p.usd),
      "priceCurrency": "USD",
      "url": "https://iaeva.com/#precios",
      "availability": "https://schema.org/InStock",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": String(p.usd),
        "priceCurrency": "USD",
        "billingDuration": "P1M",
        "unitText": "MONTH"
      }
    })),
    "featureList": [
      "Citas por WhatsApp 24/7",
      "Recordatorios y confirmación de citas",
      "Lista de espera automática",
      "Bandeja compartida con traspaso a una persona",
      "Aviso de IA conforme al artículo 50 del AI Act",
      "API pública y webhooks para programas de gestión",
      "Sincronización con Google Calendar"
    ],
    "publisher": { "@id": "https://iaeva.com/#organization" }
  };

  return (
    <PageLayout>
      <SEOHead
        // `meta.title` ya empieza por «IAEVA»: añadir el nombre otra vez daba
        // «IAEVA … | IAEVA». Y los ~60 caracteres que Google muestra son escasos,
        // así que repetir la marca quita sitio a lo que diferencia esta página.
        title={t('meta.title')}
        description={t('meta.description')}
        keywords={t('meta.keywords')}
        structuredData={[
          organizationSchema,
          sitelinksSearchBoxSchema,
          softwareAppSchema,
          faqData
        ]}
        socialProfiles={socialProfiles}
        canonicalUrl="/"
      />

      <div>
        {/* La maqueta 3D solo está escrita en español; el francés conserva la portada anterior. */}
        {i18n.language?.startsWith('fr') ? <Hero /> : <Hero3D />}
        <TrustBadges />
        <PainPoints />
        {/* Las tres promesas (Features) y su prueba (ValueProof, el resumen de los lunes)
            van seguidas; lo que las refuerza —reservas fuera de WhatsApp, integraciones—
            pasa detrás de los precios (2026-12-17). */}
        <Features />
        <ValueProof />
        <IAEVAWhatsApp />
        <HowItWorks />
        {/*
          Sección de llamadas por voz retirada (2026-09-23, T28).

          Tres motivos, cualquiera bastaría:

          1. **La función está aplazada** a fase 2 (D-14). Anunciar «Llamadas que generan
             confianza» y «Reservar demo gratuita» promete algo que hoy no se entrega.
          2. **«Habla con la naturalidad de una persona»** contradice la política de
             revelación de IA: el asistente debe decir que lo es, no parecer humano.
          3. El CTA llevaba a una demo con Cal.com que ya no existe.

          El componente se conserva en `components/home/VapiVoice.tsx` para cuando la voz
          entre en fase 2, con sus textos revisados.
        */}
        {/* Fuera de la home (2026-12-16): la guía y el «soporte de primer nivel» sacaban al
            visitante del recorrido de compra sin aportar una razón para probar. */}
        <Compliance />
        <Pricing />
        <BookEverywhere />
        <Integrations />
        <FAQ />
        <CTASection />
      </div>
    </PageLayout>
  );
};


export default Index;
