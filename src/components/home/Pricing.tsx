import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { SIGNUP_URL } from '@/config/app-urls';
import {
  PLANS,
  TRIAL_DAYS,
  ANNUAL_FREE_MONTHS,
  annualPrice,
  annualMonthlyEquivalent,
  FOUNDERS,
  MARKET_NAMES,
} from '@/content/platform';

type Cycle = 'monthly' | 'annual';
type Currency = 'USD' | 'EUR';

/** Zonas horarias de España: ahí se muestra en euros, que es como se cobra (misma cifra). */
const SPAIN_ZONES = ['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta'];
const looksLikeSpain = () => {
  try {
    return SPAIN_ZONES.includes(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
};

/** «32,50», «39» o «1.490»: punto de miles y sin decimales si el importe es entero. */
const usd = (n: number) => {
  const [ent, dec] = (Number.isInteger(n) ? String(n) : n.toFixed(2)).split('.');
  const miles = ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return dec ? `${miles},${dec}` : miles;
};

/** Planes con los precios reales de la app (`lib/billing/plans.ts` y `lib/billing/pricing.ts`). */
const Pricing = () => {
  const [cycle, setCycle] = useState<Cycle>('monthly');
  const annual = cycle === 'annual';
  // El HTML prerenderizado va en USD; tras montar, un visitante de España pasa a euros.
  const [currency, setCurrency] = useState<Currency>('USD');
  useEffect(() => {
    if (looksLikeSpain()) setCurrency('EUR');
  }, []);
  const money = (n: number) => (currency === 'EUR' ? `${usd(n)} €` : `${usd(n)} USD`);

  return (
    <section id="precios" aria-labelledby="precios-title" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="max-w-2xl">
          <h2 id="precios-title" className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Precios claros, sin permanencia
          </h2>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            {TRIAL_DAYS} días gratis con todas las funciones. Te pedimos la tarjeta al empezar y no te cobramos nada
            hasta que termina la prueba; si cancelas antes, no pagas. Precios en dólares; en España pagas en euros, con
            la misma cifra.
          </p>
          <p className="mt-4 text-lg text-gray-900 font-medium leading-relaxed">
            Haz la cuenta al revés: si IAEVA te salva una sola cita al mes que valga más que tu plan, ya se ha pagado.
            Todo lo demás es ganancia.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
        <div
          role="radiogroup"
          aria-label="Forma de pago"
          className="inline-flex items-center rounded-full bg-gray-100 p-1 text-sm"
        >
          {(['monthly', 'annual'] as const).map((c) => {
            const selected = cycle === c;
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setCycle(c)}
                className={`rounded-full px-5 py-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iaeva-blue-dark ${
                  selected ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {c === 'monthly' ? (
                  'Mensual'
                ) : (
                  <>
                    Anual{' '}
                    <span className={selected ? 'text-iaeva-teal' : 'text-gray-500'}>
                      ({ANNUAL_FREE_MONTHS} meses gratis)
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
        <div role="radiogroup" aria-label="Moneda" className="inline-flex items-center rounded-full bg-gray-100 p-1 text-sm">
          {(['USD', 'EUR'] as const).map((c) => {
            const selected = currency === c;
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setCurrency(c)}
                className={`rounded-full px-4 py-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iaeva-blue-dark ${
                  selected ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {c === 'USD' ? 'Dólares' : 'Euros (España)'}
              </button>
            );
          })}
        </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {PLANS.map((p) => (
            <article
              key={p.id}
              className={
                p.popular
                  ? 'relative rounded-2xl border-2 border-iaeva-blue-dark p-7 bg-white shadow-lg'
                  : 'rounded-2xl border border-gray-200 p-7 bg-white'
              }
            >
              {p.popular && (
                <p className="absolute -top-3 left-7 rounded-full bg-iaeva-blue-dark px-3 py-0.5 text-xs font-semibold text-white">
                  El más elegido
                </p>
              )}
              <h3 className="text-xl font-bold text-gray-900">{p.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{p.tagline}</p>
              <p className="mt-5">
                <span className="text-4xl font-display font-bold text-gray-900">
                  {money(annual ? annualMonthlyEquivalent(p.usd) : p.usd)}
                </span>
                <span className="text-gray-500"> / mes</span>
              </p>
              <p className="mt-1 min-h-[1.25rem] text-sm text-gray-600">
                {annual ? (
                  <>
                    {money(annualPrice(p.usd))} al año.{' '}
                    <span className="font-semibold text-iaeva-teal">Ahorras {money(p.usd * ANNUAL_FREE_MONTHS)}.</span>
                  </>
                ) : (
                  'Pago mes a mes'
                )}
              </p>
              <ul className="mt-6 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[15px] text-gray-700">
                    <Check className="h-5 w-5 shrink-0 text-iaeva-teal" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={SIGNUP_URL}
                className={
                  p.popular
                    ? 'mt-8 block rounded-full bg-iaeva-blue-dark py-3 text-center font-semibold text-white hover:bg-iaeva-blue'
                    : 'mt-8 block rounded-full border border-gray-300 py-3 text-center font-semibold text-gray-900 hover:border-iaeva-blue-dark'
                }
              >
                Probar {TRIAL_DAYS} días gratis
              </a>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-gray-600">
          Todos los planes incluyen la bandeja compartida, la lista de espera con relleno automático de horarios, la
          confirmación de citas con riesgo de ausencia, los avisos de revisión, la gestión de la agenda desde tu
          WhatsApp, el resumen semanal, la página de reservas con su widget, el conector para asistentes de IA y la API
          para conectar tu programa de gestión. Las primeras {FOUNDERS.slots} clínicas tienen un {FOUNDERS.discountPct}&nbsp;%
          de descuento de por vida en el pago mensual. Disponible en {MARKET_NAMES.slice(0, -1).join(', ')} y{' '}
          {MARKET_NAMES.at(-1)}. Los mensajes de WhatsApp los factura Meta directamente a tu cuenta.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
