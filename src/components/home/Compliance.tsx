import { Link } from 'react-router-dom';
import { ShieldCheck, Bot, Stethoscope, UserRoundCheck, MailCheck, Database, KeyRound, ArrowRight } from 'lucide-react';
import { MEASURES, COMPLIANCE_DISCLAIMER } from '@/content/platform';

const ICONS = [Bot, Stethoscope, UserRoundCheck, MailCheck, Database, KeyRound];

/**
 * Normativa (home). El detalle completo está en /cumplimiento-normativo.
 * Sustituye a la antigua sección «Control, seguridad y límites», que prometía
 * «tecnología auditada» sin auditoría que la respaldara.
 */
const Compliance = () => (
  <section id="normativa" aria-labelledby="normativa-title" className="py-20 bg-white border-t border-gray-100">
    <div className="container mx-auto px-4 md:px-6 max-w-6xl">
      <div>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-iaeva-blue-dark">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Normativa
          </p>
          <h2 id="normativa-title" className="mt-3 text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
            El RGPD como base, en España y Latinoamérica
          </h2>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            IAEVA aplica el mismo criterio a todas las clínicas: el Reglamento General de Protección de Datos (RGPD) y
            el Reglamento europeo de Inteligencia Artificial (AI Act), además de la ley local cuando exige más.
          </p>
          <Link
            to="/cumplimiento-normativo"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-iaeva-blue-dark hover:text-iaeva-teal"
          >
            Ver el detalle <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <h3 className="sr-only">Medidas incluidas en el producto</h3>
      <ul className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
        {MEASURES.map((m, i) => {
          const Icon = ICONS[i] ?? ShieldCheck;
          return (
            <li key={m.title}>
              <Icon className="h-6 w-6 text-iaeva-teal" aria-hidden="true" />
              <h4 className="mt-3 font-semibold text-gray-900">{m.title}</h4>
              <p className="mt-2 text-gray-600 leading-relaxed text-[15px]">{m.text}</p>
            </li>
          );
        })}
      </ul>

      <p className="mt-12 text-xs text-gray-500 max-w-3xl">{COMPLIANCE_DISCLAIMER}</p>
    </div>
  </section>
);

export default Compliance;
