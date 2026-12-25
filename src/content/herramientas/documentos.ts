/**
 * Plantillas para rellenar de /herramientas.
 *
 * Referencias legales comprobadas en el texto oficial el 2026-12-25 (ver `LEYES`). Son textos
 * orientativos: cada página pide que los revise el profesional.
 */
export type Pais = 'ES' | 'MX' | 'CO' | 'AR' | 'OTRO';
export const PAISES: Record<Pais, string> = { ES: 'España', MX: 'México', CO: 'Colombia', AR: 'Argentina', OTRO: 'Otro país' };

export interface Campo { id: string; label: string; largo?: boolean; valor?: string; ejemplo?: string }
/** `texto` admite {id} para insertar un campo; `campos` los lista con su nombre delante. */
export type Bloque = { titulo?: string; texto?: string[]; campos?: Campo[] };
export interface Documento {
  titulo: string;
  bloques: Bloque[];
  firmas: string[];
  legal?: Partial<Record<Pais, string>>;
  /** Rellena varios campos de golpe según el procedimiento. */
  preajustes?: { label: string; opciones: Record<string, Record<string, string>> };
}

const PACIENTE: Campo[] = [
  { id: 'clinica', label: 'Clínica o consulta' },
  { id: 'fecha', label: 'Lugar y fecha' },
  { id: 'paciente', label: 'Nombre del paciente' },
  { id: 'documento', label: 'Documento de identidad' },
  { id: 'representante', label: 'Representante legal (si es menor o no puede decidir)' },
  { id: 'profesional', label: 'Profesional' },
  { id: 'colegiado', label: 'N.º de colegiado, cédula o matrícula' },
];
const IDENTIFICACION: Campo[] = [
  { id: 'clinica', label: 'Clínica o consulta' },
  { id: 'fecha', label: 'Fecha' },
  { id: 'expediente', label: 'N.º de historia' },
  { id: 'paciente', label: 'Nombre del paciente' },
  { id: 'documento', label: 'Documento de identidad' },
  { id: 'nacimiento', label: 'Fecha de nacimiento y edad' },
  { id: 'sexo', label: 'Sexo' },
  { id: 'ocupacion', label: 'Ocupación' },
  { id: 'telefono', label: 'Teléfono' },
  { id: 'emergencia', label: 'Contacto de emergencia' },
  { id: 'profesional', label: 'Profesional y n.º de colegiado, cédula o matrícula' },
];
const LEGAL_CONSENTIMIENTO: Partial<Record<Pais, string>> = {
  ES: 'Documento emitido conforme a los artículos 8 y 10 de la Ley 41/2002, reguladora de la autonomía del paciente.',
  MX: 'Documento emitido conforme al numeral 10.1 de la NOM-004-SSA3-2012, del expediente clínico.',
  CO: 'Documento emitido conforme al artículo 15 de la Ley 23 de 1981.',
  AR: 'Documento emitido conforme a los artículos 5 a 10 de la Ley 26.529, de derechos del paciente.',
};
const FIRMAS_CONSENTIMIENTO = ['Firma del paciente o representante', 'Firma del profesional'];
const FIRMAS_CONSENTIMIENTO_TESTIGOS = [...FIRMAS_CONSENTIMIENTO, 'Testigo 1 (si se exige)', 'Testigo 2 (si se exige)'];

export const DOCUMENTOS: Record<string, Documento> = {
  'consentimiento-informado': {
    titulo: 'Consentimiento informado',
    legal: LEGAL_CONSENTIMIENTO,
    bloques: [
      { campos: PACIENTE },
      { titulo: 'Procedimiento', campos: [
        { id: 'procedimiento', label: 'Procedimiento autorizado' },
        { id: 'descripcion', label: 'En qué consiste y para qué se hace', largo: true },
      ] },
      { titulo: 'Información recibida', campos: [
        { id: 'beneficios', label: 'Beneficios esperados', largo: true },
        { id: 'riesgos', label: 'Riesgos y molestias probables', largo: true },
        { id: 'personales', label: 'Riesgos por las circunstancias del paciente', largo: true },
        { id: 'contraindicaciones', label: 'Contraindicaciones', largo: true },
        { id: 'alternativas', label: 'Alternativas y qué ocurre si no se hace', largo: true },
      ] },
      { titulo: 'Declaración', texto: [
        'He recibido esta información de forma comprensible, he podido hacer preguntas y me las han respondido.',
        'Acepto de forma voluntaria que se realice el procedimiento descrito y autorizo al personal de salud a atender las urgencias que puedan derivarse de él.',
        'Sé que puedo retirar este consentimiento en cualquier momento antes del procedimiento, sin que afecte al resto de mi atención.',
      ] },
    ],
    firmas: FIRMAS_CONSENTIMIENTO_TESTIGOS,
  },

  'consentimiento-informado-psicologia': {
    titulo: 'Consentimiento informado para atención psicológica',
    legal: {
      ES: LEGAL_CONSENTIMIENTO.ES,
      MX: LEGAL_CONSENTIMIENTO.MX,
      CO: 'Documento emitido conforme a la Ley 1090 de 2006, que regula el ejercicio de la psicología.',
      AR: LEGAL_CONSENTIMIENTO.AR,
    },
    bloques: [
      { campos: PACIENTE },
      { titulo: 'El servicio', campos: [
        { id: 'objetivo', label: 'Motivo y objetivo de la atención', largo: true },
        { id: 'enfoque', label: 'Enfoque y técnicas previstas', largo: true },
        { id: 'modalidad', label: 'Modalidad (presencial u online)' },
        { id: 'frecuencia', label: 'Duración y frecuencia de las sesiones', ejemplo: '50 minutos, una vez por semana' },
        { id: 'honorarios', label: 'Honorarios y forma de pago' },
        { id: 'aviso', label: 'Antelación para cancelar o cambiar una sesión', valor: '24 horas' },
      ] },
      { titulo: 'Beneficios, riesgos y alternativas', texto: [
        'La atención psicológica puede ayudar a comprender y manejar el motivo de consulta, pero no se puede garantizar un resultado concreto. Durante el proceso pueden aparecer emociones o recuerdos incómodos; se hablará de ello en sesión.',
        'He sido informado de las alternativas disponibles, incluida la derivación a otro profesional cuando convenga.',
      ] },
      { titulo: 'Confidencialidad y sus límites', texto: [
        'Lo que se hable en sesión es confidencial. Solo podrá revelarse con mi autorización, si existe un riesgo grave para mí o para otras personas, o si lo exige la ley o un juez.',
        'El profesional llevará un registro de las sesiones y lo custodiará de forma segura. Las sesiones no se grabarán sin un permiso aparte y por escrito.',
      ] },
      { titulo: 'Declaración', texto: [
        'Las sesiones que se cancelen con menos de {aviso} de antelación podrán cobrarse.',
        'He leído este documento, he podido hacer preguntas y acepto de forma voluntaria iniciar la atención. Puedo terminarla cuando quiera, y se me recomienda comentarlo antes en sesión.',
      ] },
    ],
    firmas: ['Firma del paciente o representante', 'Firma del profesional'],
  },

  'consentimiento-informado-odontologia': {
    titulo: 'Consentimiento informado para tratamiento odontológico',
    legal: LEGAL_CONSENTIMIENTO,
    preajustes: {
      label: 'Tratamiento',
      opciones: {
        'Extracción dental': {
          procedimiento: 'Extracción dental',
          descripcion: 'Retirar un diente o una raíz que no se puede conservar o que causa problemas, con anestesia local.',
          beneficios: 'Eliminar el foco de dolor o infección y evitar complicaciones en la zona.',
          riesgos: 'Dolor, inflamación y sangrado; infección o alveolitis; fractura de la raíz; daño a dientes vecinos; comunicación con el seno maxilar en piezas superiores; alteración de la sensibilidad del labio, la lengua o el mentón, en general temporal y raramente permanente.',
          alternativas: 'Tratar y conservar el diente cuando sea posible. Sin tratamiento, el dolor o la infección pueden avanzar.',
        },
        Endodoncia: {
          procedimiento: 'Endodoncia (tratamiento de conductos)',
          descripcion: 'Retirar el nervio dañado del interior del diente, limpiar los conductos y sellarlos, con anestesia local.',
          beneficios: 'Eliminar el dolor o la infección y conservar el diente.',
          riesgos: 'Molestias los primeros días; persistencia o reaparición de la infección; fractura de un instrumento dentro del conducto; perforación o fractura del diente; necesidad de repetir el tratamiento, de cirugía o de extracción. El diente suele necesitar una reconstrucción o corona posterior.',
          alternativas: 'Extraer el diente y, en su caso, reponerlo. Sin tratamiento, la infección puede extenderse.',
        },
        'Implante dental': {
          procedimiento: 'Colocación de implante dental',
          descripcion: 'Colocar mediante cirugía una pieza en el hueso que, tras cicatrizar, soporta una corona o prótesis.',
          beneficios: 'Reponer el diente perdido sin tallar los vecinos y recuperar la función y la estética.',
          riesgos: 'Dolor, inflamación, hematoma e infección; falta de unión del implante al hueso y su pérdida; alteración de la sensibilidad, en general temporal y raramente permanente; daño a dientes vecinos; afectación del seno maxilar; inflamación posterior alrededor del implante. Fumar o una diabetes mal controlada aumentan el riesgo.',
          alternativas: 'Puente fijo, prótesis removible o no reponer el diente.',
        },
        Ortodoncia: {
          procedimiento: 'Tratamiento de ortodoncia',
          descripcion: 'Mover los dientes de forma gradual con aparatos fijos o alineadores para mejorar la mordida y la alineación.',
          beneficios: 'Mejorar la función, la higiene y la estética.',
          riesgos: 'Molestias tras los ajustes; llagas; caries o manchas si la higiene es insuficiente; acortamiento de las raíces; inflamación de las encías; recaída si no se usan los retenedores. La duración depende también de la colaboración del paciente.',
          alternativas: 'Otro tipo de aparato, tratamiento protésico o no tratarse.',
        },
        'Blanqueamiento dental': {
          procedimiento: 'Blanqueamiento dental',
          descripcion: 'Aplicar un producto blanqueador sobre los dientes para aclarar su color.',
          beneficios: 'Aclarar el tono de los dientes. El grado de cambio varía en cada persona.',
          riesgos: 'Sensibilidad dental e irritación de las encías, en general temporales; resultado desigual o menor del esperado. No aclara empastes, coronas ni carillas, y el color puede volver a oscurecerse.',
          alternativas: 'Limpieza profesional, carillas o no tratarse.',
        },
      },
    },
    bloques: [
      { campos: PACIENTE },
      { titulo: 'Tratamiento', campos: [
        { id: 'procedimiento', label: 'Tratamiento autorizado' },
        { id: 'piezas', label: 'Piezas dentales', ejemplo: '36' },
        { id: 'descripcion', label: 'En qué consiste', largo: true },
      ] },
      { titulo: 'Información recibida', campos: [
        { id: 'beneficios', label: 'Beneficios esperados', largo: true },
        { id: 'riesgos', label: 'Riesgos y molestias probables', largo: true },
        { id: 'personales', label: 'Alergias, medicación, enfermedades o embarazo y sus riesgos', largo: true },
        { id: 'alternativas', label: 'Alternativas y qué ocurre si no se trata', largo: true },
      ] },
      { titulo: 'Declaración', texto: [
        'He informado al profesional de mis enfermedades, alergias y medicación. Se me ha explicado también el uso de anestesia local y sus posibles efectos.',
        'He recibido esta información de forma comprensible, he podido hacer preguntas y acepto de forma voluntaria el tratamiento descrito. Autorizo la atención de las urgencias que puedan derivarse de él.',
        'Sé que puedo retirar este consentimiento en cualquier momento.',
      ] },
    ],
    firmas: FIRMAS_CONSENTIMIENTO_TESTIGOS,
  },

  'historia-clinica': {
    titulo: 'Historia clínica',
    bloques: [
      { titulo: 'Identificación', campos: IDENTIFICACION },
      { titulo: 'Motivo de consulta y padecimiento actual', campos: [
        { id: 'motivo', label: 'Motivo de consulta (en palabras del paciente)', largo: true },
        { id: 'actual', label: 'Padecimiento actual: inicio, evolución y tratamientos previos', largo: true },
      ] },
      { titulo: 'Antecedentes', campos: [
        { id: 'familiares', label: 'Heredofamiliares', largo: true },
        { id: 'patologicos', label: 'Personales patológicos: enfermedades, cirugías, alergias, medicación', largo: true },
        { id: 'nopatologicos', label: 'Hábitos: tabaco, alcohol, otras sustancias, alimentación, ejercicio', largo: true },
        { id: 'gineco', label: 'Ginecoobstétricos (si procede)', largo: true },
      ] },
      { titulo: 'Interrogatorio y exploración', campos: [
        { id: 'aparatos', label: 'Interrogatorio por aparatos y sistemas', largo: true },
        { id: 'signos', label: 'Temperatura, tensión arterial, frecuencia cardiaca y respiratoria, peso y talla', largo: true },
        { id: 'exploracion', label: 'Exploración física', largo: true },
        { id: 'pruebas', label: 'Resultados de laboratorio, imagen y otros', largo: true },
      ] },
      { titulo: 'Diagnóstico y plan', campos: [
        { id: 'diagnostico', label: 'Diagnósticos o problemas clínicos', largo: true },
        { id: 'pronostico', label: 'Pronóstico' },
        { id: 'plan', label: 'Tratamiento e indicaciones', largo: true },
        { id: 'proxima', label: 'Próxima cita' },
      ] },
    ],
    firmas: ['Nombre y firma del profesional'],
  },

  'historia-clinica-psicologica': {
    titulo: 'Historia clínica psicológica',
    bloques: [
      { titulo: 'Identificación', campos: [
        ...IDENTIFICACION.slice(0, 8),
        { id: 'escolaridad', label: 'Escolaridad' },
        { id: 'civil', label: 'Estado civil y con quién vive' },
        ...IDENTIFICACION.slice(8),
      ] },
      { titulo: 'Motivo de consulta', campos: [
        { id: 'motivo', label: 'Motivo de consulta (en palabras del paciente)', largo: true },
        { id: 'derivado', label: 'Quién lo deriva' },
        { id: 'problema', label: 'Problema actual: inicio, frecuencia, intensidad y qué lo desencadena o alivia', largo: true },
        { id: 'afecta', label: 'Cómo afecta al trabajo, los estudios, las relaciones y el sueño', largo: true },
      ] },
      { titulo: 'Antecedentes', campos: [
        { id: 'psicologicos', label: 'Atención psicológica o psiquiátrica previa y medicación', largo: true },
        { id: 'medicos', label: 'Antecedentes médicos', largo: true },
        { id: 'familiares', label: 'Antecedentes familiares', largo: true },
        { id: 'sustancias', label: 'Consumo de alcohol, tabaco u otras sustancias', largo: true },
      ] },
      { titulo: 'Historia personal', campos: [
        { id: 'desarrollo', label: 'Infancia y desarrollo', largo: true },
        { id: 'social', label: 'Área familiar, de pareja, social, escolar y laboral', largo: true },
      ] },
      { titulo: 'Evaluación', campos: [
        { id: 'mental', label: 'Examen mental: aspecto, conducta, orientación, atención, memoria, lenguaje, pensamiento, afecto y juicio', largo: true },
        { id: 'riesgo', label: 'Valoración de riesgo (ideas de hacerse daño o de dañar a otros) y medidas tomadas', largo: true },
        { id: 'pruebas', label: 'Pruebas aplicadas y resultados', largo: true },
      ] },
      { titulo: 'Conclusión y plan', campos: [
        { id: 'diagnostico', label: 'Impresión diagnóstica o formulación del caso', largo: true },
        { id: 'objetivos', label: 'Objetivos terapéuticos', largo: true },
        { id: 'plan', label: 'Plan de intervención, frecuencia y derivaciones', largo: true },
      ] },
    ],
    firmas: ['Nombre y firma del profesional'],
  },

  'historia-clinica-odontologica': {
    titulo: 'Historia clínica odontológica',
    bloques: [
      { titulo: 'Identificación', campos: IDENTIFICACION },
      { titulo: 'Motivo de consulta', campos: [
        { id: 'motivo', label: 'Motivo de consulta (en palabras del paciente)', largo: true },
        { id: 'actual', label: 'Problema actual: dolor, inicio, evolución', largo: true },
      ] },
      { titulo: 'Antecedentes médicos', campos: [
        { id: 'enfermedades', label: 'Enfermedades: corazón, hipertensión, diabetes, coagulación, infecciosas, otras', largo: true },
        { id: 'alergias', label: 'Alergias: anestesia, penicilina, látex, otras', largo: true },
        { id: 'medicacion', label: 'Medicación actual, incluidos anticoagulantes y bifosfonatos', largo: true },
        { id: 'embarazo', label: 'Embarazo o lactancia' },
        { id: 'habitos', label: 'Tabaco, alcohol u otras sustancias' },
      ] },
      { titulo: 'Antecedentes dentales', campos: [
        { id: 'ultima', label: 'Última visita al dentista y tratamientos previos', largo: true },
        { id: 'anestesia', label: 'Reacciones previas a la anestesia o sangrado tras extracciones', largo: true },
        { id: 'higiene', label: 'Higiene: cepillado, hilo, enjuague' },
        { id: 'bruxismo', label: 'Bruxismo u otros hábitos' },
      ] },
      { titulo: 'Exploración', campos: [
        { id: 'signos', label: 'Signos vitales, peso y talla' },
        { id: 'extraoral', label: 'Exploración extraoral: cabeza, cuello, ganglios, articulación', largo: true },
        { id: 'intraoral', label: 'Exploración intraoral: labios, lengua, mucosas, paladar, encías', largo: true },
        { id: 'oclusion', label: 'Oclusión' },
        { id: 'odontograma', label: 'Hallazgos del odontograma', largo: true },
        { id: 'radiografias', label: 'Radiografías y otras pruebas', largo: true },
      ] },
      { titulo: 'Diagnóstico y plan', campos: [
        { id: 'diagnostico', label: 'Diagnóstico', largo: true },
        { id: 'pronostico', label: 'Pronóstico' },
        { id: 'plan', label: 'Plan de tratamiento por fases', largo: true },
      ] },
    ],
    firmas: ['Nombre y firma del profesional', 'Firma del paciente'],
  },

  'historia-clinica-fisioterapia': {
    titulo: 'Historia clínica de fisioterapia',
    bloques: [
      { titulo: 'Identificación', campos: [...IDENTIFICACION, { id: 'deporte', label: 'Actividad física o deporte' }] },
      { titulo: 'Motivo de consulta', campos: [
        { id: 'motivo', label: 'Motivo de consulta y qué quiere poder volver a hacer', largo: true },
        { id: 'medico', label: 'Diagnóstico médico y quién lo deriva' },
        { id: 'actual', label: 'Inicio, mecanismo de lesión y evolución', largo: true },
      ] },
      { titulo: 'Antecedentes', campos: [
        { id: 'antecedentes', label: 'Enfermedades, cirugías, lesiones previas y medicación', largo: true },
        { id: 'alarma', label: 'Señales de alarma y contraindicaciones: fiebre, pérdida de peso, dolor nocturno, marcapasos, embarazo, trombosis, cáncer', largo: true },
        { id: 'pruebas', label: 'Pruebas de imagen e informes', largo: true },
      ] },
      { titulo: 'Dolor', campos: [
        { id: 'zona', label: 'Localización e irradiación' },
        { id: 'eva', label: 'Intensidad de 0 a 10: ahora, mínima y máxima' },
        { id: 'tipo', label: 'Tipo de dolor y qué lo empeora o alivia', largo: true },
      ] },
      { titulo: 'Exploración física', campos: [
        { id: 'inspeccion', label: 'Inspección y postura', largo: true },
        { id: 'palpacion', label: 'Palpación', largo: true },
        { id: 'movilidad', label: 'Movilidad activa y pasiva (en grados)', largo: true },
        { id: 'fuerza', label: 'Fuerza muscular (0 a 5)', largo: true },
        { id: 'neuro', label: 'Exploración neurológica: sensibilidad y reflejos', largo: true },
        { id: 'especiales', label: 'Pruebas específicas y resultado', largo: true },
        { id: 'funcion', label: 'Marcha, equilibrio y función', largo: true },
      ] },
      { titulo: 'Diagnóstico y plan', campos: [
        { id: 'diagnostico', label: 'Diagnóstico de fisioterapia', largo: true },
        { id: 'objetivos', label: 'Objetivos a corto y largo plazo', largo: true },
        { id: 'plan', label: 'Técnicas, número de sesiones y frecuencia', largo: true },
        { id: 'casa', label: 'Ejercicios y pautas para casa', largo: true },
      ] },
      { titulo: 'Evolución', campos: [{ id: 'evolucion', label: 'Fecha, tratamiento realizado y respuesta', largo: true }] },
    ],
    firmas: ['Nombre y firma del profesional'],
  },
};

const ENLACES = {
  ES: { label: 'España: Ley 41/2002, de autonomía del paciente (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188' },
  MX: { label: 'México: NOM-004-SSA3-2012, del expediente clínico (DOF)', url: 'https://dof.gob.mx/nota_detalle.php?codigo=5272787&fecha=15/10/2012' },
  MX13: { label: 'México: NOM-013-SSA2-2015, de enfermedades bucales (DOF)', url: 'https://www.dof.gob.mx/nota_detalle.php?codigo=5462039&fecha=23/11/2016' },
  CO: { label: 'Colombia: Ley 23 de 1981, de ética médica', url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=68760' },
  CO1995: { label: 'Colombia: Resolución 1995 de 1999, de la historia clínica (Ministerio de Salud)', url: 'https://www.minsalud.gov.co/Normatividad_Nuevo/RESOLUCI%C3%93N%201995%20DE%201999.pdf' },
  CO1090: { label: 'Colombia: Ley 1090 de 2006, del ejercicio de la psicología', url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=66205' },
  AR: { label: 'Argentina: Ley 26.529, de derechos del paciente (InfoLEG)', url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/160000-164999/160432/texact.htm' },
};
export const LEYES = ENLACES;
