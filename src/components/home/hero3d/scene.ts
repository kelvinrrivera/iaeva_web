import type { Group } from 'three';
import {
  ACESFilmicToneMapping, CatmullRomCurve3, Color, DirectionalLight, HemisphereLight, Mesh, MeshBasicMaterial, PCFShadowMap,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, ShadowMaterial, SRGBColorSpace, Texture, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildClinic, DOOR_X } from './clinic';
import { daylightAt, staffPresence, wrapHour } from './daylight';

export interface Frame {
  /** Avance del recorrido, de 0 a 1. */
  p: number;
  /** Hora del día. Puede pasar de 24 cuando amanece el día siguiente. */
  hour: number;
  /** Segundos, solo para el movimiento ambiental. */
  t: number;
  /** Puntero, de -1 a 1. */
  px: number;
  py: number;
  /** Nadie se desplaza: las sombras se rehacen una de cada dos veces, que es lo que más cuesta. */
  still?: boolean;
}

const WHITE = new Color('#ffffff');
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (p: number, a: number, b: number) => {
  const k = clamp((p - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const v = (x: number, y: number, z: number) => new Vector3(x, y, z);

interface View { pos: Vector3; look: Vector3; fov: number }
type Shot = View & { at: [number, number]; tall: View };

/** Tomas de cámara: posición, punto de mira y en qué tramo del recorrido se está quieto. */
const SHOTS: Shot[] = [
  { at: [0, 0.05], pos: v(13, 13.5, 25.4), look: v(0.2, 0.5, 0.75), fov: 28, tall: { pos: v(20.6, 23, 43.6), look: v(0.1, 0.2, 0.9), fov: 28 } },
  { at: [0.17, 0.27], pos: v(0.7, 2.7, 11.2), look: v(-2.75, 1.5, 3.7), fov: 28, tall: { pos: v(1.6, 3, 16.6), look: v(-3.15, 1.3, 3.7), fov: 28 } },
  { at: [0.4, 0.49], pos: v(1.5, 2.05, 2.55), look: v(-2.35, 1.5, -1.3), fov: 42, tall: { pos: v(1.1, 2.05, 2.65), look: v(-2.35, 1.35, -1.3), fov: 62 } },
  { at: [0.61, 0.74], pos: v(-0.5, 2.1, 2.45), look: v(-2.1, 1.66, -2.9), fov: 44, tall: { pos: v(-1.3, 2, 2.75), look: v(-2.2, 1.55, -2.9), fov: 66 } },
  { at: [0.93, 1], pos: v(10.3, 12.5, 26.4), look: v(0.1, 0.6, 0.7), fov: 28, tall: { pos: v(18.4, 22.6, 44.6), look: v(0.1, 0.2, 0.9), fov: 28 } },
];

export function createClinicScene(canvas: HTMLCanvasElement, opts: { light: boolean }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  let tick = 0;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  room.dispose();
  pmrem.dispose();

  const camera = new PerspectiveCamera(28, 1, 0.5, 80);
  const clinic = buildClinic();
  scene.add(clinic.root);

  const ground = new Mesh(new PlaneGeometry(60, 60), new ShadowMaterial({ opacity: 0.16, color: '#06262C' }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.62;
  ground.receiveShadow = true;
  scene.add(ground);

  const sun = new DirectionalLight('#fff', 1);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(opts.light ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
  sun.shadow.normalBias = 0.03;
  sun.shadow.bias = -0.0004;
  sun.shadow.radius = 4;
  scene.add(sun);
  const hemi = new HemisphereLight('#fff', '#C8B8A0', 1);
  scene.add(hemi);

  const askPath = new CatmullRomCurve3([v(-3.05, 2.05, 4.35), v(-2.2, 2.25, 4.5), v(-0.35, 1.75, 3.3), v(-0.9, 1.9, 1), v(-2.95, 1.75, -0.35)]);
  const pickPath = new CatmullRomCurve3([v(-0.35, 1.7, 2.7), v(0.1, 2, 0.6), v(-0.6, 2.15, -1.2), clinic.slotWorld.clone().add(v(0, 0, 0.12))]);
  const staffPath = new CatmullRomCurve3([v(-0.3, 0.02, 4.1), v(-0.3, 0.02, 2.2), v(-0.55, 0.02, -0.2), v(-0.8, 0.02, -1.6), v(-2.35, 0.02, -1.45)]);

  const pos = v(0, 0, 0);
  const look = v(0, 0, 0);
  const tmp = v(0, 0, 0);
  let tall = false;
  let w = 1;
  let h = 1;

  function place(p: number, px: number, py: number) {
    let i = 0;
    while (i < SHOTS.length - 1 && p >= SHOTS[i + 1].at[0]) i++;
    const a = SHOTS[i];
    const b = SHOTS[Math.min(i + 1, SHOTS.length - 1)];
    const k = a === b ? 0 : smooth(p, a.at[1], b.at[0]);
    const from = tall ? a.tall : a;
    const to = tall ? b.tall : b;
    pos.copy(from.pos).lerp(to.pos, k);
    look.copy(from.look).lerp(to.look, k);
    // Vistas exteriores en pantallas poco anchas (tableta): se abre el plano para no pisar el texto.
    const wide = (shot: Shot) => (tall || shot.fov !== 28 ? 1 : Math.max(1, 1.62 / camera.aspect));
    const open = wide(a) + (wide(b) - wide(a)) * k;
    const fov = (from.fov + (to.fov - from.fov) * k) * open;
    if (Math.abs(fov - camera.fov) > 0.001) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    // El encuadre respira con el puntero, sin llegar a marear.
    tmp.copy(pos).sub(look);
    const reach = tmp.length();
    camera.position.set(pos.x + px * reach * 0.035, pos.y - py * reach * 0.02, pos.z);
    camera.lookAt(look);
  }

  const face = (mesh: Mesh, scale: number, opacity: number) => {
    mesh.visible = opacity > 0.005 && scale > 0.005;
    mesh.scale.setScalar(Math.max(scale, 0.001));
    (mesh.material as MeshBasicMaterial).opacity = opacity;
    mesh.quaternion.copy(camera.quaternion);
  };

  /** Brisa: dos ondas de distinto ritmo, para que no se note que se repite. */
  const breeze = (g: Group, t: number, i: number, k: number) => {
    const gust = 0.7 + 0.3 * Math.sin(t * 0.23 + i);
    g.rotation.z = (Math.sin(t * 0.8 + i * 2) + 0.4 * Math.sin(t * 1.9 + i)) * k * gust;
    g.rotation.x = Math.cos(t * 0.6 + i) * k * 0.7 * gust;
  };

  /** La clínica trabajando: cada persona con su ritmo, solo moviendo piezas que ya existen. */
  function live(t: number, inside: number, p: number) {
    const { life } = clinic;
    const here = smooth(inside, 0.55, 1);
    life.people.forEach((g) => {
      g.visible = here > 0.01;
      g.scale.setScalar(Math.max(0.001, here));
    });
    // En el mostrador, salvo cuando la cámara está dentro: taparía la agenda.
    const visit = smooth(inside, 0.96, 1) * (1 - smooth(p, 0.25, 0.33) * (1 - smooth(p, 0.86, 0.92)));
    life.guest.g.visible = visit > 0.01;
    life.guest.g.scale.setScalar(Math.max(0.001, visit));
    // Recepción: ratos tecleando y ratos hablando con quien está en el mostrador.
    const talk = visit * smooth(Math.sin(t * 0.42), -0.25, 0.25);
    const typing = (1 - talk) * (inside > 0.999 ? 1 : 0);
    life.host.head.rotation.set(0.16 * (1 - talk) + talk * Math.sin(t * 2.3) * 0.05, 0.75 * talk, 0);
    life.staffArms.forEach((a, i) => {
      a.rotation.x = -0.95 - typing * (0.12 + Math.sin(t * 11 + i * 2.1) * 0.06) - (i === 1 ? talk * (0.15 + Math.sin(t * 1.9) * 0.16) : 0);
      a.rotation.z = i ? 0.12 : -0.12;
    });
    if (here < 0.01) return;

    // Cuando la recepción escucha, quien habla es el paciente.
    const asks = 1 - talk;
    life.guest.g.rotation.x = 0.03 + Math.sin(t * 0.7) * 0.015;
    life.guest.g.rotation.z = Math.sin(t * 0.5 + 1) * 0.02;
    life.guest.head.rotation.set(Math.sin(t * 2.6) * 0.05 * asks + talk * Math.max(0, Math.sin(t * 1.3)) * 0.12, Math.sin(t * 0.6) * 0.1, 0);
    life.guestArm.rotation.x = -0.3 - asks * (0.55 + Math.sin(t * 2.1) * 0.22);

    life.sitterHead.rotation.set(0.32 + Math.sin(t * 0.5) * 0.05, 0.12 + 0.55 * smooth(Math.sin(t * 0.31 + 2), 0.8, 0.95), 0);
    life.sitterArm.rotation.x = -1.15 + Math.sin(t * 0.9) * 0.03;

    // Consulta: el trabajo fino, con pausas en las que se incorpora.
    const rest = smooth(Math.sin(t * 0.37 + 0.6), 0.72, 0.92);
    life.torso.scale.z = 1 + Math.sin(t * 1.5) * 0.025;
    life.lyingHead.rotation.y = Math.sin(t * 0.45) * 0.08;
    life.medic.g.rotation.x = 0.24 * (1 - rest) + Math.sin(t * 0.8) * 0.012;
    life.medic.head.rotation.set(0.38 - 0.35 * rest, Math.sin(t * 0.9) * 0.08, 0);
    life.medicArms.forEach((a, i) => {
      a.rotation.x = -1.2 + rest * 0.35 + Math.sin(t * (i ? 3.4 : 1.7) + i) * 0.05 * (1 - rest);
      a.rotation.z = (i ? 0.28 : -0.28) * -1 + Math.sin(t * 2.7) * 0.03 * (1 - rest);
    });
  }

  function render({ p, hour, t, px, py, still }: Frame) {
    const d = daylightAt(hour);
    const hh = wrapHour(hour);
    place(p, px, py);

    // Sol de este a oeste; de noche, una luna fija. El cambio ocurre con la luz casi apagada.
    const day = hh > 6.4 && hh < 19.6;
    const a = ((hh - 6) / 13.8) * Math.PI;
    if (day) sun.position.set(-Math.cos(a) * 11, 5.5 + Math.sin(a) * 7.5, 7.5);
    else sun.position.set(-6, 11, 7);
    sun.color.set(d.sun);
    sun.intensity = d.sunPower;
    hemi.color.set(d.top).lerp(WHITE, 0.45);
    hemi.intensity = d.ambient * 1.15;
    scene.environmentIntensity = d.ambient * 0.42;
    const moon = smooth(d.lamps, 0.86, 1);
    (ground.material as ShadowMaterial).opacity = 0.12 * Math.min(1, (d.sunPower / 3) ** 2) * (1 - moon) + 0.26 * moon;

    // Dentro: con la clínica cerrada solo quedan encendidas la agenda, la pantalla y una luz de cortesía.
    const inside = staffPresence(hour);
    const L = d.lamps;
    clinic.lights.waiting.intensity = L * (3 + inside * 9);
    clinic.lights.clinic.intensity = L * (1 + inside * 7);
    clinic.lights.street.intensity = L * 7;
    clinic.shadeMat.emissiveIntensity = L * 1.6;
    clinic.lampMat.emissiveIntensity = L * inside * 1.5;
    clinic.sign.emissiveIntensity = L * 0.75;
    clinic.glows.lamps.forEach((g, i) => { g.material.opacity = L * (i === 3 ? 0.7 : 0.25 + inside * 0.3); });

    // El trabajo del asistente se nota en la pantalla y en la agenda.
    const got = smooth(p, 0.38, 0.42);
    const pulse = got * (1 - smooth(p, 0.72, 0.78));
    const beat = 0.5 + 0.5 * Math.sin(t * 3.2);
    clinic.screen.emissiveIntensity = 0.75 + pulse * beat * 0.3;
    clinic.glows.screen.material.opacity = 0.05 + L * 0.12 + pulse * 0.16 * beat;
    clinic.boardMat.emissiveIntensity = 0.12 + L * 0.5;
    clinic.lights.board.intensity = L * 3.4 + pulse * 1.2;
    clinic.phoneGlass.emissiveIntensity = 1.4 + smooth(p, 0.08, 0.16) * 1.2;
    clinic.lights.phone.intensity = L * 0.35 * (1 - smooth(p, 0.79, 0.84));
    clinic.glows.phone.material.opacity = (0.25 + 0.35 * beat) * (0.35 + 0.65 * L);

    // Mensaje del paciente: sale del móvil y cruza la puerta hasta recepción.
    const born = Math.max(smooth(p, 0.09, 0.15), 0);
    const fly = smooth(p, 0.27, 0.41);
    askPath.getPoint(fly, clinic.ask.position);
    clinic.ask.position.y += Math.sin(t * 1.5) * 0.025;
    face(clinic.ask, born * (1 - 0.62 * smooth(p, 0.35, 0.415)), born * (1 - smooth(p, 0.395, 0.42)));

    const said = smooth(p, 0.42, 0.455);
    clinic.reply.position.set(tall ? -1.85 : -2.05, 2.02 + (1 - said) * -0.35 + Math.sin(t * 1.5) * 0.02, -0.35);
    face(clinic.reply, (0.6 + 0.4 * said) * (tall ? 0.86 : 1), said * (1 - smooth(p, 0.515, 0.55)));

    // Agenda: se iluminan los tres horarios libres y el elegido se convierte en cita.
    clinic.free.forEach((s, i) => {
      const on = smooth(p, 0.55 + i * 0.018, 0.59 + i * 0.018);
      const off = i === 1 ? 1 - smooth(p, 0.715, 0.73) : 1 - smooth(p, 0.77, 0.81);
      (s.material as MeshBasicMaterial).opacity = on * off * (0.86 + 0.14 * beat);
      s.visible = on * off > 0.005;
    });
    const go = smooth(p, 0.6, 0.71);
    pickPath.getPoint(go, clinic.pick.position);
    face(clinic.pick, 1 - 0.35 * go, smooth(p, 0.595, 0.62) * (1 - smooth(p, 0.7, 0.72)));
    const land = smooth(p, 0.7, 0.735);
    clinic.booked.visible = land > 0.005;
    (clinic.booked.material as MeshBasicMaterial).opacity = land;
    clinic.booked.scale.setScalar(1 + (1 - land) * 0.5 + Math.sin(land * Math.PI) * 0.08);

    // Recepción entra al abrir y sale al cerrar.
    clinic.staff.visible = inside > 0.02;
    staffPath.getPoint(inside, clinic.staff.position);
    clinic.staff.position.y += Math.abs(Math.sin(inside * 26)) * 0.035 * (inside < 1 ? 1 : 0);
    if (inside < 0.999) {
      staffPath.getTangent(Math.min(inside, 0.98), tmp);
      const out = hh > 14 ? Math.PI : 0;
      clinic.staff.rotation.y = Math.atan2(tmp.x, tmp.z) + out;
    } else clinic.staff.rotation.y = 0.35;
    live(t, inside, p);
    clinic.staff.scale.setScalar(smooth(inside, 0.02, 0.12));

    const passing = inside > 0.02 && inside < 0.9 ? 1 : 0;
    const entering = smooth(p, 0.29, 0.34) * (1 - smooth(p, 0.66, 0.72));
    const walking = passing * smooth(inside, 0.02, 0.2) * (1 - smooth(inside, 0.65, 0.9));
    clinic.door.position.x = DOOR_X + 1.18 * Math.max(entering, walking);

    // El paciente se va con la cita hecha cuando pasa la noche.
    const gone = smooth(p, 0.79, 0.84);
    clinic.patient.scale.setScalar(Math.max(0.001, 1 - gone));
    clinic.patient.visible = gone < 0.99;
    clinic.glows.phone.material.opacity *= 1 - gone;

    clinic.trees.forEach((g, i) => { breeze(g, t, i, 0.03); });
    clinic.life.plants.forEach((g, i) => breeze(g, t * 1.1, i + 4, 0.022));
    clinic.life.pendants.forEach((g, i) => breeze(g, t, i + 8, 0.018));
    renderer.shadowMap.needsUpdate = !still || tick++ % 2 === 0;
    renderer.render(scene, camera);
  }

  function resize(width: number, height: number, dpr: number) {
    w = width;
    h = height;
    tall = w / h < 0.95 || (w < 1024 && w / h < 1.15);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // La maqueta deja sitio al texto: a la derecha en escritorio, abajo en móvil.
    if (tall) camera.setViewOffset(w, h, 0, -h * 0.21, w, h);
    else camera.setViewOffset(w, h, -w * 0.205, -h * 0.03, w, h);
    camera.updateProjectionMatrix();
  }

  function dispose() {
    scene.traverse((o) => {
      const mesh = o as Mesh;
      mesh.geometry?.dispose();
      const mats = mesh.material ? (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) : [];
      mats.forEach((mat) => {
        Object.values(mat).forEach((x) => (x as Texture)?.isTexture && (x as Texture).dispose());
        mat.dispose();
      });
    });
    env.dispose();
    renderer.dispose();
  }

  return { render, resize, dispose, info: renderer.info };
}
export type ClinicScene = ReturnType<typeof createClinicScene>;
