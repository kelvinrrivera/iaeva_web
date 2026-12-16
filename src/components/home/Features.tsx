import { Check, Clock, Calendar, MessageSquare, Brain, Users, ChevronRight, ArrowRight, TrendingUp, Puzzle, Shield } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SIGNUP_URL } from '@/config/app-urls';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: React.ReactNode;
  /** La fuga que resuelve, en una línea: enlaza con la sección de problemas. */
  pain?: string;
  title: string;
  description: string;
  color: string;
  delay?: string;
  className?: string;
}

const FeatureCard = ({ icon, pain, title, description, color, delay = "0s", className }: FeatureCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn(
        "bg-white rounded-2xl p-6 border border-gray-100 shadow-soft transition-all hover:shadow-lg",
        isVisible ? "opacity-100 animate-fade-in-up" : "opacity-0",
        className
      )}
      style={{ animationDelay: delay, animationFillMode: 'forwards' }}
    >
      <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center mb-5`}>
        {icon}
      </div>
      {pain && <p className="text-sm font-medium text-red-600 mb-1">{pain}</p>}
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Features = () => {
  const { t } = useTranslation('home');
  const titleRef = useRef<HTMLDivElement>(null);
  const [isTitleVisible, setIsTitleVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsTitleVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => {
      if (titleRef.current) {
        observer.unobserve(titleRef.current);
      }
    };
  }, []);

  const features = [
    {
      icon: <MessageSquare className="h-7 w-7 text-white" />,
      pain: t('features.items.ai.pain'),
      title: t('features.items.ai.title'),
      description: t('features.items.ai.description'),
      color: "bg-iaeva-blue",
      delay: "0.1s"
    },
    {
      icon: <Calendar className="h-7 w-7 text-white" />,
      pain: t('features.items.appointments.pain'),
      title: t('features.items.appointments.title'),
      description: t('features.items.appointments.description'),
      color: "bg-iaeva-purple",
      delay: "0.2s"
    },
    {
      icon: <Shield className="h-7 w-7 text-white" />,
      pain: t('features.items.omnichannel.pain'),
      title: t('features.items.omnichannel.title'),
      description: t('features.items.omnichannel.description'),
      color: "bg-iaeva-teal",
      delay: "0.3s"
    },
    {
      icon: <Clock className="h-7 w-7 text-white" />,
      pain: t('features.items.analytics.pain'),
      title: t('features.items.analytics.title'),
      description: t('features.items.analytics.description'),
      color: "bg-iaeva-blue",
      delay: "0.4s"
    },
    {
      icon: <Users className="h-7 w-7 text-white" />,
      pain: t('features.items.integration.pain'),
      title: t('features.items.integration.title'),
      description: t('features.items.integration.description'),
      color: "bg-iaeva-purple",
      delay: "0.5s"
    },
    {
      icon: <TrendingUp className="h-7 w-7 text-white" />,
      pain: t('features.items.security.pain'),
      title: t('features.items.security.title'),
      description: t('features.items.security.description'),
      color: "bg-iaeva-teal",
      delay: "0.6s"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-iaeva-bg-light">
      <div className="container mx-auto px-4 md:px-6">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-opacity duration-500 ${isTitleVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-iaeva-bg-light text-iaeva-blue font-medium text-sm mb-3">
            {t('features.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            {t('features.heading')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('features.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              pain={feature.pain}
              title={feature.title}
              description={feature.description}
              color={feature.color}
              delay={feature.delay}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center text-white bg-gradient-to-r from-iaeva-blue to-iaeva-purple transition-colors font-medium px-6 py-3 rounded-full"
          >
            {t('features.cta')}
            <ArrowRight size={16} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
