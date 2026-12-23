import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

// Imagen social por defecto (1200x629). `verify-seo` comprueba que la og:image de cada
// página prerenderizada existe en `dist`, para que no vuelva a apuntar a un fichero ausente.
export const DEFAULT_OG_IMAGE = '/logo/og-image.png';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
  keywords?: string;
  structuredData?: Record<string, unknown>[];
  socialProfiles?: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    instagram?: string;
    youtube?: string;
    pinterest?: string;
  };
  breadcrumbs?: Array<{
    name: string;
    url: string;
  }>;
  hreflang?: Array<{
    lang: string;
    url: string;
  }>;
}

/**
 * Componente para gestionar los metadatos SEO de cada página
 * Versión mejorada con soporte para rich snippets
 */
const siteUrl = 'https://iaeva.com';

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
  keywords,
  structuredData,
  socialProfiles,
  breadcrumbs,
  hreflang
}) => {
  const { i18n } = useTranslation();
  const lang = i18n.language || 'es';
  // El francés se retiró del sitemap y no se mantiene: sus páginas siguen respondiendo
  // para no romper enlaces, pero no deben indexarse ni competir con las españolas.
  const isFrench = lang.startsWith('fr');
  const robots = noIndex || isFrench ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  const ogImageUrl = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  // Construir la URL canónica completa
  const canonical = canonicalUrl ? `${siteUrl}${canonicalUrl}` : undefined;

  // Generar JSON-LD para migas de pan si están definidas
  const breadcrumbsStructuredData = breadcrumbs && breadcrumbs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": `${siteUrl}${crumb.url}`
    }))
  } : null;

  // Combinar todos los datos estructurados
  const allStructuredData = [
    ...(structuredData || []),
    ...(breadcrumbsStructuredData ? [breadcrumbsStructuredData] : [])
  ];

  return (
    <Helmet>
      {/* Metadatos básicos */}
      <html lang={isFrench ? 'fr' : 'es'} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="language" content={lang} />

      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Hreflang tags for internationalization */}
      {hreflang && hreflang.map((item) => (
        <link
          key={item.lang}
          rel="alternate"
          hrefLang={item.lang}
          href={`${siteUrl}${item.url}`}
        />
      ))}

      {/* x-default hreflang - pointing to Spanish version as default */}
      {hreflang && hreflang.find(h => h.lang === 'es') && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`${siteUrl}${hreflang.find(h => h.lang === 'es')?.url}`}
        />
      )}

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:alt" content={title} />
      <meta property="og:locale" content={isFrench ? 'fr_FR' : 'es_ES'} />
      {!isFrench && ['es_MX', 'es_CO', 'es_AR', 'es_CL', 'es_DO'].map((l) => (
        <meta key={l} property="og:locale:alternate" content={l} />
      ))}
      <meta property="og:site_name" content="IAEVA" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />

      {/* Social Profiles */}
      {socialProfiles?.instagram && <meta property="og:see_also" content={socialProfiles.instagram} />}

      {/* No indexación si es necesario */}
      <meta name="robots" content={robots} />

      {/* Structured Data / Schema.org */}
      {allStructuredData.map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEOHead; 