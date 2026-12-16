import { Moon, CalendarX, UserX, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * El problema antes que la solución: las cuatro fugas por las que una clínica pierde citas.
 * Cada una tiene su respuesta en la sección siguiente (Features), en el mismo orden.
 */
const ITEMS = [
  { key: 'night', Icon: Moon },
  { key: 'cancel', Icon: CalendarX },
  { key: 'noshow', Icon: UserX },
  { key: 'recall', Icon: RotateCcw },
] as const;

const PainPoints = () => {
  const { t } = useTranslation('home');
  return (
    <section aria-labelledby="pain-title" className="py-20 bg-iaeva-bg-dark text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="max-w-2xl">
          <h2 id="pain-title" className="text-3xl md:text-4xl font-display font-bold leading-tight">
            {t('pain.heading')}
          </h2>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed">{t('pain.description')}</p>
        </div>

        <ul className="mt-12 grid sm:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {ITEMS.map(({ key, Icon }) => (
            <li key={key} className="bg-iaeva-bg-dark p-7">
              <Icon className="h-6 w-6 text-red-300" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold">{t(`pain.items.${key}.title`)}</h3>
              <p className="mt-2 text-gray-300 leading-relaxed">{t(`pain.items.${key}.text`)}</p>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-xl font-medium text-iaeva-teal">{t('pain.closing')}</p>
      </div>
    </section>
  );
};

export default PainPoints;
