import { useTranslation } from 'react-i18next';
import { Globe2, Database, Bot, Clock, UserRoundCheck } from 'lucide-react';

const BADGES = [
  { key: 'absences', Icon: Globe2 },
  { key: 'security', Icon: Database },
  { key: 'multilingual', Icon: Bot },
  { key: 'support', Icon: Clock },
  { key: 'efficiency', Icon: UserRoundCheck },
] as const;

const TrustBadges = () => {
  const { t } = useTranslation('home');

  return (
    <section aria-label="Datos clave" className="py-8 bg-gray-50 border-t border-b border-gray-100">
      <ul className="container mx-auto px-4 flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {BADGES.map(({ key, Icon }) => (
          <li key={key} className="flex items-center gap-3">
            <span className="bg-white border border-gray-200 p-2 rounded-lg">
              <Icon className="h-5 w-5 text-iaeva-blue-dark" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-gray-900">{t(`trust_badges.${key}.value`)}</span>
              <span className="block text-xs text-gray-500">{t(`trust_badges.${key}.label`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TrustBadges;
