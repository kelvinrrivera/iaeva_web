/**
 * Registro de artículos del blog. Añadir un artículo = crear su módulo en `posts/` y
 * añadirlo aquí. El orden de la lista es indiferente: se ordena por fecha.
 */
import type { Post } from './types';
import { AUTHORS } from './authors';
import { post as p5HerramientasIaClinicaDental2026 } from './posts/5-herramientas-ia-clinica-dental-2026';
import { post as pAutomatizacionReduceAusenciasClinicas } from './posts/automatizacion-reduce-ausencias-clinicas';
import { post as pCasoPracticoOptimizacionAgendaMedicaIa } from './posts/caso-practico-optimizacion-agenda-medica-ia';
import { post as pChatbotWhatsappClinicaDental } from './posts/chatbot-whatsapp-clinica-dental';
import { post as pClinicaPierdeDineroTelefono2026 } from './posts/clinica-pierde-dinero-telefono-2026';
import { post as pColaboracionIaHumanosSalud } from './posts/colaboracion-ia-humanos-salud';
import { post as pCosteAusenciasPacientesCalculo } from './posts/coste-ausencias-pacientes-calculo';
import { post as pCuantoCuestaWhatsappApiClinica } from './posts/cuanto-cuesta-whatsapp-api-clinica';
import { post as pCumplirAiAct2026Clinicas } from './posts/cumplir-ai-act-2026-clinicas';
import { post as pGuia2026ReducirNoShow } from './posts/guia-2026-reducir-no-show';
import { post as pIaVsCallCenterCostes2026 } from './posts/ia-vs-call-center-costes-2026';
import { post as pIntegrarWhatsappSoftwareGestionClinica } from './posts/integrar-whatsapp-software-gestion-clinica';
import { post as pListaDeEsperaClinicaRellenarHuecos } from './posts/lista-de-espera-clinica-rellenar-huecos';
import { post as pMejoresChatbotsWhatsappClinicas } from './posts/mejores-chatbots-whatsapp-clinicas';
import { post as pPlantillasWhatsappRecordatorioCitas } from './posts/plantillas-whatsapp-recordatorio-citas';
import { post as pQuePuedeHacerChatbotClinica } from './posts/que-puede-hacer-chatbot-clinica';
import { post as pVentajasAsistenteVirtualIaGestionCitas } from './posts/ventajas-asistente-virtual-ia-gestion-citas';
import { post as pWhatsappBusinessAppOApiClinica } from './posts/whatsapp-business-app-o-api-clinica';
import { post as pWhatsappPacientesProteccionDatos } from './posts/whatsapp-pacientes-proteccion-datos';
import { post as pWhatsappParaClinicas } from './posts/whatsapp-para-clinicas';
import { post as pWhatsappBusinessApi } from './posts/whatsapp-business-api';
import { post as pPreciosAgendaproDoctoraliaDentalinkKommo } from './posts/precios-agendapro-doctoralia-dentalink-kommo';
import { post as pIaParaMedicos } from './posts/ia-para-medicos';
import { post as pIaParaPsicologos } from './posts/ia-para-psicologos';
import { post as pPreciosKommo } from './posts/precios-kommo';
import { post as pCuantoCuestaDoctoralia } from './posts/cuanto-cuesta-doctoralia';
import { post as pCuantoCuestaDentalink } from './posts/cuanto-cuesta-dentalink';
import { post as pCrmParaClinicas } from './posts/crm-para-clinicas';
import { post as pMensajeDeBienvenidaWhatsappBusinessClinica } from './posts/mensaje-de-bienvenida-whatsapp-business-clinica';

const ALL: Post[] = [
  p5HerramientasIaClinicaDental2026,
  pAutomatizacionReduceAusenciasClinicas,
  pCasoPracticoOptimizacionAgendaMedicaIa,
  pChatbotWhatsappClinicaDental,
  pClinicaPierdeDineroTelefono2026,
  pColaboracionIaHumanosSalud,
  pCosteAusenciasPacientesCalculo,
  pCuantoCuestaWhatsappApiClinica,
  pCumplirAiAct2026Clinicas,
  pGuia2026ReducirNoShow,
  pIaVsCallCenterCostes2026,
  pIntegrarWhatsappSoftwareGestionClinica,
  pListaDeEsperaClinicaRellenarHuecos,
  pMejoresChatbotsWhatsappClinicas,
  pPlantillasWhatsappRecordatorioCitas,
  pQuePuedeHacerChatbotClinica,
  pVentajasAsistenteVirtualIaGestionCitas,
  pWhatsappBusinessAppOApiClinica,
  pWhatsappPacientesProteccionDatos,
  pWhatsappParaClinicas,
  pWhatsappBusinessApi,
  pPreciosAgendaproDoctoraliaDentalinkKommo,
  pIaParaMedicos,
  pIaParaPsicologos,
  pPreciosKommo,
  pCuantoCuestaDoctoralia,
  pCuantoCuestaDentalink,
  pCrmParaClinicas,
  pMensajeDeBienvenidaWhatsappBusinessClinica,
];

/** Más recientes primero (por fecha de publicación). */
export const POSTS: Post[] = [...ALL].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string): Post | undefined => POSTS.find((p) => p.slug === slug);

export const authorOf = (p: Post) => AUTHORS[p.authorId];

export type { Post } from './types';
