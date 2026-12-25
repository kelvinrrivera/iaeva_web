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

  'consentimiento-informado-estetica': {
    titulo: 'Consentimiento informado para tratamiento estético',
    legal: LEGAL_CONSENTIMIENTO,
    preajustes: {
      label: 'Tratamiento',
      opciones: {
        'Toxina botulínica': {
          procedimiento: 'Inyección de toxina botulínica para atenuar arrugas de expresión',
          descripcion: 'Pequeñas inyecciones en músculos concretos de la cara para relajarlos y atenuar las arrugas de expresión. El efecto es temporal.',
          beneficios: 'Atenuar las arrugas de expresión de la zona tratada durante un tiempo. El grado y la duración varían en cada persona.',
          riesgos: 'Dolor, hinchazón o hematoma en el punto de inyección; dolor de cabeza; párpados o cejas caídos, en general temporal; ojos secos o visión doble o borrosa. De forma poco frecuente, el medicamento puede extenderse desde la zona inyectada y causar debilidad muscular o dificultad para hablar, tragar o respirar, que puede ser grave y requiere atención urgente.',
          contraindicaciones: 'Infección en la zona o alergia previa a una toxina botulínica. Valorar con especial cuidado enfermedades neuromusculares, problemas para tragar o respirar, trastornos de la coagulación, embarazo, lactancia y toxina recibida hace poco.',
          alternativas: 'Otros tratamientos de la piel o no tratarse. No tratarse no supone un riesgo para la salud.',
        },
        'Relleno de ácido hialurónico': {
          procedimiento: 'Infiltración de relleno dérmico de ácido hialurónico',
          descripcion: 'Inyectar un gel bajo la piel para dar volumen o suavizar pliegues en la zona acordada.',
          beneficios: 'Aportar volumen o suavizar pliegues de forma temporal. La duración depende del producto y de la zona.',
          riesgos: 'Frecuentes: hematoma, enrojecimiento, hinchazón, dolor, sensibilidad y picor. Menos frecuentes: bultos o nódulos, infección, heridas, reacción alérgica e inflamación tardía. Raros y graves: reacción alérgica generalizada, desplazamiento del producto e inyección accidental en un vaso sanguíneo, que puede causar muerte del tejido, pérdida de visión o ictus.',
          contraindicaciones: 'Piel inflamada o infectada en la zona, alergias graves o alergia a la lidocaína u otros componentes. Valorar trastornos de la coagulación y tendencia a cicatrices queloides. No se conoce su seguridad en el embarazo ni en la lactancia.',
          alternativas: 'Otros tratamientos de la piel, cirugía o no tratarse. No tratarse no supone un riesgo para la salud.',
        },
        'Peeling químico': {
          procedimiento: 'Peeling químico',
          descripcion: 'Aplicar una solución que retira capas de la piel para que se renueve. Producto, concentración y profundidad: (completar).',
          beneficios: 'Mejorar el aspecto de manchas, marcas o textura de la piel. Puede necesitar varias sesiones y el resultado varía.',
          riesgos: 'Enrojecimiento, que puede durar semanas o meses, descamación, escozor e hinchazón; oscurecimiento o aclarado de la piel, a veces permanente; reaparición de herpes labial; infección, quemadura y, raramente, cicatrices. El riesgo aumenta con la profundidad y con la exposición al sol.',
          contraindicaciones: 'Avisar de herpes labial, isotretinoína actual o pasada, tendencia a cicatrices o queloides, tratamientos hormonales, embarazo y tratamientos recientes en la zona. Los tonos de piel más oscuros tienen más riesgo de cambios de color.',
          alternativas: 'Tratamiento con cremas, láser u otras técnicas, o no tratarse. No tratarse no supone un riesgo para la salud.',
        },
        'Depilación láser': {
          procedimiento: 'Depilación láser',
          descripcion: 'Aplicar luz láser sobre la piel para dañar el folículo y reducir el crecimiento del vello. Se hace en varias sesiones, con protección ocular.',
          beneficios: 'Reducir el vello de forma duradera. No garantiza que desaparezca por completo y puede necesitar sesiones de mantenimiento.',
          riesgos: 'Molestia durante la sesión, enrojecimiento e hinchazón, en general pasajeros. Menos frecuentes: ampollas, quemaduras, cambios de color de la piel, que pueden ser permanentes, y cicatrices. Existe riesgo de lesión ocular si no se usa protección.',
          contraindicaciones: 'Piel bronceada o expuesta al sol hace poco. Avisar de medicación, enfermedades de la piel, herpes en la zona, tatuajes y embarazo. Los tonos de piel más oscuros requieren un láser adecuado.',
          alternativas: 'Afeitado, cera, cremas depilatorias, electrólisis o no tratarse. No tratarse no supone un riesgo para la salud.',
        },
      },
    },
    bloques: [
      { campos: PACIENTE },
      { titulo: 'Tratamiento', campos: [
        { id: 'procedimiento', label: 'Tratamiento autorizado' },
        { id: 'zona', label: 'Zona o zonas' },
        { id: 'producto', label: 'Producto o equipo, dosis o parámetros y lote' },
        { id: 'sesiones', label: 'Sesiones previstas' },
        { id: 'descripcion', label: 'En qué consiste', largo: true },
      ] },
      { titulo: 'Información recibida', campos: [
        { id: 'beneficios', label: 'Resultado que se espera y sus límites', largo: true },
        { id: 'riesgos', label: 'Riesgos y molestias', largo: true },
        { id: 'contraindicaciones', label: 'Contraindicaciones y precauciones', largo: true },
        { id: 'personales', label: 'Alergias, medicación, enfermedades o embarazo y sus riesgos', largo: true },
        { id: 'alternativas', label: 'Alternativas y qué ocurre si no se hace', largo: true },
        { id: 'cuidados', label: 'Cuidados posteriores y a quién llamar si algo va mal', largo: true },
      ] },
      { titulo: 'Fotografías', texto: [
        'Las fotografías tomadas para mi historia clínica solo se usarán para mi atención. Publicarlas o usarlas con fines promocionales requiere otro permiso, aparte y por escrito.',
      ] },
      { titulo: 'Declaración', texto: [
        'Se me ha explicado que es un tratamiento estético, que el resultado varía en cada persona y que no se puede garantizar.',
        'He informado de mis enfermedades, alergias, medicación y tratamientos estéticos anteriores. He podido hacer preguntas y me las han respondido de forma comprensible.',
        'Acepto de forma voluntaria el tratamiento descrito y autorizo la atención de las urgencias que puedan derivarse de él. Sé que puedo retirar este consentimiento en cualquier momento antes de cada sesión.',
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

  'historia-clinica-estetica': {
    titulo: 'Historia clínica de medicina estética',
    bloques: [
      { titulo: 'Identificación', campos: IDENTIFICACION },
      { titulo: 'Motivo de consulta', campos: [
        { id: 'motivo', label: 'Qué le preocupa y qué quiere cambiar (en sus palabras)', largo: true },
        { id: 'expectativas', label: 'Resultado que espera y por qué ahora', largo: true },
      ] },
      { titulo: 'Antecedentes médicos', campos: [
        { id: 'enfermedades', label: 'Enfermedades: autoinmunes, neuromusculares, coagulación, diabetes, piel, otras', largo: true },
        { id: 'alergias', label: 'Alergias: lidocaína, medicamentos, látex, cosméticos, otras', largo: true },
        { id: 'medicacion', label: 'Medicación: anticoagulantes, isotretinoína, hormonas, suplementos', largo: true },
        { id: 'cicatriz', label: 'Cicatrices queloides, herpes labial o manchas tras una inflamación' },
        { id: 'embarazo', label: 'Embarazo o lactancia' },
        { id: 'habitos', label: 'Tabaco, exposición al sol y cabinas de bronceado' },
      ] },
      { titulo: 'Antecedentes estéticos', campos: [
        { id: 'previos', label: 'Tratamientos anteriores: cuál, zona, producto y fecha', largo: true },
        { id: 'reacciones', label: 'Reacciones o complicaciones previas', largo: true },
        { id: 'rutina', label: 'Cuidado de la piel habitual', largo: true },
      ] },
      { titulo: 'Exploración', campos: [
        { id: 'fototipo', label: 'Fototipo de Fitzpatrick (I a VI)' },
        { id: 'piel', label: 'Estado de la piel: lesiones, infección, manchas, cicatrices', largo: true },
        { id: 'zona', label: 'Zona a tratar: asimetrías, volumen, movimiento, flacidez', largo: true },
        { id: 'fotos', label: 'Fotografías iniciales: fecha, vistas y permiso' },
      ] },
      { titulo: 'Valoración y plan', campos: [
        { id: 'valoracion', label: 'Valoración e indicación, o motivo para no tratar', largo: true },
        { id: 'plan', label: 'Tratamiento propuesto, sesiones e intervalo', largo: true },
        { id: 'consentimiento', label: 'Consentimiento informado: fecha y tratamiento' },
      ] },
      { titulo: 'Registro de cada sesión', campos: [
        { id: 'sesion', label: 'Fecha, zona, producto y lote o equipo y parámetros, cantidad y puntos', largo: true },
        { id: 'incidencias', label: 'Incidencias, cuidados indicados y próxima revisión', largo: true },
      ] },
    ],
    firmas: ['Nombre y firma del profesional', 'Firma del paciente'],
  },

  'historia-clinica-oftalmologica': {
    titulo: 'Historia clínica oftalmológica',
    bloques: [
      { titulo: 'Identificación', campos: IDENTIFICACION },
      { titulo: 'Motivo de consulta', campos: [
        { id: 'motivo', label: 'Motivo de consulta (en palabras del paciente)', largo: true },
        { id: 'actual', label: 'Problema actual: qué ojo, inicio, evolución, dolor, visión', largo: true },
        { id: 'alarma', label: 'Señales de alarma: pérdida brusca de visión, destellos, moscas volantes nuevas, sombra o cortina, dolor intenso, ojo rojo con molestia a la luz, golpe o producto químico', largo: true },
      ] },
      { titulo: 'Antecedentes', campos: [
        { id: 'oculares', label: 'Oculares: gafas, lentillas, cirugías, traumatismos, glaucoma, tratamientos', largo: true },
        { id: 'medicos', label: 'Generales: diabetes, hipertensión, enfermedades autoinmunes, otras', largo: true },
        { id: 'medicacion', label: 'Medicación, incluidos colirios', largo: true },
        { id: 'alergias', label: 'Alergias y reacciones previas a gotas o anestesia' },
        { id: 'familiares', label: 'Familiares: glaucoma, degeneración macular, desprendimiento de retina, otras', largo: true },
      ] },
      { titulo: 'Visión y refracción', campos: [
        { id: 'avod', label: 'Agudeza visual OD: sin corrección / con corrección / con estenopeico' },
        { id: 'avoi', label: 'Agudeza visual OI: sin corrección / con corrección / con estenopeico' },
        { id: 'cerca', label: 'Visión de cerca (AO)' },
        { id: 'refod', label: 'Refracción OD: esfera, cilindro, eje, adición' },
        { id: 'refoi', label: 'Refracción OI: esfera, cilindro, eje, adición' },
      ] },
      { titulo: 'Exploración', campos: [
        { id: 'pupilas', label: 'Pupilas y reflejos' },
        { id: 'motilidad', label: 'Motilidad ocular y alineación' },
        { id: 'campo', label: 'Campo visual por confrontación y visión de colores' },
        { id: 'anteriorod', label: 'Segmento anterior OD: párpados, conjuntiva, córnea, cámara, iris, cristalino', largo: true },
        { id: 'anterioroi', label: 'Segmento anterior OI: párpados, conjuntiva, córnea, cámara, iris, cristalino', largo: true },
        { id: 'pio', label: 'Presión intraocular OD / OI (mmHg), método y hora' },
        { id: 'dilatacion', label: 'Dilatación: fármaco, hora y aviso de no conducir' },
        { id: 'fondood', label: 'Fondo de ojo OD: papila, mácula, vasos, periferia', largo: true },
        { id: 'fondooi', label: 'Fondo de ojo OI: papila, mácula, vasos, periferia', largo: true },
        { id: 'pruebas', label: 'Otras pruebas: OCT, campimetría, topografía, angiografía', largo: true },
      ] },
      { titulo: 'Diagnóstico y plan', campos: [
        { id: 'diagnostico', label: 'Diagnóstico por ojo', largo: true },
        { id: 'plan', label: 'Tratamiento, graduación e indicaciones', largo: true },
        { id: 'avisos', label: 'Síntomas por los que debe volver antes', largo: true },
        { id: 'proxima', label: 'Próxima revisión' },
      ] },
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
