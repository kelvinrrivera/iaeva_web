import { useEffect } from 'react';
import { SIGNUP_URL } from '@/config/app-urls';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle, Clock, BarChart4, UserCheck, PhoneCall, Stethoscope } from 'lucide-react';

import PageLayout from '@/components/layout/PageLayout';
import SEOHead from '@/components/shared/SEOHead';
import CTAButton from '@/components/shared/CTAButton';
import { organizationSchema, createFAQSchema, generateBreadcrumbs, socialProfiles } from '@/lib/schema';

const DentalClinicAssistant = () => {
  const { t } = useTranslation(['common']);

  // Efecto para forzar el scroll al inicio cuando se carga la página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // FAQ Schema para mejorar la presencia en los resultados de búsqueda
  const faqData = createFAQSchema([
    {
      question: "¿Cómo ayuda IAEVA a las clínicas dentales a reducir ausencias?",
      answer: "IAEVA ayuda a reducir las ausencias en clínicas dentales con recordatorios automatizados personalizados enviados por WhatsApp, confirmación simplificada de citas, y algoritmos predictivos que identifican pacientes con alto riesgo de ausencia para aplicar protocolos específicos de recordatorio."
    },
    {
      question: "¿Puede IAEVA integrarse con el software de gestión de mi clínica dental?",
      answer: "IAEVA puede funcionar de forma independiente con tu propio sistema de gestión de citas o, si lo prefieres, puede evaluarse la posibilidad de integración con tu sistema existente. Cada caso se estudia individualmente, priorizando siempre la seguridad de los datos y la integridad de tu infraestructura."
    },
    {
      question: "¿Qué tipo de comunicaciones automatiza IAEVA en una clínica dental?",
      answer: "IAEVA automatiza múltiples comunicaciones: recordatorios de citas, instrucciones pre y post tratamiento, seguimiento post-operatorio, recordatorios de revisiones periódicas, felicitaciones de cumpleaños, ofertas y promociones, encuestas de satisfacción, y respuestas a preguntas frecuentes sobre tratamientos y precios."
    }
  ]);

  // Migas de pan para SEO y navegación
  const breadcrumbs = generateBreadcrumbs([
    { name: "Inicio", url: "/" },
    { name: "Asistente para clínicas dentales", url: "/dental-clinic-assistant" }
  ]);

  return (
    <PageLayout>
      <SEOHead
        title="Asistente virtual para clínicas dentales | Gestión de citas | IAEVA"
        description="Optimiza la gestión de pacientes en tu clínica dental con IAEVA. Reduce el absentismo y confirma citas automáticamente por WhatsApp."
        canonicalUrl="/dental-clinic-assistant"
        keywords="asistente virtual clínica dental, gestión citas odontología, reducción ausencias dentistas, recordatorios pacientes dentales, software clínica dental, automatización comunicación pacientes, whatsapp clínica dental"
        structuredData={[organizationSchema, faqData]}
        socialProfiles={socialProfiles}
        breadcrumbs={breadcrumbs}
      />

      {/* Cabecera de la página */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Stethoscope className="h-8 w-8 text-cyan-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Asistente virtual para clínicas dentales
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Optimiza la gestión de pacientes, reduce las ausencias y mejora la experiencia
              en tu clínica dental con nuestro asistente virtual especializado en odontología.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <CTAButton
                className="px-6 py-3 rounded-full text-white font-medium bg-gradient-to-r from-iaeva-blue to-iaeva-purple hover:opacity-90 transition-opacity"
                text="Solicitar demo"
                path={SIGNUP_URL}
                variant="primary"
              />
              <CTAButton
                className="px-6 py-3 rounded-full text-cyan-600 text-dark font-medium hover:bg-blue-50 transition-colors"
                text="Calcular ROI"
                path="/calculadora-roi"
                variant="outline"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Estadísticas impactantes */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-blue-50 p-6 rounded-xl text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-4xl font-bold text-iaeva-blue mb-2">-34 %</h3>
              <p className="text-gray-700">Ausencias con recordatorios: media de 29 estudios</p>
            </motion.div>

            <motion.div
              className="bg-cyan-50 p-6 rounded-xl text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-4xl font-bold text-cyan-600 mb-2">24/7</h3>
              <p className="text-gray-700">Responde a tus pacientes también fuera de horario</p>
            </motion.div>

            <motion.div
              className="bg-green-50 p-6 rounded-xl text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-4xl font-bold text-green-600 mb-2">14 días</h3>
              <p className="text-gray-700">De prueba para verlo con tus pacientes</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Funcionalidades principales */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Funcionalidades para clínicas dentales</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-white p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-iaeva-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Gestión inteligente de citas</h3>
              <p className="text-gray-600">
                Sistema avanzado de agendamiento que optimiza los horarios de los odontólogos,
                facilita la programación según tipo de tratamiento y gestiona eficientemente
                los cambios y cancelaciones.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-iaeva-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Comunicación multicanal</h3>
              <p className="text-gray-600">
                Interacción con pacientes por WhatsApp para confirmaciones,
                recordatorios e instrucciones pre y post tratamiento, adaptándose a las preferencias
                de cada paciente.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <UserCheck className="h-6 w-6 text-iaeva-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Prevención de ausencias</h3>
              <p className="text-gray-600">
                Algoritmos predictivos que identifican pacientes con riesgo de no asistir,
                enviando recordatorios personalizados y facilitando la confirmación o
                reprogramación con un solo clic.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-iaeva-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Automatización de seguimiento</h3>
              <p className="text-gray-600">
                Envío automático de instrucciones post-tratamiento, recordatorios de revisión
                periódica y seguimiento personalizado para mejorar la adherencia a los tratamientos
                dentales.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <PhoneCall className="h-6 w-6 text-iaeva-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Asistente virtual 24/7</h3>
              <p className="text-gray-600">
                Atención automatizada que responde a preguntas frecuentes sobre tratamientos,
                precios, horarios y procedimientos, proporcionando información inmediata incluso
                fuera del horario de la clínica.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-xl shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <BarChart4 className="h-6 w-6 text-iaeva-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Analítica y reportes</h3>
              <p className="text-gray-600">
                Dashboard con métricas clave sobre la gestión de citas, tasas de asistencia,
                satisfacción del paciente y efectividad de los recordatorios para optimizar
                continuamente los procesos.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integración con sistemas dentales */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">Flexibilidad en la gestión de citas</h2>
            <p className="text-lg text-gray-600">
              IAEVA ofrece una solución flexible que puede funcionar de forma independiente
              o adaptarse a tu sistema actual, garantizando siempre la máxima seguridad de datos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-3">Sistema propio de gestión de citas</h3>
              <p className="text-gray-600">
                Para clínicas dentales sin sistema existente o que prefieran una solución
                separada, ofrecemos una plataforma completa de agendamiento especializada.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-3">Evaluación de integración personalizada</h3>
              <p className="text-gray-600">
                Para centros con sistemas propios, analizamos cada caso individualmente,
                priorizando la seguridad de los datos y la integridad de tu infraestructura existente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Qué hace IAEVA y qué dice la evidencia */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 bg-gradient-to-br from-iaeva-blue to-iaeva-purple p-12 text-white">
                <h3 className="text-3xl font-bold mb-6">Qué hace IAEVA en tu clínica dental</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">→</span>
                    <span>Responde el WhatsApp de la clínica a cualquier hora: precios, horarios y ubicación</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">→</span>
                    <span>Da, cambia y cancela citas en tu agenda sin que tu equipo tenga que intervenir</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">→</span>
                    <span>Recuerda la cita el día antes y el paciente confirma o la cambia en el mismo chat</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">→</span>
                    <span>Si alguien cancela, ofrece ese horario a quien esperaba uno antes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-1">→</span>
                    <span>Ante cualquier consulta clínica, pasa la conversación a tu equipo</span>
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2 p-12">
                <h3 className="text-xl font-bold mb-6">Qué dice la evidencia</h3>
                <p className="text-gray-700 mb-4">
                  Una revisión de 29 estudios encontró que los recordatorios reducen las ausencias un 34 % de media
                  (Hasvold y Wootton, 2011). La revisión Cochrane de 2013 vio que la asistencia pasaba del 67,8 % al
                  78,6 % con recordatorios por mensaje al móvil.
                </p>
                <p className="text-gray-700 mb-6">
                  No hay estudios equivalentes hechos con WhatsApp, así que no te prometemos una cifra para tu clínica:
                  en la prueba de 14 días ves tus propios datos.
                </p>
                <a href="/blog/automatizacion-reduce-ausencias-clinicas" className="text-iaeva-blue font-semibold underline">Leer el resumen de los estudios</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-iaeva-blue to-iaeva-purple text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Optimiza la gestión de tu clínica dental</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Descubre cómo IAEVA puede transformar la operación de tu centro dental,
            reducir ausencias y mejorar la satisfacción de tus pacientes.
          </p>
          <CTAButton
            className="px-8 py-3 rounded-full bg-white text-iaeva-blue font-medium hover:bg-opacity-90 transition-opacity"
            text="Solicitar demostración gratuita"
            path={SIGNUP_URL}
            variant="white"
          />
        </div>
      </section>
    </PageLayout>
  );
};

export default DentalClinicAssistant; 