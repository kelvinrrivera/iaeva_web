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

const RecepcionistaVirtualMedica = () => {
    const faqData = [
        {
            question: "¿Cómo se integra IAEVA con mi software de gestión actual?",
            answer: "IAEVA tiene una API pública y webhooks. El proveedor de tu programa de gestión puede sincronizar citas en los dos sentidos o marcar solo los huecos ocupados. También funciona con Google Calendar y calendarios ICS."
        },
        {
            question: "¿Qué ocurre si escriben varios pacientes a la vez?",
            answer: "IAEVA responde a todas las conversaciones de WhatsApp en paralelo, a cualquier hora. Nadie se queda esperando a que recepción termine con otro paciente."
        },
        {
            question: "¿Qué hace si un paciente describe una urgencia?",
            answer: "IAEVA no hace triaje ni valora la gravedad. Ante cualquier consulta clínica o posible urgencia pasa la conversación a tu equipo y, si hace falta, recuerda al paciente el número de emergencias."
        },
        {
            question: "¿Cumple el RGPD y el AI Act?",
            answer: "IAEVA está diseñado para ello: avisa siempre de que es una IA (artículo 50 del AI Act), guarda los datos en la Unión Europea, no almacena historia clínica y actúa como encargado del tratamiento de la clínica. Más detalle en la página de cumplimiento normativo."
        },
        {
            question: "¿Tengo que pagar permanencia?",
            answer: "No. Tienes 14 días de prueba gratis y después puedes cancelar cuando quieras."
        }
    ];

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "SoftwareApplication",
                "name": "IAEVA Recepcionista Virtual Médica",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Web",
                "offers": PLANS.map((p) => ({ "@type": "Offer", "name": p.name, "price": String(p.usd), "priceCurrency": "USD" })),
                "description": "Recepcionista virtual con IA para el WhatsApp de clínicas y centros médicos. Responde 24/7, da citas y pasa a una persona lo que lo necesita."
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
                title="Recepcionista virtual para clínicas por WhatsApp | IAEVA"
                description="Recepcionista virtual con IA que atiende el WhatsApp de tu clínica 24/7: da citas, responde dudas de horarios y precios y pasa a tu equipo lo que necesita una persona."
                canonicalUrl="/recepcionista-virtual-medica"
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
                                Disponible 24/7 sin descanso
                            </div>

                            <h1 className="text-5xl md:text-6xl font-display font-extrabold leading-tight text-gray-900 tracking-tight">
                                La recepcionista que <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-purple">nunca duerme</span>
                            </h1>

                            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                                IAEVA contesta el WhatsApp de tu clínica al momento, da citas con tu agenda real y te pasa las conversaciones que necesitan a una persona.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <a href={SIGNUP_URL}>
                                    <Button size="lg" className="button-primary h-14 text-lg w-full sm:w-auto shadow-button">
                                        Probar 14 días gratis
                                    </Button>
                                </a>
                                <Link to="/calculadora-roi">
                                    <Button variant="outline" size="lg" className="h-14 text-lg border-2 border-gray-200 text-gray-700 hover:border-iaeva-blue hover:text-iaeva-blue bg-transparent w-full sm:w-auto">
                                        Calcular Ahorro
                                    </Button>
                                </Link>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-gray-500 pt-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-iaeva-blue/5 text-iaeva-blue text-xs font-bold border border-iaeva-blue/10">
                                    <Check className="w-3 h-3" />
                                    Optimizado para el Sector Sanitario
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <div className="relative z-10 bg-white rounded-2xl shadow-glass border border-white/20 p-6 md:p-8 max-w-md mx-auto transform rotate-1 hover:rotate-0 transition-transform duration-500">
                                <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 bg-gradient-to-br from-iaeva-blue to-iaeva-purple rounded-full flex items-center justify-center text-white font-bold">IA</div>
                                        <div>
                                            <p className="font-bold text-gray-900">Asistente IAEVA</p>
                                            <p className="text-xs text-iaeva-teal flex items-center gap-1">
                                                <span className="h-1.5 w-1.5 bg-iaeva-teal rounded-full"></span> En línea ahora
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400">Ahora mismo</span>
                                </div>

                                <div className="space-y-4 font-mono text-sm leading-relaxed">
                                    <div className="bg-gray-50 p-3 rounded-lg rounded-tl-none border border-gray-100">
                                        <p className="text-gray-600">Te atiende el asistente con IA de Clínica Salud 🤖. Si prefieres hablar con una persona del equipo, dímelo. ¿En qué te ayudo?</p>
                                    </div>
                                    <div className="bg-iaeva-blue/5 p-3 rounded-lg rounded-tr-none border border-iaeva-blue/10 ml-auto max-w-[90%]">
                                        <p className="text-gray-800">Hola, quería cita con el dermatólogo para el martes.</p>
                                    </div>
                                    <div className="bg-gray-50 p-3 rounded-lg rounded-tl-none border border-gray-100">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="h-2 w-2 bg-iaeva-purple rounded-full animate-pulse"></span>
                                            <span className="text-xs font-bold text-iaeva-purple uppercase">Consultando Agenda...</span>
                                        </div>
                                        <p className="text-gray-600">El Dr. Pérez tiene un hueco este martes a las 11:30 o a las 16:00. ¿Cuál prefiere?</p>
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
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Más que un contestador automático</h2>
                        <p className="text-xl text-gray-600">Tecnología diseñada específicamente para el sector sanitario.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Clock className="h-6 w-6 text-white" />,
                                title: "Agenda Inteligente",
                                desc: "Usa tu agenda real, y por API la de tu programa de gestión, para dar solo huecos libres.",
                                color: "bg-iaeva-blue"
                            },
                            {
                                icon: <ShieldCheck className="h-6 w-6 text-white" />,
                                title: "Traspaso a tu equipo",
                                desc: "Lo que no es una cita (una duda clínica, una queja, una urgencia) pasa a una persona desde la bandeja compartida.",
                                color: "bg-iaeva-purple"
                            },
                            {
                                icon: <Phone className="h-6 w-6 text-white" />,
                                title: "Ningún mensaje sin respuesta",
                                desc: "Responde a todas las conversaciones a la vez, también de noche y en fin de semana.",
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
                            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-teal mb-2">{MARKETS.length} países</div>
                            <div className="text-gray-400 font-medium">España y Latinoamérica</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-teal mb-2">14 días</div>
                            <div className="text-gray-400 font-medium">De prueba gratis</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-iaeva-blue to-iaeva-teal mb-2">24/7</div>
                            <div className="text-gray-400 font-medium">Disponibilidad real</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQSection items={faqData} title="Preguntas Frecuentes sobre la Recepcionista Virtual" />

            {/* CTA */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="relative rounded-3xl bg-gradient-to-r from-iaeva-blue to-iaeva-purple p-12 overflow-hidden text-center shadow-xl">
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
                        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">¿Listo para transformar tu recepción?</h2>
                            <p className="text-white/90 text-lg">
                                Conecta tu WhatsApp y pruébalo 14 días gratis, sin permanencia.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <a href={SIGNUP_URL}>
                                    <Button size="lg" className="bg-white text-iaeva-purple hover:bg-gray-50 border-0 h-14 px-8 rounded-full text-lg font-semibold shadow-lg">
                                        Empezar la prueba
                                    </Button>
                                </a>
                                <Link to="/calculadora-roi">
                                    <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white/10 h-14 px-8 rounded-full text-lg">
                                        Calcular ROI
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

export default RecepcionistaVirtualMedica;
