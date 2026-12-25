/** Prefijo para wa.me y cifras del número sin prefijo. En Argentina, el móvil lleva un 9 tras el 54. */
export const PAISES_WA: [nombre: string, prefijo: string, cifras: number][] = [
  ['España', '34', 9], ['México', '52', 10], ['Colombia', '57', 10], ['Argentina', '549', 10], ['Chile', '56', 9],
  ['Perú', '51', 9], ['Ecuador', '593', 9], ['República Dominicana', '1', 10], ['Guatemala', '502', 8],
  ['Costa Rica', '506', 8], ['Panamá', '507', 8], ['El Salvador', '503', 8], ['Honduras', '504', 8],
  ['Paraguay', '595', 9], ['Uruguay', '598', 8],
];

/** Número completo para wa.me, o vacío si no cuadra con el país. Con `pais` vacío se espera el prefijo escrito. */
export function numeroWa(pais: string, escrito: string): string {
  const n = escrito.replace(/\D/g, '').replace(/^0+/, '');
  const p = PAISES_WA.find(([nombre]) => nombre === pais);
  if (!p) return n.length >= 9 && n.length <= 15 ? n : '';
  const [, prefijo, cifras] = p;
  // Quien ya escribe el prefijo no debe acabar con él dos veces.
  const local = [prefijo, prefijo === '549' ? '54' : prefijo].reduce((x, pre) => (x.length === cifras + pre.length && x.startsWith(pre) ? x.slice(pre.length) : x), n);
  return local.length === cifras ? prefijo + local : '';
}
