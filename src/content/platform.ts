/**
 * Hechos del producto que la landing publica: mercados, normativa, medidas y planes.
 *
 * Fuente única para la home, la página de cumplimiento, los datos estructurados y
 * `public/llms.txt`. Cada afirmación de aquí tiene que existir en la aplicación
 * (`app.iaeva.com`): los precios salen de `lib/billing/plans.ts` y las medidas de
 * cumplimiento de `docs/production/AI-ACT.md` del repositorio de la app.
 *
 * Regla: nada de «certificado» ni «100 % conforme». La revisión jurídica por país está
 * pendiente; lo que se publica es cómo está diseñado el producto.
 *
 * Revisado: 2026-12-16.
 */

export const LAST_REVIEWED = '2026-12-23';

export interface Market {
  code: string;
  name: string;
}

export const MARKETS: Market[] = [
  { code: 'ES', name: 'España' },
  { code: 'MX', name: 'México' },
  { code: 'CO', name: 'Colombia' },
  { code: 'AR', name: 'Argentina' },
  { code: 'CL', name: 'Chile' },
  { code: 'DO', name: 'República Dominicana' },
  { code: 'PE', name: 'Perú' },
  { code: 'EC', name: 'Ecuador' },
  { code: 'GT', name: 'Guatemala' },
  { code: 'HN', name: 'Honduras' },
  { code: 'SV', name: 'El Salvador' },
  { code: 'CR', name: 'Costa Rica' },
  { code: 'PA', name: 'Panamá' },
  { code: 'PY', name: 'Paraguay' },
  { code: 'UY', name: 'Uruguay' },
];

export const MARKET_NAMES = MARKETS.map((m) => m.name);

/** Medidas que existen en el producto hoy. Cada una corresponde a código en la app. */
export const MEASURES: { title: string; text: string }[] = [
  {
    title: 'Siempre dice que es una IA',
    text:
      'El primer mensaje avisa de que habla un asistente con inteligencia artificial y explica cómo hablar con una persona. Si el paciente pregunta «¿eres una persona?», la respuesta es siempre clara. La clínica no puede configurarlo para ocultarlo.',
  },
  {
    title: 'No diagnostica ni hace triaje',
    text:
      'Solo gestiona agenda y recepción. Ante una consulta clínica o una posible urgencia no opina: da el número oficial de emergencias del país y avisa al equipo. Por eso es un sistema de riesgo limitado, no de alto riesgo.',
  },
  {
    title: 'Una persona puede tomar el control',
    text:
      'Recepción ve todas las conversaciones en directo, puede atender, transferir a un compañero y devolver la conversación al asistente. La IA se calla mientras atiende una persona.',
  },
  {
    title: 'Mensajes solo con permiso',
    text:
      'Los recordatorios de cita son servicio. Los mensajes de reactivación solo llegan a pacientes que dieron permiso, que queda registrado con su fecha. Fuera de la ventana de 24 h de WhatsApp solo se usan plantillas aprobadas por Meta.',
  },
  {
    title: 'Datos mínimos y alojados en la UE',
    text:
      'La base de datos está en la Unión Europea (Irlanda). Las notas de voz se borran tras transcribirlas, como máximo a las 24 horas, y no se guarda historia clínica. Cada clínica solo ve sus datos y las credenciales se guardan cifradas.',
  },
  {
    title: 'La clínica decide sobre sus datos',
    text:
      'La clínica es la responsable del tratamiento e IAEVA trata los datos por su cuenta, como encargado. La integración con otros sistemas usa claves que la clínica crea y puede revocar.',
  },
];

export const COMPLIANCE_DISCLAIMER =
  'Esta información describe cómo está diseñado IAEVA y no es asesoramiento jurídico. Cada clínica mantiene sus propias obligaciones, como informar a sus pacientes en su aviso de privacidad.';

// ── Planes ──────────────────────────────────────────────────────────────────

/** Copia de la app: 14 días con tarjeta y cobro automático al terminar (D-17). */
export const TRIAL_DAYS = 14;
/** El anual son 10 cuotas: 2 meses gratis (`lib/billing/pricing.ts` de la app). */
export const ANNUAL_FREE_MONTHS = 2;
export const annualPrice = (monthlyUsd: number) => monthlyUsd * (12 - ANNUAL_FREE_MONTHS);
export const annualMonthlyEquivalent = (monthlyUsd: number) =>
  Math.round((annualPrice(monthlyUsd) / 12) * 100) / 100;
export const FOUNDERS = { slots: 25, discountPct: 50 };

export interface Plan {
  id: string;
  name: string;
  usd: number;
  tagline: string;
  features: string[];
  popular?: boolean;
}

/** Copia de `lib/billing/plans.ts` (app). Si cambia allí, cambia aquí. */
export const PLANS: Plan[] = [
  {
    id: 'consulta',
    name: 'Consulta',
    usd: 39,
    tagline: 'Para quien atiende solo',
    features: [
      '1 profesional, con acceso para recepción',
      'Asistente de WhatsApp 24/7 que agenda, cambia y cancela citas',
      'Confirmaciones y recordatorios automáticos',
      'Agenda, sala de espera y pantalla de turnos',
      'Fichas, reactivación de pacientes y finanzas',
      'Hasta 1.500 mensajes al mes',
    ],
  },
  {
    id: 'clinica',
    name: 'Clínica',
    usd: 79,
    tagline: 'Para clínicas con varios profesionales',
    popular: true,
    features: [
      'Hasta 5 profesionales, cada uno con su agenda',
      'Todo lo del plan Consulta',
      'Bonos y paquetes de sesiones',
      'Equipo con roles y rendimiento por profesional',
      'Hasta 5.000 mensajes al mes',
      'Soporte prioritario por WhatsApp',
    ],
  },
  {
    id: 'centro',
    name: 'Centro',
    usd: 149,
    tagline: 'Para centros grandes o con varias sedes',
    features: [
      'Profesionales ilimitados',
      'Todo lo del plan Clínica',
      'Varias sedes',
      'Configuración inicial hecha por nuestro equipo',
      'Hasta 15.000 mensajes al mes',
      'Soporte directo con el equipo de IAEVA',
    ],
  },
];

export const DEVELOPERS_URL = 'https://app.iaeva.com/developers';

/** Preguntas de la home (faq.question1..N en el locale): las usan el FAQ y su FAQPage. */
export const FAQ_KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
