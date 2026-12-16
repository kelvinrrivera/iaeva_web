import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * Prueba de valor: el resumen semanal que IAEVA manda al dueño. El texto del ejemplo copia
 * el de la plantilla real (`owner_weekly_value` en la app); las cifras son de ejemplo y se
 * dice así junto al mensaje.
 */
const POINTS = ['weekly', 'panel', 'risk'] as const;

const ValueProof = () => {
  const { t } = useTranslation('home');
  return (
    <section aria-labelledby="value-title" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 id="value-title" className="text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
            {t('value_proof.heading')}
          </h2>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">{t('value_proof.description')}</p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((k) => (
              <li key={k} className="flex gap-3 text-gray-800">
                <Check className="h-6 w-6 shrink-0 text-iaeva-teal" aria-hidden="true" />
                {t(`value_proof.points.${k}`)}
              </li>
            ))}
          </ul>
        </div>

        <figure className="mx-auto w-full max-w-md rounded-3xl bg-[#efeae2] p-6 shadow-soft">
          <figcaption className="text-xs font-medium text-gray-500 mb-3">{t('value_proof.example_label')}</figcaption>
          <div className="rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-iaeva-blue-dark">{t('value_proof.example_sender')}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-gray-800">{t('value_proof.example_message')}</p>
            <p className="mt-2 text-right text-[11px] text-gray-400">lun 9:00</p>
          </div>
          <p className="mt-4 text-xs text-gray-500">{t('value_proof.example_note')}</p>
        </figure>
      </div>
    </section>
  );
};

export default ValueProof;
