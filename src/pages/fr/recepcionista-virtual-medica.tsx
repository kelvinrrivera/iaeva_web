import React from "react";
import { SIGNUP_URL } from '@/config/app-urls';
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Phone, Check, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/shared/SEOHead";
import { organizationSchema, socialProfiles } from "@/lib/schema";
import { PLANS, MARKETS } from "@/content/platform";
import { motion } from "framer-motion";
import FAQSection from "@/components/shared/FAQSection";

const RecepcionistaVirtualMedicaFR = () => {
    const faqData = [
        {
            question: "Comment IAEVA s'intègre-t-il à mon logiciel de gestion ?",
            answer: "IAEVA dispose d'une API publique et de webhooks. L'éditeur de votre logiciel de gestion peut synchroniser les rendez-vous dans les deux sens ou ne signaler que les créneaux occupés. IAEVA fonctionne aussi avec Google Agenda et les calendriers ICS."
        },
        {
            question: "Que se passe-t-il si plusieurs patients écrivent en même temps ?",
            answer: "IAEVA répond à toutes les conversations WhatsApp en parallèle, à toute heure. Personne n'attend que l'accueil ait fini avec un autre patient."
        },
        {
            question: "Que fait IAEVA si un patient décrit une urgence ?",
            answer: "IAEVA ne fait pas de triage et n'évalue pas la gravité. Devant toute question clinique ou urgence possible, il transmet la conversation à votre équipe et, si besoin, rappelle au patient le numéro des urgences."
        },
        {
            question: "Est-ce compatible avec le RGPD et l'AI Act ?",
            answer: "IAEVA est conçu pour cela : il annonce toujours qu'il est une IA (article 50 de l'AI Act), conserve les données dans l'Union européenne, ne stocke pas de dossier médical et agit comme sous-traitant de la clinique."
        },
        {
            question: "Y a-t-il un engagement ?",
            answer: "Non. Vous avez 14 jours d'essai gratuit, puis vous pouvez résilier quand vous voulez."
        }
    ];

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "name": "IAEVA Réceptionniste Virtuelle Médicale",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Web",
                "offers": PLANS.map((p) => ({ "@type": "Offer", "name": p.name, "price": String(p.usd), "priceCurrency": "USD" })),
                "description": "Réceptionniste virtuelle IA pour le WhatsApp des cliniques et centres médicaux. Répond 24/7, prend les rendez-vous et transmet à une personne ce qui le nécessite."
            },
            {
                "@type": "FAQPage",
                "mainEntity": faqData.map(item => ({
                    "@type": "Question",
                    "name": item.question,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": item.answer
                    }
                }))
            }
        ]
    };

    return (
        <PageLayout>
            <SEOHead
                title="Réceptionniste virtuelle pour cliniques sur WhatsApp | IAEVA"
                description="Réceptionniste virtuelle IA qui répond au WhatsApp de votre clinique 24/7 : prend les rendez-vous, répond aux questions d'horaires et de tarifs et transmet à votre équipe ce qui demande une personne."
                canonicalUrl="/fr/recepcionista-virtual-medica"
                hreflang={[{ lang: "es", url: "/recepcionista-virtual-medica" }, { lang: "fr", url: "/fr/recepcionista-virtual-medica" }]}
                structuredData={[organizationSchema, structuredData]}
                socialProfiles={socialProfiles}
            />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-iaeva-bg-light to-white">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-iaeva-blue/5 blur-3xl rounded-bl-[100px] -z-10"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 space-y-8 animate-fade-in-up">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-iaeva-blue/10 border border-iaeva-blue/20 text-iaeva-blue font-semibold text-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-iaeva-blue opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-iaeva-blue"></span>
                                </span>
                                Disponible 24/7
                            </div>

                            <h1 className="text-5xl md:text-6xl font-display font-extrabold leading-tight text-gray-900 tracking-tight">
                                La réceptionniste qui <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-purple">ne dort jamais</span>
                            </h1>

                            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                                IAEVA répond tout de suite au WhatsApp de votre clinique, prend les rendez-vous dans votre agenda réel et vous transmet les conversations qui demandent une personne.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <a href={SIGNUP_URL}>
                                    <Button size="lg" className="button-primary h-14 text-lg w-full sm:w-auto shadow-button">
                                        Essayer 14 jours gratuits
                                    </Button>
                                </a>
                                <Link to="/fr/calculatrice-roi">
                                    <Button variant="outline" size="lg" className="h-14 text-lg border-2 border-gray-200 text-gray-700 hover:border-iaeva-blue hover:text-iaeva-blue bg-transparent w-full sm:w-auto">
                                        Calculer les économies
                                    </Button>
                                </Link>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-gray-500 pt-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-iaeva-blue/5 text-iaeva-blue text-xs font-bold border border-iaeva-blue/10">
                                    <Check className="w-3 h-3" />
                                    Conçu pour le secteur de la santé
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <div className="relative z-10 bg-white rounded-2xl shadow-glass border border-white/20 p-6 md:p-8 max-w-md mx-auto transform rotate-1 hover:rotate-0 transition-transform duration-500">
                                <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 bg-gradient-to-br from-iaeva-blue to-iaeva-purple rounded-full flex items-center justify-center text-white font-bold">IA</div>
                                        <div>
                                            <p className="font-bold text-gray-900">Assistant IAEVA</p>
                                            <p className="text-xs text-iaeva-teal flex items-center gap-1">
                                                <span className="h-1.5 w-1.5 bg-iaeva-teal rounded-full"></span> En ligne
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400">À l'instant</span>
                                </div>

                                <div className="space-y-4 font-mono text-sm leading-relaxed">
                                    <div className="bg-gray-50 p-3 rounded-lg rounded-tl-none border border-gray-100">
                                        <p className="text-gray-600">Vous échangez avec l'assistant IA de la Clinique Santé 🤖. Si vous préférez parler à une personne de l'équipe, dites-le-moi. Comment puis-je vous aider ?</p>
                                    </div>
                                    <div className="bg-iaeva-blue/5 p-3 rounded-lg rounded-tr-none border border-iaeva-blue/10 ml-auto max-w-[90%]">
                                        <p className="text-gray-800">Bonjour, je voudrais un rendez-vous avec le dermatologue mardi.</p>
                                    </div>
                                    <div className="bg-gray-50 p-3 rounded-lg rounded-tl-none border border-gray-100">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="h-2 w-2 bg-iaeva-purple rounded-full animate-pulse"></span>
                                            <span className="text-xs font-bold text-iaeva-purple uppercase">Consultation de l'agenda...</span>
                                        </div>
                                        <p className="text-gray-600">Le Dr Martin a un créneau ce mardi à 11h30 ou à 16h00. Lequel préférez-vous ?</p>
                                    </div>
                                </div>

                                <div className="mt-8 pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <div className="flex gap-2">
                                        <span className="h-2 w-2 rounded-full bg-red-400"></span>
                                        <span className="h-2 w-2 rounded-full bg-yellow-400"></span>
                                        <span className="h-2 w-2 rounded-full bg-green-400"></span>
                                    </div>
                                    <span className="text-xs font-medium text-gray-400">WhatsApp</span>
                                </div>
                            </div>

                            {/* Decorative background elements */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-iaeva-purple/20 to-transparent blur-3xl -z-10 opacity-60"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Plus qu'un répondeur automatique</h2>
                        <p className="text-xl text-gray-600">Conçu pour les cliniques et centres médicaux.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Clock className="h-6 w-6 text-white" />,
                                title: "Agenda intelligent",
                                desc: "Utilise votre agenda réel, et par API celui de votre logiciel de gestion, pour ne proposer que des créneaux libres.",
                                color: "bg-iaeva-blue"
                            },
                            {
                                icon: <ShieldCheck className="h-6 w-6 text-white" />,
                                title: "Transfert à votre équipe",
                                desc: "Ce qui n'est pas un rendez-vous (une question clinique, une réclamation, une urgence) passe à une personne depuis la boîte partagée.",
                                color: "bg-iaeva-purple"
                            },
                            {
                                icon: <Phone className="h-6 w-6 text-white" />,
                                title: "Aucun message sans réponse",
                                desc: "Répond à toutes les conversations en même temps, y compris la nuit et le week-end.",
                                color: "bg-iaeva-teal"
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                className="group p-8 rounded-2xl bg-white border border-gray-100 hover:border-iaeva-blue/30 shadow-soft hover:shadow-glass transition-all duration-300 hover:-translate-y-1"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className={`h-12 w-12 ${feature.color} rounded-xl shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-iaeva-blue transition-colors">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section with Brand Color */}
            <section className="py-20 bg-iaeva-bg-dark text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-5"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-teal mb-2">{MARKETS.length} pays</div>
                            <div className="text-gray-400 font-medium">Hispanophones : Espagne et Amérique latine</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-teal mb-2">14 jours</div>
                            <div className="text-gray-400 font-medium">D'essai gratuit</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-teal mb-2">24/7</div>
                            <div className="text-gray-400 font-medium">Disponibilité réelle</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQSection items={faqData} title="Questions fréquentes sur la réceptionniste virtuelle" />

            {/* CTA */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="relative rounded-3xl bg-gradient-to-r from-iaeva-blue to-iaeva-purple p-12 overflow-hidden text-center shadow-xl">
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
                        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">Prêt à soulager votre accueil ?</h2>
                            <p className="text-white/90 text-lg">
                                Connectez votre WhatsApp et essayez 14 jours gratuits, sans engagement.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <a href={SIGNUP_URL}>
                                    <Button size="lg" className="bg-white text-iaeva-purple hover:bg-gray-50 border-0 h-14 px-8 rounded-full text-lg font-semibold shadow-lg">
                                        Commencer l'essai
                                    </Button>
                                </a>
                                <Link to="/fr/calculatrice-roi">
                                    <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white/10 h-14 px-8 rounded-full text-lg">
                                        Calculer le ROI
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
};

export default RecepcionistaVirtualMedicaFR;
