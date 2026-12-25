export type Trato = 'tu' | 'usted' | 'vos';
export type Palabra = 'cita' | 'turno' | 'hora';
export type Datos = { paciente: string; clinica: string; profesional: string; dia: string; hora: string; direccion: string };
interface Voz {
  cita: Palabra;
  /** Terminación de género: «reservada» o «reservado». */
  a: 'a' | 'o';
  /** «el martes a las 10:30 con Dra. Gil» */
  cuando: string;
  con: string;
  lugar: string;
  clinica: string;
  /** Forma según el trato: tú, usted, vos (si no se da, como tú). */
  f: (tu: string, usted: string, vos?: string) => string;
}

/** Sin tratamiento ni motivo de consulta: son datos de salud y no hacen falta. */
export const MENSAJES: Record<string, { nombre: string; cuerpo: (v: Voz) => string }> = {
  confirmar: {
    nombre: 'Pedir que confirme',
    cuerpo: (v) => `${v.f('Te', 'Le')} escribimos de ${v.clinica} para confirmar ${v.f('tu', 'su')} ${v.cita} ${v.cuando}${v.con}.${v.lugar}\n\n¿Nos ${v.f('confirmas', 'confirma', 'confirmás')} que ${v.f('vienes', 'viene', 'venís')}? ${v.f('Responde', 'Responda', 'Respondé')} SÍ para confirmar o CAMBIAR si ${v.f('necesitas', 'necesita', 'necesitás')} otro día.`,
  },
  reservada: {
    nombre: 'Confirmar que está reservada',
    cuerpo: (v) => `${v.f('Tu', 'Su')} ${v.cita} en ${v.clinica} queda reservad${v.a} ${v.cuando}${v.con}.${v.lugar}\n\nSi ${v.f('necesitas', 'necesita', 'necesitás')} cambiarl${v.a}, ${v.f('responde', 'responda', 'respondé')} a este mensaje.`,
  },
  recordar: {
    nombre: 'Recordar la cita',
    cuerpo: (v) => `${v.f('Te', 'Le')} recordamos ${v.f('tu', 'su')} ${v.cita} en ${v.clinica} ${v.cuando}${v.con}.${v.lugar}\n\nSi no ${v.f('puedes', 'puede', 'podés')} venir, ${v.f('avísanos', 'avísenos', 'avisanos')} por aquí y ${v.f('te', 'le')} buscamos otr${v.a}.`,
  },
  cambiar: {
    nombre: 'Proponer un cambio (reagendar)',
    cuerpo: (v) => `Tenemos que cambiar ${v.f('tu', 'su')} ${v.cita} en ${v.clinica}. ${v.f('Te', 'Le')} proponemos ${v.cuando}${v.con}.${v.lugar}\n\n¿${v.f('Te', 'Le')} viene bien? ${v.f('Responde', 'Responda', 'Respondé')} SÍ o ${v.f('dinos', 'díganos', 'decinos')} qué día ${v.f('prefieres', 'prefiere', 'preferís')}. ${v.f('Disculpa', 'Disculpe', 'Disculpá')} las molestias.`,
  },
  cancelar: {
    nombre: 'Cancelar desde la clínica',
    cuerpo: (v) => `Sentimos tener que cancelar ${v.f('tu', 'su')} ${v.cita} en ${v.clinica} ${v.cuando}${v.con}.\n\n${v.f('Responde', 'Responda', 'Respondé')} a este mensaje y ${v.f('te', 'le')} damos otr${v.a} lo antes posible.`,
  },
  falto: {
    nombre: 'El paciente no vino',
    cuerpo: (v) => `Hoy ${v.f('te', 'le')} esperábamos en ${v.clinica}${v.con}. Esperamos que todo vaya bien.\n\nSi ${v.f('quieres', 'quiere', 'querés')} otr${v.a} ${v.cita}, ${v.f('responde', 'responda', 'respondé')} a este mensaje.`,
  },
};

export function componer(tipo: string, trato: Trato, cita: Palabra, d: Datos): string {
  const x = (s: string, vacio: string) => s.trim() || vacio;
  const hora = x(d.hora, '[hora]');
  const v: Voz = {
    cita,
    a: cita === 'turno' ? 'o' : 'a',
    cuando: `el ${x(d.dia, '[día]').replace(/^el\s+/i, '')} a la${/^0?1(\D|$)/.test(hora) ? '' : 's'} ${hora}`,
    con: d.profesional.trim() ? ` con ${d.profesional.trim()}` : '',
    lugar: d.direccion.trim() ? ` Estamos en ${d.direccion.trim()}.` : '',
    clinica: x(d.clinica, '[clínica]'),
    f: (tu, usted, vos) => (trato === 'usted' ? usted : trato === 'vos' ? vos ?? tu : tu),
  };
  return `Hola, ${x(d.paciente, '[nombre]')}. ${MENSAJES[tipo].cuerpo(v)}`;
}
