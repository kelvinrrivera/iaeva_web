import { Calendar, Clock, MessageSquare, TrendingUp, Users, Shield, ArrowRight } from 'lucide-react';
import { SIGNUP_URL } from '@/config/app-urls';
import { useTranslation } from 'react-i18next';

/**
 * Qué hace IAEVA, en dos niveles (2026-12-17).
 *
 * Arriba, las tres promesas que deciden la compra: responde de noche, rellena las
 * cancelaciones y cada lunes enseña el dinero. Debajo, en pequeño, lo que las refuerza.
 * Antes eran seis tarjetas iguales y una clínica pequeña no sabía qué importaba más.
 *
 * Sin animación de entrada: el texto se ve aunque el JavaScript tarde, que es lo que leen
 * los buscadores y lo que cuenta para el LCP.
 */
const MAIN = [
  { key: 'ai', icon: MessageSquare, color: 'bg-iaeva-blue' },
  { key: 'appointments', icon: Calendar, color: 'bg-iaeva-purple' },
  { key: 'security', icon: TrendingUp, color: 'bg-iaeva-teal' },
] as const;

const ALSO = [
  { key: 'omnichannel', icon: Shield },
  { key: 'analytics', icon: Clock },
  { key: 'integration', icon: Users },
] as const;

const Features = () => {
  const { t } = useTranslation('home');

  return (
    <section className="py-20 bg-gradient-to-b from-white to-iaeva-bg-light" aria-labelledby="features-heading">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-iaeva-bg-light text-iaeva-blue font-medium text-sm mb-3">
            {t('features.badge')}
          </span>
          <h2 id="features-heading" className="text-3xl md:text-4xl font-display font-bold mb-6">
            {t('features.heading')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{t('features.description')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MAIN.map(({ key, icon: Icon, color }) => (
            <article key={key} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-soft">
              <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center mb-5`}>
                <Icon className="h-7 w-7 text-white" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-red-600 mb-1">{t(`features.items.${key}.pain`)}</p>
              <h3 className="text-xl font-semibold mb-3">{t(`features.items.${key}.title`)}</h3>
              <p className="text-gray-600">{t(`features.items.${key}.description`)}</p>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-semibold text-gray-800 mb-5">{t('features.also_heading')}</h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ALSO.map(({ key, icon: Icon }) => (
              <li key={key} className="flex gap-3">
                <Icon className="h-5 w-5 text-iaeva-blue shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-gray-800">{t(`features.items.${key}.title`)}</p>
                  <p className="text-sm text-gray-600 mt-1">{t(`features.items.${key}.description`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 text-center">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center text-white bg-gradient-to-r from-iaeva-blue to-iaeva-purple transition-colors font-medium px-6 py-3 rounded-full"
          >
            {t('features.cta')}
            <ArrowRight size={16} className="ml-2" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
