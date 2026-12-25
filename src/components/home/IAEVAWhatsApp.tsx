import { SIGNUP_URL } from '@/config/app-urls';
import { Check, Clock, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SelectorEspecialidad from '@/components/especialidad/SelectorEspecialidad';

// Componente para el paso del proceso de WhatsApp
const WhatsAppProcessStep = ({ number, title, description, isActive = false }) => {
  const stepRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (stepRef.current) {
      observer.observe(stepRef.current);
    }

    return () => {
      if (stepRef.current) {
        observer.unobserve(stepRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={stepRef}
      className={`flex items-start mb-8 transition-all duration-500 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
        }`}
      style={{ transitionDelay: `${number * 200}ms` }}
    >
      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mr-4 transition-all duration-300 ${isActive
          ? "bg-gradient-to-r from-green-400 to-green-600 text-white shadow-lg shadow-green-200"
          : "bg-gray-100 text-gray-500"
        }`}>
        {number}
      </div>
      <div>
        <h3 className={`text-xl font-bold mb-2 ${isActive ? "text-green-600" : "text-gray-800"}`}>{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

// Componente de beneficios de WhatsApp
const WhatsAppBenefit = ({ icon, title, description }) => {
  const benefitRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (benefitRef.current) {
      observer.observe(benefitRef.current);
    }

    return () => {
      if (benefitRef.current) {
        observer.unobserve(benefitRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={benefitRef}
      className={`bg-white rounded-2xl p-6 border border-gray-100 shadow-soft transition-all duration-500 hover:shadow-lg hover:translate-y-[-5px] ${isVisible ? "opacity-100 animate-fade-in-up" : "opacity-0"
        }`}
    >
      <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

// Componente principal de WhatsApp
const IAEVAWhatsApp = () => {
  const { t } = useTranslation('home');
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const titleRef = useRef(null);
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const titleObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsTitleVisible(true);
          titleObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    if (titleRef.current) {
      titleObserver.observe(titleRef.current);
    }

    // Rotar automáticamente los pasos activos
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < 4 ? prev + 1 : 1));
    }, 3000);

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      if (titleRef.current) {
        titleObserver.unobserve(titleRef.current);
      }
      clearInterval(interval);
    };
  }, []);

  const benefits = [
    {
      icon: <MessageSquare className="h-6 w-6 text-green-600" />,
      title: t('whatsapp_demo.benefits.benefit1_title'),
      description: t('whatsapp_demo.benefits.benefit1_description')
    },
    {
      icon: <Clock className="h-6 w-6 text-green-600" />,
      title: t('whatsapp_demo.benefits.benefit2_title'),
      description: t('whatsapp_demo.benefits.benefit2_description')
    },
    {
      icon: <Check className="h-6 w-6 text-green-600" />,
      title: t('whatsapp_demo.benefits.benefit3_title'),
      description: t('whatsapp_demo.benefits.benefit3_description')
    },
    {
      icon: <Phone className="h-6 w-6 text-green-600" />,
      title: t('whatsapp_demo.benefits.benefit4_title'),
      description: t('whatsapp_demo.benefits.benefit4_description')
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50 overflow-x-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div
          ref={titleRef}
          className={`text-center mb-20 transition-all duration-1000 ${isTitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-600 font-medium text-sm mb-4 transform transition-transform hover:scale-105">
            {t('whatsapp_demo.badge')}
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
            {t('whatsapp_demo.heading')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t('whatsapp_demo.description')}
          </p>
        </div>

        <div id="whatsapp-integration" className="mt-24">
          <div className="container mx-auto px-4 md:px-6">
            {/* Contenido reorganizado con mejor estructura y diseño */}
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              {/* Chat window con efectos mejorados */}
              <div
                ref={sectionRef}
                className={`w-full lg:w-1/2 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                  }`}
              >
                <SelectorEspecialidad />
              </div>

              {/* Steps con animación y mejora visual */}
              <div className="w-full lg:w-1/2">
                <h3 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
                  {t('whatsapp_demo.steps_title')}
                </h3>

                <WhatsAppProcessStep
                  number={1}
                  title={t('whatsapp_demo.step1_title')}
                  description={t('whatsapp_demo.step1_description')}
                  isActive={activeStep === 1}
                />

                <WhatsAppProcessStep
                  number={2}
                  title={t('whatsapp_demo.step2_title')}
                  description={t('whatsapp_demo.step2_description')}
                  isActive={activeStep === 2}
                />

                <WhatsAppProcessStep
                  number={3}
                  title={t('whatsapp_demo.step3_title')}
                  description={t('whatsapp_demo.step3_description')}
                  isActive={activeStep === 3}
                />

                <WhatsAppProcessStep
                  number={4}
                  title={t('whatsapp_demo.step4_title')}
                  description={t('whatsapp_demo.step4_description')}
                  isActive={activeStep === 4}
                />
              </div>
            </div>

            {/* Beneficios */}
            <div className="mt-24">
              <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
                {t('whatsapp_demo.benefits_title')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {benefits.map((benefit, index) => (
                  <WhatsAppBenefit
                    key={index}
                    icon={benefit.icon}
                    title={benefit.title}
                    description={benefit.description}
                  />
                ))}
              </div>
            </div>

            {/* CTA final más destacado */}
            <div className="text-center mt-20 bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-10 shadow-inner">
              <h3 className="text-2xl font-bold mb-4">{t('whatsapp_demo.cta_title')}</h3>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                {t('whatsapp_demo.cta_description')}
              </p>
              <a
                href={SIGNUP_URL}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-lg"
              >
                <span>{t('whatsapp_demo.cta_button')}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IAEVAWhatsApp;