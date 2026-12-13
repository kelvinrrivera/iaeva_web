/**
 * Formato de los artículos del blog (2026-12-13).
 *
 * Cada artículo es un módulo en `posts/` con sus metadatos, un resumen que responde a
 * la pregunta desde el principio, preguntas frecuentes y las fuentes que cita. De aquí
 * salen la página, su JSON-LD (BlogPosting, FAQPage, BreadcrumbList), el sitemap, el
 * listado del blog y `llms.txt` / `llms-full.txt` (scripts/generate-blog-data.mjs).
 *
 * Reglas de contenido, para no volver a lo que hubo que retirar:
 * - Ninguna cifra sin fuente. Si es un ejemplo, se dice que es un ejemplo.
 * - Nada que IAEVA no haga hoy (llamadas, SMS, triaje, certificaciones).
 * - El slug no cambia nunca: es la URL que ya posiciona.
 */
export interface Faq {
  q: string;
  a: string;
}

export interface Source {
  label: string;
  url: string;
}

export interface Post {
  slug: string;
  title: string;
  /** Meta description: 140–160 caracteres, con la respuesta, no con promesas. */
  description: string;
  /** Fecha de publicación original (YYYY-MM-DD). No se toca al actualizar. */
  date: string;
  /** Última revisión del contenido (YYYY-MM-DD). */
  updated: string;
  authorId: keyof typeof import('./authors').AUTHORS;
  category: string;
  tags: string[];
  coverImage: string;
  readingTime: string;
  /** 3–5 frases que contestan la pregunta del título. Se muestran arriba. */
  summary: string[];
  /** HTML del cuerpo. Cada <h2> lleva id: de ahí sale el índice. */
  html: string;
  faqs: Faq[];
  sources: Source[];
}
