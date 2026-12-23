import { CanvasTexture, SRGBColorSpace } from 'three';

const INK = '#12312B';
const GREEN = '#03623F';
const BLUE = '#0369A1';
const DISPLAY = 'Manrope, Inter, system-ui, sans-serif';
const BODY = 'Inter, system-ui, sans-serif';

function make(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void): CanvasTexture {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  draw(el.getContext('2d')!);
  const t = new CanvasTexture(el);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function box(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number | number[]) {
  c.beginPath();
  // Safari 14-15 no tiene roundRect.
  if (c.roundRect) c.roundRect(x, y, w, h, r);
  else c.rect(x, y, w, h);
}

// ── Agenda ───────────────────────────────────────────────────────────────────
export const BOARD = { w: 2048, h: 1240 };
const LEFT = 170;
const TOP = 250;
const COL = (BOARD.w - LEFT - 50) / 5;
const ROW = (BOARD.h - TOP - 40) / 5;
const HOURS = ['14:45', '15:30', '16:15', '17:00', '17:45'];
const BUSY: Record<number, [number, string][]> = {
  0: [[0, 'Revisión'], [1, 'Limpieza'], [3, 'Empaste'], [4, 'Revisión']],
  1: [[0, 'Ortodoncia'], [2, 'Implante'], [3, 'Implante']],
  2: [[1, 'Revisión'], [2, 'Limpieza'], [4, 'Ortodoncia']],
  3: [[0, 'Revisión'], [4, 'Ortodoncia']],
  4: [[0, 'Limpieza'], [1, 'Empaste'], [2, 'Revisión'], [4, 'Limpieza']],
};

/** Rectángulo de una casilla en fracción del panel, con el origen abajo a la izquierda. */
export function slotRect(col: number, row: number) {
  const x = LEFT + col * COL + 10;
  const y = TOP + row * ROW + 10;
  const w = COL - 20;
  const h = ROW - 20;
  return { cx: (x + w / 2) / BOARD.w, cy: 1 - (y + h / 2) / BOARD.h, w: w / BOARD.w, h: h / BOARD.h };
}

export const boardTexture = () =>
  make(BOARD.w, BOARD.h, (c) => {
    c.fillStyle = '#F4FAF8';
    c.fillRect(0, 0, BOARD.w, BOARD.h);
    c.fillStyle = INK;
    c.font = `800 76px ${DISPLAY}`;
    c.fillText('Agenda de la semana', 56, 110);
    c.font = `600 44px ${BODY}`;
    ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].forEach((d, i) => {
      c.fillStyle = i === 3 ? BLUE : '#5B736D';
      c.fillText(d, LEFT + i * COL + 16, 212);
    });
    HOURS.forEach((h, r) => {
      c.fillStyle = '#5B736D';
      c.font = `500 38px ${BODY}`;
      c.fillText(h, 36, TOP + r * ROW + ROW / 2 + 14);
      for (let d = 0; d < 5; d++) {
        c.strokeStyle = '#CFE0DB';
        c.lineWidth = 3;
        box(c, LEFT + d * COL + 10, TOP + r * ROW + 10, COL - 20, ROW - 20, 20);
        c.stroke();
        const b = BUSY[d].find(([row]) => row === r);
        if (b) {
          c.fillStyle = '#D5E5E0';
          c.fill();
          c.fillStyle = '#3F5D55';
          c.font = `600 40px ${BODY}`;
          c.fillText(b[1], LEFT + d * COL + 36, TOP + r * ROW + ROW / 2 + 14);
        }
      }
    });
  });

const SW = 720;
const SH = Math.round((SW * (ROW - 20)) / (COL - 20));

export const freeSlotTexture = () =>
  make(SW, SH, (c) => {
    c.fillStyle = '#E0F3FE';
    c.strokeStyle = '#0EA5E9';
    c.lineWidth = 16;
    box(c, 10, 10, SW - 20, SH - 20, 44);
    c.fill();
    c.stroke();
    c.fillStyle = BLUE;
    c.font = `700 88px ${BODY}`;
    c.fillText('Libre', 60, SH / 2 + 32);
  });

export const bookedTexture = () =>
  make(SW, SH, (c) => {
    c.fillStyle = GREEN;
    box(c, 2, 2, SW - 4, SH - 4, 44);
    c.fill();
    c.fillStyle = '#fff';
    c.font = `700 84px ${BODY}`;
    c.fillText('Laura Gómez', 56, SH / 2 - 14);
    c.font = `500 68px ${BODY}`;
    c.fillText('Limpieza', 56, SH / 2 + 88);
  });

// ── Mensajes ─────────────────────────────────────────────────────────────────
function bubble(w: number, h: number, fill: string, tail: 'l' | 'r', draw: (c: CanvasRenderingContext2D) => void) {
  return make(w, h, (c) => {
    c.shadowColor = 'rgba(4,30,28,.35)';
    c.shadowBlur = 36;
    c.shadowOffsetY = 14;
    c.fillStyle = fill;
    box(c, 44, 30, w - 88, h - 96, tail === 'l' ? [64, 64, 64, 14] : [64, 64, 14, 64]);
    c.fill();
    c.shadowColor = 'transparent';
    c.fillStyle = INK;
    draw(c);
  });
}

export const ASK = { w: 1100, h: 384 };
export const askTexture = () =>
  bubble(ASK.w, ASK.h, '#D3F3DD', 'l', (c) => {
    c.font = `500 70px ${BODY}`;
    c.fillText('Hola, quiero una limpieza', 104, 150);
    c.fillText('el jueves por la tarde', 104, 246);
  });

export const REPLY = { w: 1180, h: 604 };
export const replyTexture = () =>
  bubble(REPLY.w, REPLY.h, '#FFFFFF', 'r', (c) => {
    c.font = `500 58px ${BODY}`;
    c.fillStyle = '#4B6660';
    c.fillText('Te atiende el asistente con IA', 104, 134);
    c.fillStyle = INK;
    c.font = `600 68px ${BODY}`;
    c.fillText('¿Qué horario te viene mejor?', 104, 238);
    ['15:30', '16:15', '17:00'].forEach((h, i) => {
      const x = 104 + i * 332;
      c.strokeStyle = BLUE;
      c.lineWidth = 6;
      box(c, x, 318, 306, 158, 36);
      c.stroke();
      c.fillStyle = BLUE;
      c.font = `700 72px ${BODY}`;
      c.fillText(h, x + 62, 423);
    });
  });

export const PICK = { w: 560, h: 320 };
export const pickTexture = () =>
  bubble(PICK.w, PICK.h, '#D3F3DD', 'l', (c) => {
    c.font = `700 116px ${BODY}`;
    c.textAlign = 'center';
    c.fillText('16:15', PICK.w / 2, 184);
  });

/** Pantalla de recepción: la bandeja con la conversación en marcha. */
export const screenTexture = () =>
  make(680, 400, (c) => {
    c.fillStyle = '#EAF4F1';
    c.fillRect(0, 0, 680, 400);
    c.fillStyle = GREEN;
    c.fillRect(0, 0, 680, 52);
    c.fillStyle = '#fff';
    c.font = `700 28px ${BODY}`;
    c.fillText('Bandeja', 24, 36);
    c.fillStyle = '#D6E6E1';
    for (let i = 0; i < 4; i++) {
      box(c, 18, 72 + i * 78, 190, 62, 12);
      c.fill();
    }
    const line = (x: number, y: number, w: number, color: string) => {
      c.fillStyle = color;
      box(c, x, y, w, 58, 16);
      c.fill();
    };
    line(240, 84, 270, '#fff');
    line(370, 164, 286, '#BFEACB');
    line(240, 244, 320, '#fff');
    line(470, 324, 186, '#BFEACB');
  });

// ── Materiales ───────────────────────────────────────────────────────────────
export const signTexture = () =>
  make(1400, 170, (c) => {
    c.fillStyle = '#fff';
    c.font = `800 104px ${DISPLAY}`;
    c.fillText('Tu clínica', 56, 122);
  });

/** Ruido fijo: la maqueta sale igual en cada visita. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

export const woodTexture = () =>
  make(1024, 1024, (c) => {
    for (let r = 0; r < 12; r++) {
      let x = -noise(r) * 300;
      for (let k = 0; x < 1024; k++) {
        const w = 260 + noise(r * 9 + k) * 180;
        const l = 64 + noise(r * 31 + k * 7) * 7;
        c.fillStyle = `hsl(31 38% ${l}%)`;
        c.fillRect(x, r * 85.4, w - 2, 83.5);
        x += w;
      }
    }
  });

export const pavingTexture = () =>
  make(1024, 1024, (c) => {
    c.fillStyle = '#A9B8BA';
    c.fillRect(0, 0, 1024, 1024);
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        c.fillStyle = `hsl(192 11% ${70 + noise(y * 17 + x) * 6}%)`;
        c.fillRect(x * 128 + 2, y * 128 + 2, 124, 124);
      }
  });

export const glowTexture = () =>
  make(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,.95)');
    g.addColorStop(0.25, 'rgba(255,255,255,.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
