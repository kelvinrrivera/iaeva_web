/** Dientes, numeraciones y texto del odontograma. Sin React, para poder comprobarlo aparte. */
export type Face = 'v' | 'l' | 'm' | 'd' | 'o';
export type FaceMark = 'caries' | 'restauracion' | 'sellante';
export type ToothMark = 'ausente' | 'extraccion' | 'corona' | 'endodoncia' | 'implante' | 'fractura';
export type Tooth = { faces: Partial<Record<Face, FaceMark>>; marks: ToothMark[] };
export type Chart = Record<number, Tooth>;
export type Dentition = 'adulto' | 'infantil' | 'mixta';
export type Numbering = 'fdi' | 'universal' | 'palmer';

const half = (q: number, n: number, outward: boolean) =>
  Array.from({ length: n }, (_, i) => q * 10 + (outward ? i + 1 : n - i));
const row = (right: number, left: number, n: number) => [...half(right, n, false), ...half(left, n, true)];

/** Filas de arriba abajo, vistas de frente: la derecha del paciente queda a la izquierda. */
export const ROWS: Record<Dentition, number[][]> = {
  adulto: [row(1, 2, 8), row(4, 3, 8)],
  infantil: [row(5, 6, 5), row(8, 7, 5)],
  mixta: [row(1, 2, 8), row(5, 6, 5), row(8, 7, 5), row(4, 3, 8)],
};

export const quadrant = (t: number) => Math.floor(t / 10);
export const isUpper = (t: number) => [1, 2, 5, 6].includes(quadrant(t));
/** Lado derecho del paciente (izquierda del dibujo). */
export const isRight = (t: number) => [1, 4, 5, 8].includes(quadrant(t));
const isAnterior = (t: number) => t % 10 <= 3;

export function label(t: number, system: Numbering): string {
  const q = quadrant(t);
  const n = t % 10;
  if (system === 'universal') {
    if (q === 1) return String(9 - n);
    if (q === 2) return String(8 + n);
    if (q === 3) return String(25 - n);
    if (q === 4) return String(24 + n);
    const i = q === 5 ? 5 - n : q === 6 ? 4 + n : q === 7 ? 15 - n : 14 + n;
    return 'ABCDEFGHIJKLMNOPQRST'[i];
  }
  if (system === 'palmer') {
    const s = q > 4 ? 'ABCDE'[n - 1] : String(n);
    return { 1: `${s}┘`, 2: `└${s}`, 3: `┌${s}`, 4: `${s}┐` }[q > 4 ? q - 4 : q]!;
  }
  return String(t);
}

export function faceName(t: number, f: Face): string {
  if (f === 'v') return 'vestibular';
  if (f === 'l') return isUpper(t) ? 'palatina' : 'lingual';
  if (f === 'm') return 'mesial';
  if (f === 'd') return 'distal';
  return isAnterior(t) ? 'incisal' : 'oclusal';
}

/** Cara que ocupa cada lado del cuadrado. */
export const faceAt = (t: number, side: 'top' | 'bottom' | 'left' | 'right'): Face => {
  if (side === 'top') return isUpper(t) ? 'v' : 'l';
  if (side === 'bottom') return isUpper(t) ? 'l' : 'v';
  return (side === 'right') === isRight(t) ? 'm' : 'd';
};

export const FACE_MARKS: Record<FaceMark, { name: string; color: string }> = {
  caries: { name: 'Caries', color: '#dc2626' },
  restauracion: { name: 'Restauración', color: '#2563eb' },
  sellante: { name: 'Sellante', color: '#16a34a' },
};
export const TOOTH_MARKS: Record<ToothMark, { name: string; color: string }> = {
  ausente: { name: 'Ausente', color: '#2563eb' },
  extraccion: { name: 'Extracción indicada', color: '#dc2626' },
  corona: { name: 'Corona', color: '#2563eb' },
  endodoncia: { name: 'Endodoncia', color: '#2563eb' },
  implante: { name: 'Implante', color: '#2563eb' },
  fractura: { name: 'Fractura', color: '#dc2626' },
};

const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`);

/** Resumen escrito, en el orden del dibujo: «16: caries en mesial y oclusal; corona». */
export function summary(chart: Chart, rows: number[][], system: Numbering): string[] {
  return rows.flat().flatMap((t) => {
    const x = chart[t];
    if (!x) return [];
    const parts = (Object.keys(FACE_MARKS) as FaceMark[]).flatMap((k) => {
      const faces = (Object.keys(x.faces) as Face[]).filter((f) => x.faces[f] === k).map((f) => faceName(t, f));
      return faces.length ? [`${FACE_MARKS[k].name.toLowerCase()} en ${list(faces)}`] : [];
    });
    parts.push(...x.marks.map((m) => TOOTH_MARKS[m].name.toLowerCase()));
    return parts.length ? [`${label(t, system)}: ${parts.join('; ')}`] : [];
  });
}
