import {
  AdditiveBlending, BoxGeometry, CapsuleGeometry, Color, CylinderGeometry, DoubleSide, Group, IcosahedronGeometry,
  InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, PointLight, SphereGeometry,
  Sprite, SpriteMaterial, Texture, TorusGeometry, Vector2, Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as T from './textures';

/** Posición de la puerta cerrada. */
export const DOOR_X = -0.9;

/** Maqueta de la clínica, en metros. La fachada mira a +z; la pared de la agenda está al fondo. */
export function buildClinic() {
  const root = new Group();
  const m = {
    wall: std('#F7FAFA', 0.9),
    trim: std('#FFFFFF', 0.7),
    green: std('#03623F', 0.55),
    greenSoft: std('#7FB7A0', 0.8),
    blue: std('#5FB6DD', 0.75),
    fabric: std('#E8EFEE', 0.95),
    oak: std('#C99F6E', 0.6),
    metal: std('#C7D2D6', 0.35, 0.6),
    dark: std('#23383B', 0.5),
    leaf: std('#4E9A76', 0.95),
    leaf2: std('#6DB38A', 0.95),
    skin: std('#D9A27E', 0.8),
    skin2: std('#A8714F', 0.8),
    scrubs: std('#2E8C99', 0.8),
    coral: std('#DB7259', 0.8),
    plum: std('#8577BD', 0.85),
    brown: std('#7A4B2E', 0.8),
    coat: std('#F2B544', 0.8),
    plinth: std('#DCE8EA', 0.85),
    road: std('#8FA1A6', 0.95),
  };
  const glass = new MeshStandardMaterial({ color: '#CFEBF5', transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.1, side: DoubleSide, depthWrite: false });
  const add = <O extends Object3D>(o: O, x = 0, y = 0, z = 0, parent: Object3D = root) => {
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  };
  const rbox = (w: number, h: number, d: number, mat: MeshStandardMaterial, r = 0.04) =>
    shade(new Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mat));
  const cyl = (r1: number, r2: number, h: number, mat: MeshStandardMaterial, seg = 40) => shade(new Mesh(new CylinderGeometry(r1, r2, h, seg), mat));

  // ── Base, acera y calle ──
  add(rbox(13.4, 0.5, 11.4, m.plinth, 0.22), 0, -0.37, 0.9);
  const paving = T.pavingTexture();
  repeat(paving, 3, 2.4);
  const pave = add(new Mesh(new PlaneGeometry(12.9, 8.9), new MeshStandardMaterial({ map: paving, roughness: 0.95 })), 0, -0.115, -0.1);
  flat(pave);
  const road = add(new Mesh(new PlaneGeometry(12.9, 1.75), m.road), 0, -0.114, 5.45);
  flat(road);
  add(rbox(12.9, 0.12, 0.16, m.trim, 0.03), 0, -0.1, 4.5);
  for (let i = 0; i < 6; i++) flat(add(new Mesh(new PlaneGeometry(0.34, 1.45), m.trim), 0.1 + i * 0.62, -0.108, 5.45));

  // ── Suelo y paredes ──
  const wood = T.woodTexture();
  repeat(wood, 2.2, 1.5);
  const slab = add(new Mesh(new BoxGeometry(9.2, 0.14, 6.2), [m.trim, m.trim, new MeshStandardMaterial({ map: wood, roughness: 0.7 }), m.trim, m.trim, m.trim]), 0, -0.05, 0);
  slab.receiveShadow = true;
  add(rbox(9.36, 3, 0.18, m.wall, 0.03), 0, 1.5, -3.09);
  add(rbox(0.18, 3, 6.2, m.wall, 0.03), -4.6, 1.5, 0);
  add(rbox(0.18, 0.85, 6.2, m.wall, 0.03), 4.6, 0.42, 0);
  // Zócalo verde al fondo de la sala de tratamiento.
  add(rbox(2.9, 1.15, 0.04, m.greenSoft, 0.01), 3.05, 0.6, -2.98);

  // ── Fachada de cristal con puerta abierta ──
  const front = 3.02;
  add(rbox(9.36, 0.5, 0.26, m.green, 0.05), 0, 2.78, front);
  const sign = add(new Mesh(new PlaneGeometry(3.3, 0.4), new MeshStandardMaterial({ map: T.signTexture(), transparent: true, roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0 })), -2.75, 2.78, front + 0.135);
  (sign.material as MeshStandardMaterial).emissiveMap = (sign.material as MeshStandardMaterial).map;
  [-4.55, -2.6, -0.95, 0.35, 2.45, 4.55].forEach((x) => add(rbox(0.09, 2.56, 0.12, m.green, 0.02), x, 1.27, front));
  [[-3.575, 1.86], [-1.775, 1.56], [1.4, 2.01], [3.5, 2.01]].forEach(([x, w]) => {
    add(new Mesh(new PlaneGeometry(w, 2.4), glass), x, 1.33, front);
    add(rbox(w, 0.12, 0.12, m.green, 0.02), x, 0.07, front);
  });
  // Corredera: se aparta cuando entra el mensaje o cuando pasa alguien.
  const door = add(new Group(), DOOR_X, 0, front - 0.1);
  add(new Mesh(new PlaneGeometry(1.15, 2.3), glass), 0.6, 1.2, 0, door);
  add(rbox(0.05, 2.36, 0.05, m.green, 0.01), 0.02, 1.2, 0, door);
  add(rbox(0.05, 2.36, 0.05, m.green, 0.01), 1.19, 1.2, 0, door);
  add(rbox(1.2, 0.05, 0.05, m.green, 0.01), 0.6, 2.37, 0, door);
  add(rbox(1.2, 0.05, 0.05, m.green, 0.01), 0.6, 0.04, 0, door);
  add(rbox(0.04, 0.5, 0.08, m.trim, 0.015), 0.14, 1.15, 0.05, door);
  flat(add(new Mesh(new PlaneGeometry(1.15, 0.7), m.dark), -0.3, 0.026, 2.45));

  // ── Recepción ──
  const desk = add(new Group(), -2.45, 0.02, -0.75);
  add(rbox(2.7, 0.98, 0.62, m.trim, 0.1), 0, 0.5, 0, desk);
  // Los listones, en una sola pieza: 33 dibujos menos por imagen.
  const slats = add(shade(new InstancedMesh(new CylinderGeometry(0.032, 0.032, 0.84, 10), m.greenSoft, 33)), 0, 0.48, 0.32, desk);
  for (let i = 0; i < 33; i++) slats.setMatrixAt(i, new Matrix4().makeTranslation(-1.24 + i * 0.0775, 0, 0));
  add(rbox(2.86, 0.07, 0.78, m.oak, 0.03), 0, 1.03, 0, desk);
  const screen = new MeshStandardMaterial({ color: '#1B2E33', emissive: '#ffffff', emissiveMap: T.screenTexture(), emissiveIntensity: 0.8, roughness: 0.3 });
  const monitor = add(new Group(), -0.5, 1.07, -0.02, desk);
  add(rbox(0.3, 0.03, 0.2, m.metal, 0.012), 0, 0.02, 0, monitor);
  add(cyl(0.02, 0.02, 0.2, m.metal, 12), 0, 0.12, 0, monitor);
  add(rbox(0.74, 0.46, 0.04, m.dark, 0.02), 0, 0.42, 0, monitor);
  add(new Mesh(new PlaneGeometry(0.68, 0.4), screen), 0, 0.42, 0.024, monitor);
  monitor.rotation.y = 0.35;
  add(cyl(0.07, 0.055, 0.13, m.trim, 24), -1.2, 1.13, 0.05, desk);
  for (let i = 0; i < 5; i++) {
    const s = add(shade(new Mesh(new SphereGeometry(0.075, 14, 10), i % 2 ? m.leaf : m.leaf2)), -1.2 + Math.cos(i * 1.26) * 0.07, 1.27 + (i % 2) * 0.05, 0.05 + Math.sin(i * 1.26) * 0.07, desk);
    s.scale.y = 1.3;
  }

  // ── Agenda en la pared ──
  const W = 3.5;
  const HH = (W * T.BOARD.h) / T.BOARD.w;
  const board = add(new Group(), -2.35, 1.72, -2.97);
  add(rbox(W + 0.14, HH + 0.14, 0.07, m.green, 0.03), 0, 0, 0, board);
  const boardMat = new MeshStandardMaterial({ color: '#ffffff', map: T.boardTexture(), emissive: '#ffffff', emissiveIntensity: 0.3, roughness: 0.6 });
  boardMat.emissiveMap = boardMat.map;
  add(new Mesh(new PlaneGeometry(W, HH), boardMat), 0, 0, 0.038, board);
  const slotMesh = (row: number, map: Texture, z: number) => {
    const r = T.slotRect(3, row);
    const mat = new MeshBasicMaterial({ map, transparent: true, toneMapped: false });
    return add(new Mesh(new PlaneGeometry(r.w * W, r.h * HH), mat), (r.cx - 0.5) * W, (r.cy - 0.5) * HH, z, board);
  };
  const freeTex = T.freeSlotTexture();
  const free = [1, 2, 3].map((r) => slotMesh(r, freeTex, 0.045));
  const booked = slotMesh(2, T.bookedTexture(), 0.06);

  // ── Sala de espera ──
  const rug = add(cyl(1.25, 1.25, 0.03, m.blue, 64), 2.75, 0.035, 1.25);
  rug.scale.z = 0.82;
  const sofa = add(new Group(), 4.02, 0.02, 1.25);
  add(rbox(0.78, 0.3, 2, m.fabric, 0.09), 0, 0.3, 0, sofa);
  add(rbox(0.24, 0.62, 2, m.fabric, 0.1), 0.3, 0.55, 0, sofa);
  [-0.93, 0.93].forEach((z) => add(rbox(0.78, 0.42, 0.2, m.fabric, 0.08), 0, 0.42, z, sofa));
  add(rbox(0.16, 0.34, 0.36, m.coat, 0.07), 0.12, 0.6, -0.5, sofa).rotation.z = -0.25;
  [[1.45, 0.75, 0.5], [1.5, 1.95, -0.45]].forEach(([x, z, ry]) => {
    const ch = add(new Group(), x, 0.02, z);
    ch.rotation.y = ry;
    add(rbox(0.6, 0.16, 0.6, m.greenSoft, 0.07), 0, 0.4, 0, ch);
    add(rbox(0.14, 0.55, 0.6, m.greenSoft, 0.06), -0.26, 0.64, 0, ch);
    [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([a, b]) => add(cyl(0.018, 0.014, 0.34, m.oak, 10), a, 0.17, b, ch));
  });
  add(cyl(0.42, 0.42, 0.045, m.oak, 48), 2.75, 0.4, 1.25);
  add(cyl(0.05, 0.05, 0.36, m.oak, 16), 2.75, 0.2, 1.25);
  add(cyl(0.2, 0.22, 0.03, m.oak, 32), 2.75, 0.06, 1.25);
  add(rbox(0.26, 0.02, 0.19, m.blue, 0.008), 2.68, 0.435, 1.3).rotation.y = 0.4;

  // ── Sala de tratamiento ──
  add(rbox(0.1, 2.5, 2.7, m.wall, 0.03), 1.6, 1.25, -1.7);
  const dental = add(new Group(), 3.05, 0.02, -1.65);
  dental.rotation.y = -0.5;
  add(cyl(0.32, 0.38, 0.08, m.metal), 0, 0.05, 0, dental);
  add(cyl(0.1, 0.12, 0.4, m.metal), 0, 0.27, 0, dental);
  add(rbox(0.6, 0.15, 0.72, m.blue, 0.07), 0, 0.53, 0.05, dental);
  const legs = add(rbox(0.5, 0.12, 0.85, m.blue, 0.055), 0, 0.49, 0.76, dental);
  legs.rotation.x = 0.14;
  const back = add(rbox(0.56, 0.14, 0.95, m.blue, 0.065), 0, 0.78, -0.62, dental);
  back.rotation.x = 0.6;
  add(rbox(0.3, 0.12, 0.26, m.trim, 0.05), 0, 1.09, -1.06, dental).rotation.x = 0.6;
  add(cyl(0.03, 0.03, 1.9, m.metal, 14), 0.62, 0.95, -0.3, dental);
  const arm = add(cyl(0.022, 0.022, 0.72, m.metal, 12), 0.33, 1.9, -0.3, dental);
  arm.rotation.z = Math.PI / 2;
  const lampMat = new MeshStandardMaterial({ color: '#fff', emissive: '#FFF3DC', emissiveIntensity: 0 });
  add(shade(new Mesh(new CapsuleGeometry(0.08, 0.2, 8, 16), m.trim)), 0, 1.82, -0.3, dental).rotation.z = Math.PI / 2;
  const lens = add(new Mesh(new CylinderGeometry(0.09, 0.09, 0.02, 24), lampMat), 0, 1.735, -0.3, dental);
  lens.castShadow = false;
  add(rbox(0.5, 0.05, 0.34, m.trim, 0.02), -0.62, 0.95, 0.3, dental);
  add(rbox(2.5, 0.8, 0.46, m.trim, 0.04), 3.1, 0.42, -2.72);
  add(rbox(2.56, 0.05, 0.5, m.oak, 0.02), 3.1, 0.85, -2.71);
  [2.27, 3.1, 3.93].forEach((x) => add(rbox(0.3, 0.025, 0.03, m.metal, 0.01), x, 0.68, -2.47));
  add(cyl(0.05, 0.05, 0.2, m.greenSoft, 20), 2.3, 0.97, -2.72);
  add(cyl(0.05, 0.05, 0.15, m.blue, 20), 2.45, 0.95, -2.68);

  // ── Lámparas colgantes ──
  const shadeMat = new MeshStandardMaterial({ color: '#FFF6E6', emissive: '#FFD9A0', emissiveIntensity: 0, roughness: 0.6 });
  const pendants = [[2.75, 0.45], [2.75, 1.25], [2.75, 2.05]].map(([x, z], i) => {
    const y = 2.15 + (i % 2) * 0.22;
    const g = add(new Group(), x, 2.96, z);
    add(cyl(0.006, 0.006, 3 - y, m.dark, 6), 0, (y - 3) / 2, 0, g).castShadow = false;
    add(new Mesh(new SphereGeometry(0.15, 28, 20), shadeMat), 0, y - 2.96, 0, g);
    return g;
  });
  add(rbox(0.035, 0.035, 6.1, m.dark, 0.012), 2.75, 2.97, 0);

  // ── Plantas y árboles ──
  const plants: Group[] = [];
  const plant = (x: number, z: number, s: number) => {
    const pot = add(new Group(), x, 0.02, z);
    pot.scale.setScalar(s);
    add(cyl(0.2, 0.15, 0.36, m.trim, 28), 0, 0.18, 0, pot);
    const g = add(new Group(), 0, 0, 0, pot);
    plants.push(g);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4;
      const leaf = add(shade(new Mesh(new SphereGeometry(0.16, 14, 10), i % 2 ? m.leaf : m.leaf2)), Math.cos(a) * 0.17, 0.62 + (i % 3) * 0.2, Math.sin(a) * 0.17, g);
      leaf.scale.set(0.42, 1.55, 0.75);
      leaf.rotation.set(Math.sin(a) * 0.5, -a, -Math.cos(a) * 0.5);
    }
  };
  plant(-4.2, 2.5, 1.1);
  plant(4.15, -0.35, 1);
  plant(1.2, -2.6, 0.95);
  const trees: Group[] = [];
  const tree = (x: number, z: number, s: number) => {
    flat(add(new Mesh(new PlaneGeometry(0.95, 0.95), m.leaf), x, -0.108, z));
    add(cyl(0.05 * s, 0.09 * s, 1.5 * s, m.oak, 14), x, 0.62 * s, z);
    const top = add(new Group(), x, 1.3 * s, z);
    top.scale.setScalar(s);
    [[0, 0.65, 0, 0.62], [0.36, 0.35, 0.16, 0.42], [-0.36, 0.42, 0.1, 0.44], [0.08, 0.35, -0.36, 0.42], [-0.05, 1.12, 0.05, 0.4]].forEach(([a, b, c, r], i) =>
      add(shade(new Mesh(new IcosahedronGeometry(r, 3), i % 2 ? m.leaf2 : m.leaf)), a, b, c, top));
    trees.push(top);
  };
  tree(5.75, 3.6, 1.15);
  tree(-5.75, -1.6, 1.3);
  tree(5.8, -2.3, 1);

  // ── Farola, banco ──
  const lampPost = add(new Group(), -4.95, -0.1, 4.05);
  add(cyl(0.09, 0.12, 0.1, m.dark, 20), 0, 0.05, 0, lampPost);
  add(cyl(0.032, 0.045, 3.1, m.dark, 14), 0, 1.6, 0, lampPost);
  const crook = add(shade(new Mesh(new TorusGeometry(0.38, 0.03, 10, 24, Math.PI), m.dark)), 0.38, 3.14, 0, lampPost);
  crook.castShadow = true;
  add(cyl(0.06, 0.2, 0.16, m.dark, 28), 0.76, 3.1, 0, lampPost);
  add(new Mesh(new SphereGeometry(0.1, 20, 14), shadeMat), 0.76, 3, 0, lampPost);
  add(rbox(1.35, 0.06, 0.4, m.oak, 0.025), 2.9, 0.33, 3.85);
  add(rbox(1.35, 0.3, 0.05, m.oak, 0.02), 2.9, 0.62, 3.67);
  [2.4, 3.4].forEach((x) => add(rbox(0.05, 0.42, 0.36, m.dark, 0.015), x, 0.1, 3.85));

  // ── Personas de maqueta ──
  const BODY = [[0, 0], [0.2, 0], [0.215, 0.05], [0.2, 0.5], [0.225, 0.88], [0.19, 1.12], [0.09, 1.25], [0, 1.27]].map(([x, y]) => new Vector2(x, y));
  const bodyGeo = new LatheGeometry(BODY, 36);
  const skullGeo = new SphereGeometry(0.165, 32, 24);
  const hairGeo = new SphereGeometry(0.178, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const limb = (mat: MeshStandardMaterial, len: number) => shade(new Mesh(new CapsuleGeometry(0.05, len, 6, 14), mat));
  /** Cabeza con su pelo; gira sobre el cuello. */
  const skull = (hair: MeshStandardMaterial, skin: MeshStandardMaterial) => {
    const head = new Group();
    add(shade(new Mesh(skullGeo, skin)), 0, 0.13, 0, head);
    add(shade(new Mesh(hairGeo, hair)), 0, 0.15, -0.015, head).rotation.x = -0.42;
    return head;
  };
  /** Brazo que cuelga del hombro: con `rotation.x` negativo se levanta hacia delante. */
  const armAt = (mat: MeshStandardMaterial, side: number, y: number, parent: Object3D, len = 0.34) => {
    const pivot = add(new Group(), 0.21 * side, y, 0.04, parent);
    add(limb(mat, len), 0, -len / 2, 0, pivot);
    return pivot;
  };
  const person = (body: MeshStandardMaterial, hair: MeshStandardMaterial, skin = m.skin) => {
    const g = new Group();
    // Primero el rumbo y luego la inclinación: así «inclinarse» es siempre hacia delante.
    g.rotation.order = 'YXZ';
    add(shade(new Mesh(bodyGeo, body)), 0, 0, 0, g);
    const head = add(skull(hair, skin), 0, 1.3, 0, g);
    return { g, head };
  };
  const patient = add(person(m.coat, m.dark).g, -3.75, -0.1, 4.0);
  patient.rotation.y = 0.55;
  const pArm = add(limb(m.coat, 0.3), 0.17, 1.0, 0.18, patient);
  pArm.rotation.set(1.15, 0, -0.25);
  const phone = add(rbox(0.1, 0.19, 0.02, m.dark, 0.008), 0.1, 1.16, 0.36, patient);
  phone.rotation.x = -0.5;
  const phoneGlass = new MeshStandardMaterial({ color: '#0B2A33', emissive: '#B8F5D0', emissiveIntensity: 1.6 });
  add(new Mesh(new PlaneGeometry(0.085, 0.17), phoneGlass), 0, 0, -0.012, phone).rotation.y = Math.PI;

  const host = person(m.green, m.brown);
  const staff = add(host.g, 0, 0.02, 0);
  const staffArms = [-1, 1].map((s) => armAt(m.green, s, 1.08, staff));

  // ── Vida dentro de la clínica: solo cuando está abierta ──
  // Quien espera turno en el mostrador.
  const guest = person(m.coral, m.dark, m.skin2);
  add(guest.g, -0.72, 0.02, -0.95).rotation.y = -Math.PI / 2 - 0.25;
  const guestArm = armAt(m.coral, 1, 1.08, guest.g);
  armAt(m.coral, -1, 1.08, guest.g).rotation.x = -0.15;

  // Alguien sentado, con el móvil.
  const sitter = add(new Group(), 1.5, 0.5, 1.95);
  sitter.rotation.y = Math.PI / 2 - 0.45;
  add(shade(new Mesh(bodyGeo, m.plum)), 0, 0, -0.03, sitter).scale.y = 0.56;
  const sitterHead = add(skull(m.brown, m.skin), 0, 0.73, -0.03, sitter);
  [-1, 1].forEach((s) => {
    add(limb(m.dark, 0.3), 0.1 * s, 0.05, 0.22, sitter).rotation.x = Math.PI / 2;
    add(limb(m.dark, 0.3), 0.1 * s, -0.2, 0.42, sitter);
  });
  const sitterArm = armAt(m.plum, 1, 0.6, sitter, 0.26);
  sitterArm.rotation.set(-1.15, 0, -0.35);
  add(rbox(0.09, 0.17, 0.02, m.dark, 0.008), 0, -0.33, 0.04, sitterArm).rotation.x = 0.9;

  // En el sillón: tumbado sobre el respaldo, con babero.
  const lying = add(new Group(), 0, 0, 0, dental);
  const chest = add(new Group(), 0, 0.78, -0.62, lying);
  chest.rotation.x = 0.6;
  const torso = add(shade(new Mesh(new CapsuleGeometry(0.18, 0.42, 8, 24), m.coral)), 0, 0.17, 0.08, chest);
  torso.rotation.x = Math.PI / 2;
  add(rbox(0.26, 0.02, 0.3, m.trim, 0.01), 0, 0.35, -0.02, chest);
  const lyingHead = add(new Group(), 0, 0.2, -0.5, chest);
  add(shade(new Mesh(skullGeo, m.skin)), 0, 0, 0, lyingHead).scale.setScalar(0.92);
  add(shade(new Mesh(hairGeo, m.brown)), 0, -0.02, -0.02, lyingHead).rotation.x = -Math.PI / 2 - 0.35;
  [-1, 1].forEach((s) => {
    add(limb(m.coral, 0.42), 0.23 * s, 0.14, 0.1, chest).rotation.x = Math.PI / 2;
    const leg = add(shade(new Mesh(new CapsuleGeometry(0.075, 0.95, 6, 14), m.dark)), 0.11 * s, 0.63, 0.52, lying);
    leg.rotation.x = Math.PI / 2 + 0.1;
    add(rbox(0.11, 0.2, 0.09, m.trim, 0.035), 0.11 * s, 0.63, 1.12, lying);
  });

  // Quien trata: uniforme, mascarilla e instrumento.
  const medic = person(m.scrubs, m.dark, m.skin2);
  add(medic.g, -0.62, 0, -0.42, dental).rotation.y = Math.PI / 2 + 0.45;
  add(shade(new Mesh(new SphereGeometry(0.168, 24, 14, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.32), m.trim)), 0, 0.125, 0.012, medic.head);
  const medicArms = [-1, 1].map((s) => armAt(m.scrubs, s, 1.1, medic.g));
  add(cyl(0.012, 0.007, 0.16, m.metal, 8), 0, -0.42, 0.05, medicArms[1]).rotation.x = 0.7;

  const life = {
    host, staffArms, guest, guestArm, sitter, sitterHead, sitterArm, lying, torso, lyingHead, medic, medicArms, pendants, plants,
    /** Todo lo que solo está cuando la clínica abre. */
    people: [sitter, lying, medic.g],
  };

  // ── Luces y halos ──
  const lights = {
    waiting: add(new PointLight('#FFD3A0', 0, 7, 1.7), 2.8, 2, 1.1),
    clinic: add(new PointLight('#FFF0DC', 0, 5, 1.7), 3, 2.1, -1.2),
    board: add(new PointLight('#BFEFFF', 0, 6, 1.6), -2.1, 1.9, -1.6),
    street: add(new PointLight('#FFD9A8', 0, 6, 1.6), -4.1, 2.75, 4.35),
    phone: add(new PointLight('#B8F5D0', 0, 1.6, 1.6), -3.55, 1.2, 4.42),
  };
  const glowTex = T.glowTexture();
  const glow = (color: string, size: number, x: number, y: number, z: number) => {
    const s = new Sprite(new SpriteMaterial({ map: glowTex, color, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0 }));
    s.scale.setScalar(size);
    return add(s, x, y, z);
  };
  const glows = {
    lamps: [glow('#FFC98A', 1.4, 2.75, 2.15, 0.45), glow('#FFC98A', 1.4, 2.75, 2.37, 1.25), glow('#FFC98A', 1.4, 2.75, 2.15, 2.05), glow('#FFCF96', 2.4, -4.19, 2.9, 4.05)],
    phone: glow('#A5F3C5', 0.9, -3.45, 1.08, 4.3),
    screen: glow('#8BE0FF', 1.7, -2.95, 1.5, -0.85),
  };

  // ── Mensajes ──
  const message = (map: Texture, size: { w: number; h: number }, width: number) => {
    const mesh = new Mesh(new PlaneGeometry(width, (width * size.h) / size.w), new MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false }));
    mesh.renderOrder = 10;
    return add(mesh);
  };
  const ask = message(T.askTexture(), T.ASK, 1.9);
  const reply = message(T.replyTexture(), T.REPLY, 2);
  const pick = message(T.pickTexture(), T.PICK, 0.8);

  const slotWorld = new Vector3();
  root.updateMatrixWorld(true);
  booked.getWorldPosition(slotWorld);

  return { root, door, trees, patient, staff, life, phoneGlass, screen, boardMat, shadeMat, lampMat, sign: sign.material as MeshStandardMaterial, free, booked, slotWorld, ask, reply, pick, lights, glows };
}

function std(color: string, roughness: number, metalness = 0) {
  return new MeshStandardMaterial({ color: new Color(color), roughness, metalness });
}
function shade<M extends Mesh>(mesh: M): M {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function flat(mesh: Mesh) {
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
}
function repeat(t: Texture, x: number, y: number) {
  t.wrapS = t.wrapT = 1000; // RepeatWrapping
  t.repeat.set(x, y);
}
