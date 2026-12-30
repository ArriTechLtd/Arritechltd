import {
  ACESFilmicToneMapping, Color, CubicBezierCurve3, DoubleSide, Group, LineCurve3, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, SphereGeometry, TubeGeometry, Vector3, WebGLRenderer, type Curve,
} from 'three';

/** The Arri logo as polished metal. */
export function makeGem(canvas: HTMLCanvasElement, calm: boolean) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  // Soft lights that the metal reflects.
  const room = new Scene();
  room.background = new Color('#4a2c30');
  const light = (colour: string, power: number, x: number, y: number, z: number, w: number, h: number) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(colour).multiplyScalar(power), side: DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  light('#fff9f3', 9, 0, 6, 3, 7, 2);
  light('#ffd9bd', 5, -6, 1, 2, 2, 7);
  light('#ffffff', 7, 5, 2, 5, 1.4, 6);
  light('#ffa670', 4, 3, -6, 1, 8, 2);
  light('#c29fff', 1.6, 6, -1, -4, 4, 4);
  light('#fff0e0', 3, -3, -1, 6, 1, 5);

  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(room, 0.03).texture;
  const metal = new MeshStandardMaterial({ color: '#f5ebe4', metalness: 1, roughness: 0.17 });
  const logo = new Group();
  const R = 0.078;
  const at = (x: number, y: number) => new Vector3((x - 1138) / 1000, -(y - 380) / 1000, 0);
  const tube = (c: Curve<Vector3>) => logo.add(new Mesh(new TubeGeometry(c, 60, R, 36, false), metal));
  const end = (p: Vector3) => {
    const m = new Mesh(new SphereGeometry(R, 36, 24), metal);
    m.position.copy(p);
    logo.add(m);
  };
  const line = (a: Vector3, b: Vector3) => { tube(new LineCurve3(a, b)); end(a); end(b); };
  line(at(78, 682), at(425, 77));
  line(at(425, 77), at(768, 682));
  for (const x of [1076, 1601]) {
    line(at(x, 682), at(x, 400));
    tube(new CubicBezierCurve3(at(x, 400), at(x, 222), at(x + 150, 79), at(x + 332, 79)));
    end(at(x + 332, 79));
  }
  line(at(2199, 80), at(2199, 682));
  scene.add(logo);

  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  return {
    size() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = Math.max(3.1, 2.75 / (0.536 * camera.aspect));
      camera.updateProjectionMatrix();
    },
    draw(now: number, p: number) {
      const s = calm ? 0 : now / 1000;
      logo.rotation.set(0.12 + Math.sin(s * 0.5) * 0.1, -1.25 + 2 * p + Math.sin(s * 0.45) * 0.16, 0.16 - 0.26 * p);
      logo.position.y = Math.sin(s * 0.8) * 0.03;
      renderer.render(scene, camera);
    },
  };
}
