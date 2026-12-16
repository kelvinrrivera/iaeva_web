import { Link2, Code2, Bot } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/** Canales de reserva además de WhatsApp: página propia, widget y conector MCP. */
const ITEMS = [
  { key: 'page', Icon: Link2 },
  { key: 'widget', Icon: Code2 },
  { key: 'ai', Icon: Bot },
] as const;

const BookEverywhere = () => {
  const { t } = useTranslation('home');
  return (
    <section aria-labelledby="book-title" className="py-20 bg-iaeva-bg-light">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="max-w-2xl">
          <h2 id="book-title" className="text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
            {t('book_everywhere.heading')}
          </h2>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">{t('book_everywhere.description')}</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {ITEMS.map(({ key, Icon }) => (
            <article key={key} className="rounded-2xl bg-white p-7 border border-gray-100">
              <Icon className="h-7 w-7 text-iaeva-blue" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-gray-900">{t(`book_everywhere.items.${key}.title`)}</h3>
              <p className="mt-2 text-gray-600 leading-relaxed">{t(`book_everywhere.items.${key}.text`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookEverywhere;
