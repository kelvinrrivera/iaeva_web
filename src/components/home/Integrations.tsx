import { Plug, CalendarSync, Webhook, ArrowRight } from 'lucide-react';
import { DEVELOPERS_URL } from '@/content/platform';

/**
 * Integración con el programa de gestión de la clínica.
 *
 * Sustituye al «Proceso de activación en 30 días» (análisis, formación, integración con
 * bases de datos), que describía un servicio de consultoría que IAEVA no presta: el alta
 * es autoservicio y la integración la hace el proveedor del software con la API pública.
 */
const Integrations = () => (
  <section id="integraciones" aria-labelledby="integraciones-title" className="py-20 bg-iaeva-bg-light">
    <div className="container mx-auto px-4 md:px-6 max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-iaeva-blue-dark">
            <Plug className="h-4 w-4" aria-hidden="true" /> Integraciones
          </p>
          <h2 id="integraciones-title" className="mt-3 text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
            Se conecta con el programa de gestión que ya usas
          </h2>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            No hace falta que tu proveedor de software nos dé acceso a su sistema. IAEVA tiene una API pública y
            documentada: tu proveedor la conecta y las dos agendas quedan sincronizadas.
          </p>
          <ul className="mt-8 space-y-5">
            <li className="flex gap-4">
              <Webhook className="h-6 w-6 shrink-0 text-iaeva-teal" aria-hidden="true" />
              <p className="text-gray-700">
                <strong className="text-gray-900">Citas en los dos sentidos.</strong> Las que reserva el asistente por
                WhatsApp llegan al momento a tu programa, y las que creas allí dejan de ofrecerse por WhatsApp.
              </p>
            </li>
            <li className="flex gap-4">
              <Plug className="h-6 w-6 shrink-0 text-iaeva-teal" aria-hidden="true" />
              <p className="text-gray-700">
                <strong className="text-gray-900">Sin compartir más de lo necesario.</strong> Tu sistema puede marcar
                solo «ocupado», sin enviar datos del paciente. Las claves las creas y revocas tú desde Ajustes.
              </p>
            </li>
            <li className="flex gap-4">
              <CalendarSync className="h-6 w-6 shrink-0 text-iaeva-teal" aria-hidden="true" />
              <p className="text-gray-700">
                <strong className="text-gray-900">Google Calendar y calendario universal.</strong> Si no usas un
                programa de gestión, sincroniza tu agenda con Google Calendar o cualquier calendario que lea enlaces ICS.
              </p>
            </li>
          </ul>
          <a
            href={DEVELOPERS_URL}
            className="mt-8 inline-flex items-center gap-2 font-semibold text-iaeva-blue-dark hover:text-iaeva-teal"
          >
            Documentación para desarrolladores <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <figure className="rounded-2xl bg-slate-900 text-slate-100 shadow-xl overflow-hidden" aria-label="Ejemplo: aviso que recibe tu programa cuando el asistente reserva una cita">
          <figcaption className="px-5 py-3 text-xs text-slate-400 border-b border-slate-700">
            Lo que recibe tu programa cuando un paciente reserva por WhatsApp
          </figcaption>
          <pre className="p-5 text-[13px] leading-relaxed overflow-x-auto"><code>{`POST https://tu-programa.com/webhooks/iaeva
IAEVA-Event: appointment.created

{
  "type": "appointment.created",
  "source": "whatsapp",
  "data": { "object": {
    "start": "2026-12-15T09:30:00-04:00",
    "service": { "name": "Limpieza dental" },
    "professional": { "external_id": "DR-04" },
    "patient": { "name": "Pedro Matos" }
  } }
}`}</code></pre>
        </figure>
      </div>
    </div>
  </section>
);

export default Integrations;
