import { useLocation } from 'react-router-dom';
import { SALES_WHATSAPP_URL } from '@/config/app-urls';

/**
 * Burbuja «Habla con IAEVA» (2026-12-18). Abre el WhatsApp de ventas, donde responde la
 * propia IAEVA: el visitante prueba en primera persona lo que vivirán sus pacientes.
 *
 * Es un enlace normal (sin JavaScript de terceros ni widget), así no pesa en la carga ni
 * en el LCP. En las guías sube para no tapar la barra fija de descarga.
 */
const WhatsAppBubble = () => {
  const { pathname } = useLocation();
  const aboveStickyBar = pathname.includes('/recursos/guia');

  // Taparía el botón de continuar de la agenda; la página ya enlaza a WhatsApp.
  if (pathname.startsWith('/reservar-demo')) return null;

  return (
    <a
      href={SALES_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Habla con IAEVA por WhatsApp"
      className={`group fixed right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iaeva-blue-dark md:right-6 md:pr-5 ${
        aboveStickyBar ? 'bottom-24' : 'bottom-4 md:bottom-6'
      }`}
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.02 8.82 3.02 15.98c0 2.29.6 4.52 1.75 6.49L3 29l6.72-1.75a13.04 13.04 0 0 0 6.31 1.61h.01c7.18 0 13.02-5.82 13.02-12.98C29.06 8.82 23.22 3 16.04 3Zm0 23.68h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.23-3.99 1.04 1.07-3.88-.26-.4a10.7 10.7 0 0 1-1.65-5.73c0-5.95 4.85-10.79 10.81-10.79 5.96 0 10.8 4.84 10.8 10.8 0 5.95-4.85 10.79-10.87 10.79Zm5.93-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.32-.84 1.06-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.91-1.8-2.23-.19-.32-.02-.5.14-.66.15-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="hidden text-sm font-semibold md:inline">Habla con IAEVA</span>
    </a>
  );
};

export default WhatsAppBubble;
