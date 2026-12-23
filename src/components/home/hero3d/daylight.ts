/** La luz del día como función pura de la hora: la usan la escena, el fondo y el color del texto. */
export interface Daylight {
  top: string;
  bottom: string;
  sun: string;
  sunPower: number;
  /** Luz ambiente. */
  ambient: number;
  /** Lámparas y rótulo encendidos, de 0 a 1. */
  lamps: number;
}

type Key = [hour: number, d: Daylight];

const NIGHT: Daylight = { top: '#071C28', bottom: '#12404A', sun: '#A8CFE8', sunPower: 1.15, ambient: 0.34, lamps: 1 };

const KEYS: Key[] = [
  [0, NIGHT],
  [5.4, NIGHT],
  [6.4, { top: '#2A5876', bottom: '#D58C7A', sun: '#FFB38A', sunPower: 0.25, ambient: 0.5, lamps: 0.8 }],
  [7.4, { top: '#8FC3DE', bottom: '#FBDCC4', sun: '#FFC79B', sunPower: 2.4, ambient: 0.58, lamps: 0.25 }],
  [9, { top: '#A8DAF3', bottom: '#EDF8FE', sun: '#FFEBD2', sunPower: 3.3, ambient: 0.66, lamps: 0 }],
  [15, { top: '#9FD6F3', bottom: '#EAF7FE', sun: '#FFF4E2', sunPower: 3.5, ambient: 0.68, lamps: 0 }],
  [18.2, { top: '#97C9E6', bottom: '#FDE6CD', sun: '#FFCB96', sunPower: 3, ambient: 0.6, lamps: 0.15 }],
  [18.9, { top: '#7FB2CF', bottom: '#F9C49C', sun: '#FFB07C', sunPower: 1.7, ambient: 0.56, lamps: 0.5 }],
  [19.6, { top: '#1F4763', bottom: '#BC6B60', sun: '#FF9B70', sunPower: 0.3, ambient: 0.5, lamps: 0.85 }],
  [21, NIGHT],
  [24, NIGHT],
];

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function mixHex(a: string, b: string, k: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const c = (s: number) => Math.round(mix((pa >> s) & 255, (pb >> s) & 255, k));
  return `#${((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1)}`;
}

export const wrapHour = (h: number) => ((h % 24) + 24) % 24;

export function daylightAt(hour: number): Daylight {
  const h = wrapHour(hour);
  const i = Math.max(1, KEYS.findIndex(([k]) => k >= h));
  const [h0, a] = KEYS[i - 1];
  const [h1, b] = KEYS[i];
  const k = (h - h0) / (h1 - h0 || 1);
  return {
    top: mixHex(a.top, b.top, k),
    bottom: mixHex(a.bottom, b.bottom, k),
    sun: mixHex(a.sun, b.sun, k),
    sunPower: mix(a.sunPower, b.sunPower, k),
    ambient: mix(a.ambient, b.ambient, k),
    lamps: mix(a.lamps, b.lamps, k),
  };
}

/** Amanecer y anochecer: el cielo queda a medio tono y el texto secundario va a plena tinta. */
export const isTwilight = (hour: number) => {
  const h = wrapHour(hour);
  return (h > 5.6 && h < 7.6) || (h > 18.3 && h < 20.2);
};

/** Con cielo oscuro el texto va en blanco. */
export const isDark = (hour: number) => {
  const h = wrapHour(hour);
  return h < 6.75 || h > 19.15;
};

export const OPENS = 8;
export const CLOSES = 20;
export const isOpen = (hour: number) => {
  const h = wrapHour(hour);
  return h >= OPENS && h < CLOSES;
};

/** 1 con recepción en su sitio, 0 fuera; entra y sale andando alrededor de la apertura y el cierre. */
export function staffPresence(hour: number): number {
  const h = wrapHour(hour);
  const s = (x: number) => Math.min(1, Math.max(0, x));
  return s((h - (OPENS - 0.7)) / 0.7) * s((CLOSES + 0.7 - h) / 0.7);
}

export function formatHour(hour: number): string {
  const m = Math.floor(wrapHour(hour) * 60 + 1e-6);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
}
