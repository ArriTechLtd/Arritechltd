// The Urban Gaffa house: a dolls' house, open at the front, drawn in code. Units are metres.
// Everything that never moves is merged into one mesh; `update` moves the rest from a few numbers between 0 and 1.
import {
  ACESFilmicToneMapping, BufferAttribute, BufferGeometry, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, DoubleSide, ExtrudeGeometry, Group,
  HemisphereLight, IcosahedronGeometry, InstancedMesh, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  PointLight, Quaternion, QuadraticBezierCurve3, RingGeometry, Scene, ShadowMaterial, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer, BoxGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const BLUE = '#3049d3';
const { lerp, clamp } = MathUtils;
const part = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
const soft = (t: number) => t * t * (3 - 2 * t);
/** Goes a little past the end and settles. */
const spring = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2);

/** Collects coloured shapes and turns them into one mesh. */
class Pile {
  private list: BufferGeometry[] = [];
  add(geo: BufferGeometry, color: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute('uv');
    const o = new Object3D(); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.updateMatrix();
    g.applyMatrix4(o.matrix);
    const c = new Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
    g.setAttribute('color', new BufferAttribute(a, 3));
    this.list.push(g);
    return this;
  }
  /** A box with softened edges, placed by its middle. */
  box(color: string, w: number, h: number, d: number, x: number, y: number, z: number, r = 0.04, ry = 0, rz = 0) {
    const k = Math.min(r, w / 2.1, h / 2.1, d / 2.1);
    return this.add(r ? new RoundedBoxGeometry(w, h, d, 2, k) : new BoxGeometry(w, h, d), color, x, y, z, 0, ry, rz);
  }
  tube(color: string, r: number, h: number, x: number, y: number, z: number, top = r, rx = 0, rz = 0) { return this.add(new CylinderGeometry(top, r, h, 24), color, x, y, z, rx, 0, rz); }
  ball(color: string, r: number, x: number, y: number, z: number, d = 3) { return this.add(new IcosahedronGeometry(r, d), color, x, y, z); }
  get geo() { return mergeGeometries(this.list)!; }
}

export interface State {
  day: number; city: number; ask: number; quotes: number; pick: number; drive: number; drip: number; fix: number; stars: number;
  roof: number; bath: number; lights: number; floor: number; garden: number;
}

export function build(canvas: HTMLCanvasElement, small: boolean) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new Scene(), camera = new PerspectiveCamera(26, 1, 0.5, 260);
  const matte = new MeshStandardMaterial({ vertexColors: true, roughness: 0.82 }), shiny = new MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 0.55 });
  const mesh = (p: Pile, mat = matte, to: Object3D = scene) => { const m = new Mesh(p.geo, mat); m.castShadow = m.receiveShadow = true; to.add(m); return m; };
  const glow = (color: string) => new MeshBasicMaterial({ color, toneMapped: false });

  // ---- Ground: only shadows show, so the page's own colour is the floor.
  const ground = new Mesh(new PlaneGeometry(240, 240), new ShadowMaterial({ opacity: 0.3 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.34; ground.receiveShadow = true; scene.add(ground);

  // ---- The house itself
  const still = new Pile(), metal = new Pile();
  const F = 2.95, L = 5.7; // floor heights upstairs and in the loft
  still.box('#8f97b8', 25, 0.3, 9.6, 1.6, -0.17, 0.3, 0.14); // plot
  still.box('#c9cde0', 25, 0.1, 1.5, 1.6, 0, 4.3, 0.04); // pavement
  still.box('#6fa56a', 7.3, 0.12, 6.9, 9.95, 0.02, -0.7, 0.05); // lawn
  still.box('#b9bfd6', 5.4, 0.1, 7, -8.2, 0.01, -0.4, 0.04); // drive
  const room = (color: string, floor: string, x: number, y: number, h: number) => {
    still.box(color, 4.86, h, 0.08, x, y + h / 2, -2.92, 0);
    still.box(color, 0.06, h, 5.9, x < 0 ? -4.87 : 4.87, y + h / 2, 0, 0).box(color, 0.05, h, 5.9, x < 0 ? -0.1 : 0.1, y + h / 2, 0, 0);
    still.box(floor, 4.86, 0.06, 5.92, x, y + 0.02, 0, 0);
    still.box('#fff7ea', 4.8, 0.14, 0.05, x, y + 0.12, -2.86, 0);
  };
  room('#a9c2a4', '#e9dcc4', -2.46, 0, 2.75); room('#dd9270', '#8a6a55', 2.46, 0, 2.75);
  room('#a5b6c6', '#dbe4ea', -2.46, F, 2.55); room('#6b7fd6', '#c99b6d', 2.46, F, 2.55);
  // Kitchen floor tiles
  for (let i = 0; i < 8; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2) still.box('#c7704f', 0.6, 0.02, 0.64, -4.56 + i * 0.6, 0.055, -2.6 + j * 0.65, 0);
  // Brick shell
  const brick = '#b5654a', edge = BLUE;
  still.box(brick, 10.5, 5.7, 0.26, 0, 2.8, -3.1, 0).box(brick, 0.24, 5.7, 6.05, -5.05, 2.8, -0.02, 0).box(brick, 0.24, 5.7, 6.05, 5.05, 2.8, -0.02, 0);
  const wall = new Shape([[-5.42, 0], [5.42, 0], [0, 3.5]].map(([x, y]) => ({ x, y })) as never);
  still.add(new ExtrudeGeometry(wall, { depth: 0.26, bevelEnabled: false }), brick, 0, 5.62, -3.23);
  const inner = new Shape([[-5.2, 0], [5.2, 0], [0, 3.38]].map(([x, y]) => ({ x, y })) as never);
  still.add(new ExtrudeGeometry(inner, { depth: 0.06, bevelEnabled: false }), '#ecdcc0', 0, L, -2.96);
  still.box('#d5a878', 9.7, 0.06, 5.95, 0, L, 0, 0).box('#e6ddd0', 9.9, 0.2, 5.95, 0, F - 0.12, 0, 0).box('#e6ddd0', 9.9, 0.2, 5.95, 0, L - 0.12, 0, 0).box('#e6ddd0', 0.16, 5.5, 5.9, 0, 2.8, 0, 0);
  // The cut, painted Urban Gaffa blue
  still.box(edge, 10.36, 0.24, 0.1, 0, 0, 3, 0).box(edge, 10.36, 0.24, 0.1, 0, F - 0.1, 3, 0).box(edge, 10.36, 0.24, 0.1, 0, L - 0.1, 3, 0);
  for (const x of [-5.05, 5.05]) still.box(edge, 0.26, 5.76, 0.1, x, 2.85, 3, 0);
  still.box(edge, 0.18, 5.5, 0.1, 0, 2.85, 3, 0);
  // Side windows, seen from the garden and the drive
  for (const s of [-1, 1]) for (const y of [1.55, 4.3]) for (const z of [-1.5, 1.3]) still.box('#fff7ea', 0.08, 1.35, 1.15, s * 5.2, y, z, 0.03).box('#33406f', 0.08, 1.12, 0.92, s * 5.23, y, z, 0.01);
  still.box('#3a2c46', 0.62, 1.9, 0.62, -3.1, 8, -1.7, 0.03).box('#54405f', 0.76, 0.16, 0.76, -3.1, 8.95, -1.7, 0.03).tube('#d98a66', 0.15, 0.4, -3.1, 9.2, -1.7, 0.12);

  // Windows at the back of each room
  const panes = new Group(), sky = glow('#7d93ee'); scene.add(panes);
  const pane = (x: number, y: number, w: number, h: number) => {
    still.box('#fff7ea', w + 0.2, h + 0.2, 0.1, x, y, -2.84, 0.03).box('#fff7ea', w + 0.36, 0.08, 0.24, x, y - h / 2 - 0.1, -2.76, 0.03);
    const m = new Mesh(new PlaneGeometry(w, h), sky); m.position.set(x, y, -2.782); panes.add(m);
    still.box('#fff7ea', 0.05, h, 0.03, x, y, -2.77, 0).box('#fff7ea', w, 0.05, 0.03, x, y, -2.77, 0);
  };
  pane(-2.7, 1.86, 1.35, 0.95); pane(3.5, 1.6, 1.2, 1.3); pane(-3.9, F + 1.62, 0.8, 1); pane(1.4, F + 1.45, 1.3, 1.3); pane(0, L + 1.55, 0.95, 0.95);

  // ---- Kitchen
  const cup = '#2f4a78', top = '#f6efe4';
  for (const [x, w] of [[-3.95, 0.9], [-2.7, 1.5], [-1.45, 0.9]]) {
    still.box(cup, w - 0.04, 0.82, 0.82, x, 0.52, -2.44, 0.03);
    still.box('#3a5a92', w - 0.12, 0.66, 0.04, x, 0.52, -2.02, 0.02); metal.box('#d9b56b', 0.24, 0.035, 0.05, x, 0.78, -1.98, 0.01);
  }
  // Worktop with a hole for the sink
  still.box(top, 1.32, 0.09, 0.92, -3.82, 0.98, -2.42, 0.02).box(top, 1.32, 0.09, 0.92, -1.6, 0.98, -2.42, 0.02).box(top, 0.96, 0.09, 0.2, -2.7, 0.98, -2.06, 0.02).box(top, 0.96, 0.09, 0.22, -2.7, 0.98, -2.77, 0.02);
  metal.box('#aeb7c6', 0.96, 0.03, 0.56, -2.7, 0.76, -2.42, 0).box('#c6cedb', 0.03, 0.26, 0.56, -3.17, 0.89, -2.42, 0).box('#c6cedb', 0.03, 0.26, 0.56, -2.23, 0.89, -2.42, 0).box('#c6cedb', 0.96, 0.26, 0.03, -2.7, 0.89, -2.7, 0);
  metal.tube('#30343f', 0.06, 0.012, -2.7, 0.782, -2.4);
  // Tap
  metal.tube('#f1d08a', 0.075, 0.07, -2.7, 1.05, -2.7).tube('#f1d08a', 0.038, 0.42, -2.7, 1.26, -2.7);
  metal.add(new TorusGeometry(0.135, 0.036, 16, 32, Math.PI), '#f1d08a', -2.7, 1.47, -2.565, 0, Math.PI / 2, 0).tube('#f1d08a', 0.036, 0.1, -2.7, 1.42, -2.43).tube('#e2ba66', 0.05, 0.05, -2.7, 1.36, -2.43);
  metal.box('#f1d08a', 0.24, 0.04, 0.05, -2.52, 1.12, -2.7, 0.02);
  // Hob, oven, shelves, fridge
  metal.box('#20253a', 0.72, 0.02, 0.6, -1.5, 1.035, -2.42, 0.01).box('#20253a', 0.66, 0.42, 0.03, -1.45, 0.46, -1.995, 0.02);
  still.tube('#d8553f', 0.2, 0.2, -1.36, 1.15, -2.45).tube('#d8553f', 0.21, 0.03, -1.36, 1.26, -2.45).ball('#2a2140', 0.04, -1.36, 1.3, -2.45);
  still.box('#d5a878', 0.95, 0.06, 0.32, -1.35, 1.85, -2.72, 0.02).box('#d5a878', 0.95, 0.06, 0.32, -1.35, 2.25, -2.72, 0.02);
  for (const [x, y, c, h] of [[-1.7, 1.99, '#f7f1e6', 0.2], [-1.48, 1.97, '#e9b44c', 0.17], [-1.2, 2, '#4d68e8', 0.22], [-1.0, 1.96, '#f7f1e6', 0.14], [-1.62, 2.36, '#d8553f', 0.16], [-1.12, 2.38, '#8fb7a0', 0.2]] as const) still.tube(c, 0.08, h, x, y, -2.72);
  still.box('#f4f1ea', 0.52, 2, 0.8, -4.58, 1.05, -2.42, 0.07); metal.box('#c9cfda', 0.03, 0.5, 0.04, -4.38, 1.3, -1.99, 0.01);
  still.tube('#e9b44c', 0.09, 0.16, -3.7, 1.1, -2.3).ball('#5f9a60', 0.17, -3.7, 1.32, -2.3, 1);
  // Table and stools
  still.box('#d9a066', 1.5, 0.08, 0.85, -3.35, 0.82, 1.35, 0.04); for (const [x, z] of [[-3.98, 1.02], [-2.72, 1.02], [-3.98, 1.68], [-2.72, 1.68]]) still.box('#b57e49', 0.08, 0.78, 0.08, x, 0.43, z, 0.02);
  still.tube('#4d68e8', 0.2, 0.06, -3.75, 0.52, 2.15).tube('#b57e49', 0.05, 0.46, -3.75, 0.28, 2.15).tube('#4d68e8', 0.2, 0.06, -2.9, 0.52, 2.15).tube('#b57e49', 0.05, 0.46, -2.9, 0.28, 2.15);
  still.tube('#fff7ea', 0.1, 0.14, -3.1, 0.93, 1.3, 0.12).ball('#d8553f', 0.09, -3.75, 0.94, 1.32).ball('#e9b44c', 0.09, -3.6, 0.94, 1.42);

  // ---- Living room
  still.box('#2f4bb0', 2.3, 0.42, 0.95, 1.65, 0.38, -2.2, 0.12).box('#3a58c8', 2.3, 0.75, 0.28, 1.65, 0.72, -2.62, 0.12).box('#2f4bb0', 0.28, 0.62, 0.95, 0.5, 0.5, -2.2, 0.1).box('#2f4bb0', 0.28, 0.62, 0.95, 2.8, 0.5, -2.2, 0.1);
  still.box('#f0c25b', 0.5, 0.42, 0.18, 1, 0.8, -2.32, 0.09, 0.3).box('#f4e7d3', 0.5, 0.42, 0.18, 2.3, 0.8, -2.32, 0.09, -0.25);
  still.tube('#fff7ea', 0.22, 0.04, 4.35, 0.1, -2.3).tube('#2a2140', 0.022, 1.5, 4.35, 0.85, -2.3);
  still.box('#fff7ea', 0.8, 0.6, 0.05, 1.2, 1.95, -2.84, 0.02).box('#4d68e8', 0.66, 0.46, 0.03, 1.2, 1.95, -2.81, 0).box('#fff7ea', 0.5, 0.6, 0.05, 2.1, 1.95, -2.84, 0.02).box('#e9b44c', 0.36, 0.46, 0.03, 2.1, 1.95, -2.81, 0);
  still.tube('#f4e7d3', 0.2, 0.36, 4.35, 0.26, 1.9, 0.26); for (let i = 0; i < 9; i++) still.add(new SphereGeometry(0.2, 10, 8).scale(0.45, 1.7, 0.3) as BufferGeometry, i % 2 ? '#4f8a57' : '#6aa566', 4.35 + Math.cos(i * 0.7) * 0.2, 0.78 + (i % 3) * 0.12, 1.9 + Math.sin(i * 0.7) * 0.2, Math.sin(i * 0.7) * 0.6, 0, -Math.cos(i * 0.7) * 0.6);

  // ---- Bathroom
  still.box('#ffffff', 2.1, 0.62, 0.95, -1.35, F + 0.42, -2.3, 0.2).box('#dbe7ee', 1.8, 0.05, 0.68, -1.35, F + 0.73, -2.3, 0.02);
  metal.tube('#d9dee8', 0.025, 1.4, -0.5, F + 1.45, -2.75).tube('#d9dee8', 0.15, 0.03, -0.62, F + 2.1, -2.5).box('#d9dee8', 0.03, 0.03, 0.3, -0.52, F + 2.14, -2.62, 0);
  still.box('#ffffff', 0.42, 0.5, 0.24, -3.05, F + 0.78, -2.72, 0.06).tube('#ffffff', 0.17, 0.4, -3.05, F + 0.24, -2.3, 0.23).tube('#ffffff', 0.27, 0.07, -3.05, F + 0.46, -2.3);
  still.box('#d9a066', 0.85, 0.6, 0.5, -4.3, F + 0.36, -2.6, 0.03).box('#ffffff', 0.9, 0.12, 0.55, -4.3, F + 0.72, -2.58, 0.05); metal.tube('#f1d08a', 0.02, 0.2, -4.3, F + 0.88, -2.74);
  still.box('#4d68e8', 1.3, 0.03, 0.8, -1.4, F + 0.07, -1.2, 0.01).tube('#e9b44c', 0.18, 0.3, -4.5, F + 0.2, 1.6);
  metal.box('#eef1f6', 0.08, 0.9, 0.04, -4.8, F + 0.8, 0.2, 0); for (let i = 0; i < 7; i++) metal.box('#eef1f6', 0.06, 0.05, 0.9, -4.78, F + 0.4 + i * 0.14, 0.2, 0.02);

  // ---- Bedroom
  still.box('#d9a066', 2.1, 0.3, 2.5, 3.5, F + 0.24, -1.5, 0.05).box('#fff7ea', 2, 0.28, 2.36, 3.5, F + 0.5, -1.46, 0.1).box('#4058d8', 2.06, 0.16, 1.55, 3.5, F + 0.62, -1.02, 0.07).box('#b57e49', 2.2, 1.15, 0.12, 3.5, F + 0.7, -2.78, 0.05);
  still.box('#ffffff', 0.78, 0.2, 0.46, 3, F + 0.72, -2.4, 0.09).box('#ffffff', 0.78, 0.2, 0.46, 4, F + 0.72, -2.4, 0.09);
  still.box('#f4e7d3', 0.5, 0.5, 0.44, 2.1, F + 0.3, -2.6, 0.03).box('#d9a066', 0.9, 2, 0.6, 0.62, F + 1.05, 0.2, 0.04, Math.PI / 2); metal.box('#30343f', 0.04, 0.3, 0.04, 0.95, F + 1, 0.2, 0.01);
  still.box('#fff7ea', 0.26, 0.18, 0.03, 2.35, F + 0.95, -2.85, 0.02).box('#2a2140', 0.012, 0.85, 0.012, 2.4, F + 2.1, -0.4, 0);

  // ---- Loft
  for (const [x, y, z, s, c, r] of [[-2.9, 0.3, -1.6, 0.56, '#c99b6d', 0.2], [-2.3, 0.25, -1.9, 0.44, '#b98a5c', -0.3], [-2.75, 0.8, -1.65, 0.42, '#d8ae80', 0.5], [2.7, 0.3, -1.7, 0.54, '#c99b6d', -0.2]] as const) still.box(c, s, s, s, x, L + y, z, 0.02, r);
  still.box('#d8553f', 0.8, 0.5, 0.3, 2.1, L + 0.3, -2, 0.08, 0.2).box('#f4e7d3', 0.22, 0.03, 1, 0, L + 0.05, -0.4, 0).box('#f4e7d3', 0.22, 0.03, 1, 0.3, L + 0.05, -0.4, 0);
  still.tube('#e9b44c', 0.32, 0.3, 0.6, L + 0.18, -1.9);

  // ---- Garden and front
  still.box('#d9a066', 0.1, 1.5, 6.9, 13.5, 0.78, -0.7, 0.02).box('#d9a066', 7.3, 1.5, 0.1, 9.95, 0.78, -4.1, 0.02);
  for (let i = 0; i < 12; i++) still.box('#c58d55', 0.04, 1.6, 0.14, 6.55 + i * 0.6, 0.82, -4.03, 0.01);
  still.box('#5b77e8', 1.7, 1.7, 1.5, 12.2, 0.9, -3, 0.03).box('#33406f', 2, 0.12, 1.9, 12.2, 1.86, -3, 0.03, 0, 0.08).box('#fff7ea', 0.7, 1.25, 0.05, 12.1, 0.72, -2.22, 0.02);
  still.tube('#8a5a3a', 0.17, 1.9, 7.5, 0.95, -2.7, 0.12).ball('#4f8a57', 1.05, 7.5, 2.7, -2.7, 2).ball('#5f9a60', 0.75, 8.15, 2.3, -2.4, 2).ball('#6aa566', 0.7, 7, 2.35, -2.2, 2);
  for (let i = 0; i < 4; i++) still.box('#d6daea', 0.9, 0.05, 0.6, 6.8 + i * 1.25, 0.09, 0.9 + (i % 2) * 0.16, 0.04, 0.1 * (i % 2 ? 1 : -1));

  mesh(still); mesh(metal, shiny);

  // ---- Roof: slates in rows, with a gap to mend
  const RUN = 5.62, RISE = 3.62, slope = Math.atan2(RISE, RUN), LEN = Math.hypot(RUN, RISE);
  const boards = new Pile(); for (const s of [-1, 1]) boards.box('#7c5a3c', LEN, 0.1, 6.5, s * RUN / 2, 5.5 + RISE / 2 + 0.06, -0.05, 0, 0, -s * slope).box(edge, LEN, 0.2, 0.1, s * RUN / 2, 5.5 + RISE / 2 + 0.06, 3.22, 0, 0, -s * slope);
  mesh(boards);
  const rows = 13, cols = 13, slates = new InstancedMesh(new RoundedBoxGeometry(0.62, 0.06, 0.48, 1, 0.02), new MeshStandardMaterial({ roughness: 0.75 }), rows * cols * 2);
  slates.castShadow = slates.receiveShadow = true;
  const place: { p: Vector3; q: Quaternion; gap: number }[] = [], tint = ['#3d4a86', '#46549a', '#36427a', '#4c5ba6'], turn = new Object3D();
  for (const s of [-1, 1]) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const along = (r + 0.42) * (LEN / rows), z = -3.05 + (c + (r % 2) * 0.5) * 0.49, up = 0.15 + 0.03;
    const x = s * (RUN - Math.cos(slope) * along + Math.sin(slope) * up), y = 5.5 + 0.06 + Math.sin(slope) * along + Math.cos(slope) * up;
    turn.rotation.set(0, 0, -s * (slope - 0.07));
    const d = Math.hypot((r - 6.4) * 1.05, c - 7.6 + Math.sin(r * 5) * 0.7);
    place.push({ p: new Vector3(x, y, z), q: turn.quaternion.clone(), gap: s > 0 && d < 3.9 ? 0.12 + (d / 3.9) * 0.5 + ((r * 7 + c * 3) % 5) * 0.03 : 0 });
    slates.setColorAt(place.length - 1, new Color(tint[(r * 5 + c * 3 + (r * c) % 4) % 4]));
  }
  scene.add(slates);
  const cap = new Pile(); for (let i = 0; i < 9; i++) cap.tube('#2f3a72', 0.17, 0.74, 0, 9.24, -2.92 + i * 0.73, 0.17, Math.PI / 2);
  mesh(cap);

  // ---- Bathroom tiles
  const tn = 14 * 7, tiles = new InstancedMesh(new RoundedBoxGeometry(0.32, 0.32, 0.05, 1, 0.02), new MeshStandardMaterial({ roughness: 0.28 }), tn);
  tiles.receiveShadow = true;
  for (let i = 0; i < tn; i++) tiles.setColorAt(i, new Color(['#4a86d8', '#5f9be6', '#7fb4ee', '#eef6ff'][(i * 7 + Math.floor(i / 14) * 3) % 4]));
  scene.add(tiles);

  // ---- Living room floor and rug
  const bn = 11, planks = Array.from({ length: bn }, (_, i) => mesh(new Pile().box(['#d9a066', '#cf9458', '#e2ae76'][i % 3], 4.78, 0.07, 0.515, 0, 0, 0, 0.015)));
  const rug = mesh(new Pile().box('#f4e7d3', 2.8, 0.05, 1.7, 0, 0, 0, 0.02).box(BLUE, 2.4, 0.055, 1.3, 0, 0.005, 0, 0.02).box('#f4e7d3', 2, 0.06, 0.9, 0, 0.01, 0, 0.02));

  // ---- Garden that grows
  const grow: { m: Mesh; at: number }[] = [];
  const petals = ['#ff7a59', '#ffd25e', '#ffffff', '#ff9fc0', '#7d93ff'];
  for (let i = 0; i < 26; i++) {
    const far = i < 15, x = far ? 6.75 + i * 0.44 : 13.02, z = far ? -3.55 + (i % 2) * 0.35 : -1.6 + (i - 15) * 0.4, h = 0.42 + ((i * 7) % 5) * 0.09;
    const p = new Pile().tube('#4f8a57', 0.025, h, 0, h / 2, 0).ball('#5f9a60', 0.13, 0.05, 0.12, 0, 1);
    for (let k = 0; k < 5; k++) p.ball(petals[(i * 3) % 5], 0.085, Math.cos(k * 1.256) * 0.095, h + Math.sin(k * 1.256) * 0.095, 0.02, 1);
    p.ball('#8a5a3a', 0.06, 0, h, 0.07, 1);
    const m = mesh(p); m.position.set(x, 0.08, z); grow.push({ m, at: 0.35 + (i / 26) * 0.45 });
  }
  const hedges = [7.1, 8.7, 10.3, 11.9].map((x, i) => {
    const g = new Group(); g.position.set(x, 0.06, 2.4); scene.add(g);
    const wild = new Pile(); for (let k = 0; k < 11; k++) wild.ball(k % 2 ? '#4a7f45' : '#5d9450', 0.36 + (k % 3) * 0.1, -0.7 + ((k * 0.37) % 1.4), 0.4 + ((k * 5) % 7) * 0.13, -0.2 + (k % 3) * 0.2, 1);
    const neat = new Pile().box('#5f9a60', 1.5, 0.95, 0.75, 0, 0.48, 0, 0.12);
    return { wild: mesh(wild, matte, g), neat: mesh(neat, matte, g), i };
  });
  const weeds = new Pile(); for (let i = 0; i < 46; i++) weeds.add(new ConeGeometry(0.07, 0.5 + ((i * 7) % 5) * 0.12, 5), i % 2 ? '#7fae5a' : '#93b765', 7 + ((i * 1.37) % 6), 0.3, -2.6 + ((i * 0.93) % 4.4), ((i % 5) - 2) * 0.12, 0, ((i % 3) - 1) * 0.2);
  const wildLawn = mesh(weeds);

  // ---- Lamps
  const bulb = glow('#ffe2a8'), lampOff = new Color('#6d6a80'), lampOn = new Color('#fff0c4');
  const lamp = (x: number, y: number, z: number, power: number, reach: number) => { const l = new PointLight('#ffb866', power, reach, 1.6); l.position.set(x, y, z); scene.add(l); return l; };
  const kitchenLamp = lamp(-2.6, 2.3, -0.2, 0, 6), livingLamp = lamp(3.9, 1.7, -1.4, 0, 6), bathLamp = lamp(-2.6, F + 2.1, 0, 0, 5.5), bedLamp = lamp(2.4, F + 1.5, 0.1, 0, 6.5), loftLamp = lamp(0, L + 1.7, 0.4, 0, 6.5);
  const shade = (x: number, y: number, z: number, color: string, own = bulb) => {
    const g = new Group(); g.position.set(x, y, z); scene.add(g);
    const c = new Mesh(new CylinderGeometry(0.09, 0.3, 0.26, 28, 1, true), new MeshStandardMaterial({ color, side: DoubleSide, roughness: 0.6 })); g.add(c);
    const b = new Mesh(new SphereGeometry(0.1, 16, 12), own); b.position.y = -0.08; g.add(b); return g;
  };
  const wires = new Pile().box('#2a2140', 0.012, 0.6, 0.012, -2.6, 2.6, 0, 0); mesh(wires);
  shade(-2.6, 2.25, 0, '#d8553f'); shade(4.35, 1.62, -2.3, '#f4e7d3');
  const bedBulb = glow('#6d6a80'), bedShade = shade(2.4, F + 1.7, -0.4, '#f0c25b', bedBulb); void bedShade;

  // ---- Water
  const water = new MeshStandardMaterial({ color: '#8fd0ff', roughness: 0.08, metalness: 0.1, emissive: '#2c7fd6', emissiveIntensity: 0.55 });
  const dropShape = new SphereGeometry(0.042, 20, 16); { const a = dropShape.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > 0) { const k = 1 - a.getY(i) / 0.042; a.setXYZ(i, a.getX(i) * Math.sqrt(k) * 0.98, a.getY(i) * 2.1, a.getZ(i) * Math.sqrt(k) * 0.98); } dropShape.computeVertexNormals(); }
  const drops = [0, 1].map(() => { const m = new Mesh(dropShape, water); scene.add(m); return m; });
  const pool = new Mesh(new PlaneGeometry(0.9, 0.5), water); pool.rotation.x = -Math.PI / 2; pool.position.set(-2.7, 0.8, -2.42); scene.add(pool);
  const ripples = [0, 1, 2].map(() => { const m = new Mesh(new RingGeometry(0.9, 1, 40), new MeshBasicMaterial({ color: '#e8f6ff', transparent: true })); m.rotation.x = -Math.PI / 2; m.position.set(-2.7, 0.812, -2.43); scene.add(m); return m; });

  // ---- People
  function person(o: { skin: string; top: string; legs: string; hair: string; cap?: string; long?: boolean }) {
    const g = new Group(), p = new Pile();
    for (const s of [-1, 1]) p.add(new CapsuleGeometry(0.1, 0.5, 6, 14), o.legs, s * 0.115, 0.42, 0).box('#2a2140', 0.18, 0.12, 0.3, s * 0.115, 0.07, 0.05, 0.05);
    p.add(new CapsuleGeometry(0.215, 0.34, 8, 20), o.top, 0, 0.98, 0).tube(o.skin, 0.075, 0.14, 0, 1.36, 0).ball(o.skin, 0.2, 0, 1.55, 0, 4);
    p.ball('#2a2140', 0.024, -0.075, 1.56, 0.185, 1).ball('#2a2140', 0.024, 0.075, 1.56, 0.185, 1);
    p.add(new SphereGeometry(0.217, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), o.cap ?? o.hair, 0, 1.585, -0.02, -0.18);
    if (o.cap) p.box(o.cap, 0.3, 0.035, 0.2, 0, 1.63, 0.23, 0.015).ball(o.hair, 0.14, 0, 1.5, -0.1, 2);
    if (o.long) p.add(new CapsuleGeometry(0.17, 0.2, 6, 16), o.hair, 0, 1.42, -0.1);
    mesh(p, matte, g);
    const arm = (s: number) => {
      const a = new Group(); a.position.set(s * 0.26, 1.16, 0); g.add(a);
      mesh(new Pile().add(new CapsuleGeometry(0.07, 0.24, 6, 12), o.top, 0, -0.14, 0), matte, a);
      const e = new Group(); e.position.y = -0.3; a.add(e);
      mesh(new Pile().add(new CapsuleGeometry(0.058, 0.2, 6, 12), o.skin, 0, -0.13, 0).ball(o.skin, 0.075, 0, -0.28, 0, 2), matte, e);
      return { a, e };
    };
    const left = arm(-1), right = arm(1);
    scene.add(g);
    return { g, left, right };
  }
  const owner = person({ skin: '#c98a62', top: '#f0c25b', legs: '#33406f', hair: '#3a2430', long: true });
  owner.g.position.set(-1.35, 0.05, -0.9); owner.g.rotation.y = -0.35;
  owner.right.a.rotation.set(-0.75, 0, -0.15); owner.right.e.rotation.set(-1.25, 0, 0); owner.left.a.rotation.set(-0.6, 0, 0.2); owner.left.e.rotation.set(-1.3, 0, 0.35);
  const handset = mesh(new Pile().box('#151a38', 0.13, 0.25, 0.02, 0, 0, 0, 0.01), matte, owner.right.e); handset.position.set(-0.06, -0.33, 0.06); handset.rotation.x = 1.9;
  const screen = new Mesh(new PlaneGeometry(0.11, 0.22), glow('#bcd0ff')); screen.position.z = -0.0115; screen.rotation.y = Math.PI; handset.add(screen);
  const plumber = person({ skin: '#e0a57e', top: '#3a55dc', legs: '#263a9e', hair: '#5a3826', cap: '#3049d3' });
  const spanner = mesh(new Pile().box('#cfd6e2', 0.05, 0.36, 0.03, 0, 0, 0, 0.012).add(new TorusGeometry(0.07, 0.025, 10, 20, Math.PI * 1.5), '#cfd6e2', 0, 0.23, 0, 0, 0, -0.8), shiny, plumber.right.e); spanner.position.set(0, -0.32, 0.1); spanner.rotation.x = 1.25;
  const kit = mesh(new Pile().box('#d8553f', 0.62, 0.26, 0.3, 0, 0.16, 0, 0.04).box('#a83a28', 0.62, 0.06, 0.32, 0, 0.32, 0, 0.02).box('#2a2140', 0.26, 0.05, 0.06, 0, 0.42, 0, 0.02)); kit.position.set(-2.75, 0.06, -1.1); kit.rotation.y = 0.3;

  // ---- Vans
  function van(color: string, band: string) {
    const g = new Group(), p = new Pile();
    p.box(color, 2.75, 1.65, 1.6, 0.55, 1.18, 0, 0.16).box(color, 1.5, 0.85, 1.56, -1.25, 0.78, 0, 0.18).add(new RoundedBoxGeometry(1.15, 0.9, 1.5, 2, 0.16), color, -1, 1.45, 0, 0, 0, 0.0);
    p.box('#1c2550', 0.1, 0.6, 1.3, -1.56, 1.5, 0, 0.04, 0, -0.18).box('#1c2550', 0.62, 0.5, 1.54, -1.02, 1.52, 0, 0.05).box(band, 2.5, 0.42, 1.63, 0.6, 1.2, 0, 0.02);
    p.box('#1c2550', 4, 0.16, 1.5, 0, 0.4, 0, 0.05).box('#fff3c9', 0.06, 0.16, 0.28, -2, 0.85, 0.5, 0.02).box('#fff3c9', 0.06, 0.16, 0.28, -2, 0.85, -0.5, 0.02);
    mesh(p, matte, g);
    const wheels = [[-1.2, 0.72], [-1.2, -0.72], [1.2, 0.72], [1.2, -0.72]].map(([x, z]) => { const w = mesh(new Pile().tube('#1b1d2e', 0.36, 0.26, 0, 0, 0, 0.36, Math.PI / 2).tube('#cfd6e2', 0.17, 0.28, 0, 0, 0, 0.17, Math.PI / 2).box('#8b93a8', 0.28, 0.06, 0.285, 0, 0, 0, 0), matte, g); w.position.set(x, 0.36, z); return w; });
    scene.add(g);
    return { g, wheels };
  }
  const spots: [number, number, number][] = [[24, 8.6, 0], [-23, 8.6, Math.PI], [-13, -20.5, 0], [14, -20.5, Math.PI], [0.5, -20.5, 0]];
  const vans = spots.map((_, i) => van(i ? '#f4f5fb' : BLUE, i ? ['#e9b44c', '#d8553f', '#5f9a60', '#7a5bd0'][i - 1] : '#ffffff'));
  const arcs = spots.map(([x, z]) => {
    const curve = new QuadraticBezierCurve3(new Vector3(x, 2.4, z), new Vector3(x * 0.5, 15 + Math.hypot(x, z) * 0.12, z * 0.5), new Vector3(0, 9.6, 0));
    const m = new Mesh(new TubeGeometry(curve, 60, 0.13, 8), new MeshBasicMaterial({ color: '#8ea3ff', toneMapped: false, transparent: true })); scene.add(m); return m;
  });
  const rings = [0, 1, 2].map(() => { const m = new Mesh(new RingGeometry(0.955, 1, 96), new MeshBasicMaterial({ color: '#8ea3ff', transparent: true, side: DoubleSide, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.3; scene.add(m); return m; });

  // ---- The neighbourhood
  const cityAt: { x: number; z: number; s: number; r: number; d: number }[] = [];
  for (const z of [-34, -27, -14, 0, 17, 31, 38]) for (let x = -52; x <= 52; x += 8) {
    if (z === 0 && Math.abs(x - 1) < 20) continue;
    const jx = x + ((Math.abs(x * 3 + z) * 7) % 5) * 0.3; if (Math.hypot(jx, z) > 56) continue;
    cityAt.push({ x: jx, z, s: 0.86 + ((Math.abs(x + z * 3) * 13) % 7) * 0.045, r: z === -14 || z === 17 || z === 38 ? Math.PI : 0, d: Math.hypot(jx, z) / 56 });
  }
  const block = new Pile().box('#ffffff', 6, 5, 5.4, 0, 2.5, 0, 0.06), prism = new Shape([[-3.4, 0], [3.4, 0], [0, 2.7]].map(([x, y]) => ({ x, y })) as never);
  block.add(new ExtrudeGeometry(prism, { depth: 5.9, bevelEnabled: false }), '#7f8cc9', 0, 4.95, -2.95).box('#c9d0ee', 0.6, 1.4, 0.6, 1.7, 7.2, -1, 0.04).box('#5a69b0', 0.95, 1.9, 0.1, 0, 0.95, 2.72, 0.02);
  const lit = new Pile(); for (const [x, y] of [[-1.8, 1.6], [1.8, 1.6], [-1.8, 3.8], [1.8, 3.8]]) lit.box('#ffffff', 1.15, 1.1, 0.06, x, y, 2.72, 0);
  const homes = new InstancedMesh(block.geo, matte, cityAt.length), litMat = new MeshBasicMaterial({ color: '#ffd487', toneMapped: false }), windows = new InstancedMesh(lit.geo, litMat, cityAt.length);
  homes.castShadow = homes.receiveShadow = true;
  cityAt.forEach((_, i) => { homes.setColorAt(i, new Color(['#8d9be0', '#a5b0ea', '#7a89d2', '#c3a99f'][(i * 5) % 4])); windows.setColorAt(i, new Color(i % 3 ? '#ffffff' : '#5a5a7a')); });
  scene.add(homes, windows);
  const streets = new Group(); scene.add(streets);
  { const p = new Pile(); for (const z of [8.6, -20.5, 24.5]) p.box('#56619e', 118, 0.06, 5, 0, -0.28, z, 0); for (const x of [-20.5, 20.5]) p.box('#56619e', 5, 0.055, 78, x, -0.285, 2, 0); const m = mesh(p, matte, streets); m.castShadow = false; }
  const trees = new InstancedMesh(new Pile().tube('#8a5a3a', 0.16, 1.4, 0, 0.7, 0).ball('#5f9a7a', 1.1, 0, 2.2, 0, 2).geo, matte, 40), treeAt = Array.from({ length: 40 }, (_, i) => { const row = [-17.2, 5.4, 12, 21.2][i % 4]; const x = -46 + i * 2.4; return { x, z: row, on: !(row < 6 && row > 0 && Math.abs(x - 1) < 16) }; });
  trees.castShadow = true; scene.add(trees);

  // ---- Stars
  const star = new Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.47 : 1; star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } star.closePath();
  const starGeo = new ExtrudeGeometry(star, { depth: 0.22, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 3 }), gold = new MeshStandardMaterial({ color: '#ffbf2e', roughness: 0.32, metalness: 0.15, emissive: '#b96a00', emissiveIntensity: 0.35 });
  const stars = [0, 1, 2, 3, 4].map((i) => { const m = new Mesh(starGeo, gold); m.castShadow = true; const a = (i - 2) * 0.3; m.position.set(Math.sin(a) * 11, Math.cos(a) * 11 + 0.2, 1.2); m.rotation.z = -a; scene.add(m); return m; });

  // ---- Light
  const hemi = new HemisphereLight('#ffffff', '#5a6090', 1), sun = new DirectionalLight('#ffffff', 1);
  sun.castShadow = true; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035; sun.shadow.radius = 5; scene.add(hemi, sun, sun.target);
  const night = { sun: new Color('#b4bfff'), top: new Color('#8d99dc'), low: new Color('#343c6e'), sky: new Color('#4c62cf') }, noon = { sun: new Color('#fff0d8'), top: new Color('#eef3ff'), low: new Color('#b9b2c8'), sky: new Color('#d5e6ff') };

  const o = new Object3D(), m4 = new Matrix4(), one = new Vector3(), at = new Vector3(), spin = new Quaternion();
  let last = '';

  /** `t` is the clock in seconds; `s` says how far each part of the story is. */
  function update(s: State, t: number) {
    const key = JSON.stringify(s);
    // Things that move by themselves
    const beat = (t * 0.62) % 1, falling = part(beat, 0.55, 0.74);
    drops.forEach((d, i) => { d.visible = i === 0 && s.drip > 0.02; const g = part(beat, 0.05, 0.5); d.scale.setScalar(Math.max(0.001, soft(g) * 1.15) * (falling >= 1 ? 0.001 : 1)); d.position.set(-2.7, 1.315 - falling * falling * 0.5, -2.43); });
    ripples.forEach((r, i) => { const q = (beat + 1 - 0.74 - i * 0.09) % 1; r.visible = s.drip > 0.02 && q < 0.5; r.scale.setScalar(0.02 + q * 0.42); (r.material as MeshBasicMaterial).opacity = (1 - q * 2) * 0.8; });
    pool.scale.set(1, 1, 1); pool.position.y = lerp(0.778, 0.812, s.drip); pool.visible = s.drip > 0.02;
    const work = s.fix > 0.12 && s.fix < 0.62 ? 1 : 0;
    plumber.right.e.rotation.x = -0.9 + Math.sin(t * 5) * 0.16 * work;
    plumber.g.position.y = 0.05; owner.g.position.y = 0.05 + Math.sin(t * 1.6) * 0.006;
    rings.forEach((r, i) => { const q = (t * 0.32 + i / 3) % 1, on = s.ask * (1 - s.pick); r.visible = on > 0.02; r.scale.setScalar(7 + q * 40); (r.material as MeshBasicMaterial).opacity = (1 - q) * on; });
    stars.forEach((m, i) => { m.rotation.y = Math.sin(t * 1.3 + i * 0.7) * 0.16; });
    if (key === last) return;
    last = key;

    // Day and night
    const d = s.day;
    hemi.color.lerpColors(night.top, noon.top, d); hemi.groundColor.lerpColors(night.low, noon.low, d); hemi.intensity = lerp(1.05, 1.75, d);
    sun.color.lerpColors(night.sun, noon.sun, d); sun.intensity = lerp(1.5, 3.1, d); sky.color.lerpColors(night.sky, noon.sky, d);
    const wide = s.city > 0.02 ? 46 : 15, c = sun.shadow.camera;
    if (c.right !== wide) { c.left = c.bottom = -wide; c.right = c.top = wide; c.near = 1; c.far = 170; c.updateProjectionMatrix(); }
    sun.position.set(lerp(22, 17, d), lerp(40, 38, d), lerp(34, 44, d)); sun.target.position.set(wide > 20 ? 0 : 2, 2, 0);
    (ground.material as ShadowMaterial).opacity = lerp(0.42, 0.2, d);
    const dim = 1 - d * 0.82;
    kitchenLamp.intensity = 26 * dim; livingLamp.intensity = 20 * dim; bathLamp.intensity = lerp(8, 20, s.bath) * lerp(1, 0.9, d); loftLamp.intensity = 15 * dim;
    const on = s.lights <= 0.1 ? 0 : s.lights < 0.32 ? (Math.floor(s.lights * 60) % 2 ? 0.55 : 0.05) : 1;
    bedLamp.intensity = 34 * on; bedBulb.color.lerpColors(lampOff, lampOn, on);

    // Neighbourhood
    homes.visible = windows.visible = trees.visible = streets.visible = s.city > 0.01;
    if (homes.visible) {
      cityAt.forEach((h, i) => { const k = spring(part(s.city, h.d * 0.55, h.d * 0.55 + 0.4)) * (h.z > 10 ? 1 - soft(s.pick) : 1); o.position.set(h.x, -0.3, h.z); o.rotation.set(0, h.r, 0); o.scale.set(h.s, Math.max(0.001, h.s * k), h.s); if (k <= 0) o.scale.setScalar(0.0001); o.updateMatrix(); homes.setMatrixAt(i, o.matrix); windows.setMatrixAt(i, o.matrix); });
      treeAt.forEach((h, i) => { const k = h.on ? spring(part(s.city, 0.45, 0.9)) * (h.z > 0 ? 1 - soft(s.pick) : 1) : 0; o.position.set(h.x, -0.3, h.z); o.rotation.set(0, i, 0); o.scale.setScalar(Math.max(0.0001, k * (0.8 + (i % 3) * 0.15))); o.updateMatrix(); trees.setMatrixAt(i, o.matrix); });
      homes.instanceMatrix.needsUpdate = windows.instanceMatrix.needsUpdate = trees.instanceMatrix.needsUpdate = true;
      streets.scale.set(soft(part(s.city, 0.05, 0.6)) || 0.001, 1, soft(part(s.city, 0.05, 0.6)) || 0.001);
      homes.computeBoundingSphere(); windows.computeBoundingSphere(); trees.computeBoundingSphere();
    }
    vans.forEach((v, i) => {
      const [x, z, r] = spots[i], k = spring(part(s.city, 0.5 + i * 0.06, 0.72 + i * 0.06));
      v.g.rotation.y = r; v.g.position.set(x, -0.25, z); v.g.scale.setScalar(Math.max(0.0001, k * (i ? 1.35 * (1 - soft(s.pick)) : 1.35)));
      if (i === 0) {
        // The chosen van drives up and turns into the drive.
        const q = s.drive, run = soft(part(q, 0, 0.8)), into = soft(part(q, 0.74, 1));
        v.g.position.set(lerp(x, -4.6, run) - into * 3.4, lerp(-0.25, 0.08, into), z - into * 8.2); v.g.rotation.y = -into * Math.PI / 2;
        v.g.scale.setScalar(Math.max(k * lerp(1.35, 1, run), q > 0 ? lerp(1.35, 1, run) : 0.0001));
        v.wheels.forEach((w) => { w.rotation.z = run * 80; });
      }
      v.g.visible = i === 0 ? s.city > 0.01 || s.drive > 0.01 : s.city > 0.01;
    });
    arcs.forEach((m, i) => { const k = part(s.quotes, i * 0.14, i * 0.14 + 0.3), mat = m.material as MeshBasicMaterial; m.visible = k > 0 && (i ? s.pick < 1 : s.drive < 0.3); m.geometry.setDrawRange(0, Math.floor(60 * soft(k)) * 48); mat.opacity = i ? 1 - s.pick : 1 - part(s.drive, 0, 0.3); mat.color.set(i ? '#8ea3ff' : s.pick > 0.3 ? '#ffd25e' : '#8ea3ff'); });

    // The visit
    const here = s.fix > 0.02;
    plumber.g.visible = kit.visible = here;
    plumber.g.position.set(-2.05, 0.05, -1.72); plumber.g.rotation.y = lerp(Math.PI * 1.14, 0.2, soft(part(s.fix, 0.66, 0.8)));
    plumber.right.a.rotation.set(-1.05, 0, 0.1); plumber.left.a.rotation.set(lerp(-1, s.fix > 0.72 ? -2.7 : -1, part(s.fix, 0.72, 0.84)), 0, -0.15); plumber.left.e.rotation.x = -0.5;
    owner.g.visible = s.roof < 0.01; owner.g.position.set(here ? -3.95 : -1.35, 0.05, here ? -1.15 : -0.9); owner.g.rotation.y = here ? 1.15 : -0.35;
    stars.forEach((m, i) => { const k = spring(part(s.stars, i * 0.15, i * 0.15 + 0.3)); m.visible = k > 0; m.scale.setScalar(Math.max(0.0001, k)); });

    // Repairs
    place.forEach((h, i) => {
      const k = h.gap ? part(s.roof, h.gap, h.gap + 0.22) : 1, e = soft(k);
      at.copy(h.p); at.y += (1 - e) * 5; at.x += (1 - e) * 2.6; at.z += (1 - e) * 1.5; spin.setFromAxisAngle(one.set(0.4, 0.3, 1).normalize(), (1 - e) * 4).multiply(h.q);
      one.setScalar(k <= 0 ? 0.0001 : Math.min(1, k * 4)); slates.setMatrixAt(i, m4.compose(at, spin, one));
    });
    slates.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < tn; i++) {
      const cx = i % 14, cy = Math.floor(i / 14), k = part(s.bath, 0.1 + (cx / 14) * 0.38 + (cy / 7) * 0.22, 0.32 + (cx / 14) * 0.38 + (cy / 7) * 0.22), e = soft(k);
      o.position.set(-4.68 + cx * 0.34, F + 0.38 + cy * 0.34, -2.855 + (1 - e) * 2.4); o.rotation.set((1 - e) * 2.4, (1 - e) * 1.4, 0); o.scale.setScalar(k <= 0 || (cx > 0 && cx < 4 && cy > 1 && cy < 6 && cx !== 0) ? 0.0001 : 1); o.updateMatrix(); tiles.setMatrixAt(i, o.matrix);
    }
    tiles.instanceMatrix.needsUpdate = true;
    planks.forEach((m, i) => { const k = part(s.floor, 0.06 + i * 0.055, 0.26 + i * 0.055), e = soft(k); m.visible = k > 0; m.position.set(2.46 + (1 - e) * 3.4, 0.085 + (1 - e) * 1.5, -2.66 + i * 0.532); m.rotation.set(0, (1 - e) * 0.5, (1 - e) * 0.3); });
    const r = spring(part(s.floor, 0.8, 1)); rug.visible = r > 0; rug.position.set(2.2, 0.15, 0.1); rug.scale.set(Math.max(0.001, r), 1, 1);
    grow.forEach((g) => { const k = spring(part(s.garden, g.at, g.at + 0.18)); g.m.visible = k > 0; g.m.scale.setScalar(Math.max(0.0001, k * 1.25)); });
    hedges.forEach((h) => { const k = part(s.garden, 0.12 + h.i * 0.1, 0.26 + h.i * 0.1); h.wild.scale.set(1 + 0.12 * (1 - k), Math.max(0.001, 1 - soft(k)), 1); h.wild.visible = k < 1; h.neat.scale.y = Math.max(0.001, soft(k)); h.neat.visible = k > 0; });
    wildLawn.visible = s.garden < 0.4; wildLawn.scale.y = Math.max(0.001, 1 - part(s.garden, 0.05, 0.4));
    renderer.shadowMap.needsUpdate = true;
  }

  /** Where a van's price should float, for the labels drawn by the page. */
  const label = (i: number) => new Vector3(vans[i].g.position.x, 4.6, vans[i].g.position.z);
  return { renderer, scene, camera, update, label };
}
