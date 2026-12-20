import * as THREE from "three";

/** 0..1 for how far `p` has travelled from `from` to `to`, eased at both ends. */
const span = (p: number, from: number, to: number) =>
  THREE.MathUtils.smoothstep(THREE.MathUtils.clamp((p - from) / (to - from), 0, 1), 0, 1);
const mix = THREE.MathUtils.lerp;

// Where things stand, along x: ship, quay crane, truck, cold store.
const SHIP_X = -14;
const DECK_Y = 4.25;
const LIFT_Y = 6.2;
const BED_Y = 1.15;
const PICK_X = -4.5;
const CHECK_X = 3;
const DOCK_X = 11;

/** The camera at each moment: progress, position, point looked at. */
const shots: readonly [number, THREE.Vector3, THREE.Vector3][] = [
  [0, new THREE.Vector3(6, 14, 34), new THREE.Vector3(-13, 3, -3)],
  [0.16, new THREE.Vector3(1, 11, 27), new THREE.Vector3(-11, 3, 0)],
  [0.34, new THREE.Vector3(3, 9, 21), new THREE.Vector3(-7, 4.5, 0)],
  [0.56, new THREE.Vector3(10, 5.5, 14), new THREE.Vector3(3.4, 2, 0)],
  [0.7, new THREE.Vector3(13, 8, 20), new THREE.Vector3(12.5, 2, 0)],
  [0.85, new THREE.Vector3(14, 8, 16), new THREE.Vector3(17, 2, 0)],
  [1, new THREE.Vector3(10, 12, 27), new THREE.Vector3(13, 3, 0)],
];

/** White words on a coloured board, or a ruled sheet of paper, drawn on a canvas. */
function canvasTexture(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * A ship docks, a crane lifts one container onto a truck, the truck backs up to a cold store and
 * the cartons go onto its racks. One number drives it all: call `render(progress, seconds)`.
 */
export function createContainerScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x071a45, 45, 90);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
  scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x0a1430, 1.8));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(8, 16, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 26, bottom: -26, near: 1, far: 70 });
  scene.add(sun);

  const textures: THREE.Texture[] = [];
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const wheelShape = new THREE.CylinderGeometry(0.45, 0.45, 0.3, 20);
  const paints = new Map<number, THREE.MeshStandardMaterial>();
  const paint = (color: number) => {
    let material = paints.get(color);
    if (!material) paints.set(color, (material = new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.2 })));
    return material;
  };
  const box = (parent: THREE.Object3D, color: number | THREE.Material, size: number[], at: number[]) => {
    const mesh = new THREE.Mesh(unit, typeof color === "number" ? paint(color) : color);
    mesh.scale.set(size[0], size[1], size[2]);
    mesh.position.set(at[0], at[1], at[2]);
    parent.add(mesh);
    return mesh;
  };
  const group = (parent: THREE.Object3D = scene) => {
    const g = new THREE.Group();
    parent.add(g);
    return g;
  };

  // Sea on one side of the quay edge, land on the other.
  const sea = new THREE.PlaneGeometry(50, 90, 30, 50);
  const water = new THREE.Mesh(sea, new THREE.MeshStandardMaterial({ color: 0x0d4a9e, roughness: 0.35, metalness: 0.4, flatShading: true }));
  water.rotation.x = -Math.PI / 2;
  water.position.set(-35, -0.35, 0);
  scene.add(water);
  box(scene, 0x1b2a4d, [60, 0.6, 90], [20, -0.32, 0]);
  box(scene, 0xd8b23c, [0.3, 0.05, 90], [-9.7, 0.01, 0]);
  for (let x = -6; x < 12; x += 2.2) box(scene, 0x8fa0c4, [1.1, 0.02, 0.12], [x, 0.01, 2.4]);

  // The ship: a pointed hull, a bridge at the stern and containers already on deck.
  const ship = group();
  const outline = new THREE.Shape();
  outline.moveTo(-3.6, -10);
  outline.lineTo(3.6, -10);
  outline.lineTo(3.6, 8);
  outline.lineTo(0, 13.5);
  outline.lineTo(-3.6, 8);
  outline.closePath();
  const hullShape = new THREE.ExtrudeGeometry(outline, { depth: 1.9, bevelEnabled: false });
  hullShape.rotateX(Math.PI / 2);
  const hull = new THREE.Mesh(hullShape, paint(0x243352));
  hull.position.y = 1.6;
  ship.add(hull);
  box(ship, 0xb8432f, [7.3, 0.35, 17.9], [0, 0.1, -1]);
  box(ship, 0xe8edf7, [6, 3.2, 2.4], [0, 3.2, -8.4]);
  box(ship, 0x14213d, [6.05, 0.5, 2.45], [0, 4.2, -8.4]);
  box(ship, 0xb8432f, [1, 1.6, 1], [0, 5.6, -8.8]);
  const cargo = [0x2f6fd6, 0x558928, 0x8fa0c4, 0xc7742f, 0x023ca3];
  for (let row = 0; row < 6; row++) {
    const z = -5.6 + row * 2.65;
    // The row under our container is one high; the others are stacked two high.
    for (let level = 0; level < (row === 2 || z > 5 ? 1 : 2); level++) {
      box(ship, cargo[(row + level * 2) % cargo.length], [6, 2.55, 2.4], [0, 1.6 + 1.3 + level * 2.6, z]);
    }
  }
  const rowZ = -5.6 + 2 * 2.65;

  // The quay crane: four legs, a boom reaching over the ship, a trolley, cables and a spreader.
  const crane = group();
  const CRANE = 0xe0a526;
  for (const x of [-9.2, 1.2]) {
    for (const z of [-3.6, 3.6]) box(crane, CRANE, [0.5, 10, 0.5], [x, 5, z]);
    box(crane, CRANE, [0.5, 0.5, 7.7], [x, 9.8, 0]);
  }
  for (const z of [-3.6, 3.6]) box(crane, CRANE, [20, 0.45, 0.45], [-7.8, 10.1, z]);
  const trolley = box(crane, 0x14213d, [1.4, 0.5, 7.6], [PICK_X, 10.4, 0]);
  const cables = [-2.2, 2.2].map((dx) => ({ dx, mesh: box(crane, 0xcfd8ea, [0.06, 1, 0.06], [0, 0, 0]) }));
  const spreader = box(crane, 0x14213d, [6.1, 0.22, 2.5], [0, 0, 0]);

  // The truck reverses to the dock, so its cab is at the far end from the container doors.
  const truck = group();
  box(truck, 0x2b3752, [6.6, 0.3, 2.2], [0, 0.95, 0]);
  box(truck, 0xe8edf7, [1.6, 2, 2.3], [-4.15, 1.75, 0]);
  box(truck, 0x14213d, [0.1, 0.8, 2], [-4.98, 2.2, 0]);
  for (const x of [-4.2, -2.4, 1.3, 2.6]) {
    for (const z of [-1.1, 1.1]) {
      const wheel = new THREE.Mesh(wheelShape, paint(0x0b0f1a));
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(x, 0.45, z);
      truck.add(wheel);
    }
  }

  // Our container, origin at its base: corrugated sides and two hinged doors at the +x end.
  const container = group();
  box(container, 0x023ca3, [6, 0.16, 2.4], [0, 0.08, 0]);
  box(container, 0x0b4fc4, [6, 0.12, 2.4], [0, 2.52, 0]);
  box(container, 0x0b4fc4, [0.12, 2.3, 2.4], [-2.94, 1.3, 0]);
  for (const z of [-1.15, 1.15]) {
    box(container, 0x0b4fc4, [6, 2.3, 0.1], [0, 1.3, z]);
    for (let i = 0; i <= 14; i++) box(container, 0x023ca3, [0.12, 2.3, 0.08], [-2.8 + i * 0.4, 1.3, z * 1.06]);
    box(container, 0x6fa83a, [2.4, 0.5, 0.02], [-0.8, 1.55, z * 1.11]);
  }
  const doors = [-1, 1].map((side) => {
    const hinge = group(container);
    hinge.position.set(3, 1.3, side * 1.18);
    box(hinge, 0x0b4fc4, [0.09, 2.34, 1.17], [0, 0, -side * 0.59]);
    box(hinge, 0x9fb0d0, [0.05, 2.1, 0.05], [0.07, 0, -side * 0.85]);
    return { hinge, side };
  });

  // The cold store: insulated walls, a dock door, glass towards the viewer, racks and coolers.
  const store = group();
  const wall = 0xe8edf7;
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.12, depthWrite: false });
  box(store, 0x8fa0c4, [8.4, 0.25, 7], [19.2, 0.12, 0]);
  box(store, wall, [8.4, 5, 0.3], [19.2, 2.6, -3.5]);
  box(store, wall, [0.3, 5, 7], [23.3, 2.6, 0]);
  for (const z of [-2.55, 2.55]) box(store, wall, [0.3, 3.2, 1.9], [15.1, 1.7, z]);
  box(store, wall, [0.3, 1.8, 7], [15.1, 4.2, 0]);
  box(store, glass, [8.2, 4.8, 0.08], [19.2, 2.6, 3.5]);
  for (const x of [15.1, 19.2, 23.3]) box(store, wall, [0.2, 5, 0.2], [x, 2.6, 3.5]);
  box(store, 0x023ca3, [8.6, 0.3, 7.3], [19.2, 5.25, 0]);
  for (const x of [17, 20.8]) {
    box(store, 0xcfd8ea, [2.4, 0.9, 1.8], [x, 5.85, -1.4]);
    box(store, 0x14213d, [0.9, 0.06, 0.9], [x, 6.33, -1.4]);
  }
  const signTexture = canvasTexture(768, 128, (g) => {
    g.fillStyle = "#023ca3";
    g.fillRect(0, 0, 768, 128);
    g.fillStyle = "#ffffff";
    g.font = "700 68px system-ui, sans-serif";
    g.textAlign = "center";
    g.fillText("COLD STORAGE", 384, 88);
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1), new THREE.MeshBasicMaterial({ map: signTexture }));
  sign.position.set(19.2, 4.55, 3.68);
  store.add(sign);
  const rackX = [17.2, 18.7, 20.2, 21.7];
  for (const x of rackX) {
    for (const z of [-2.6, -0.2]) box(store, 0x3b6fd4, [0.1, 3.4, 0.1], [x - 0.6, 1.95, z]);
    for (const y of [0.3, 1.45, 2.6]) box(store, 0x3b6fd4, [1.3, 0.08, 2.5], [x, y, -1.4]);
  }

  // Yard furniture: bollards on the quay edge and lamp posts along the road.
  const lamp = new THREE.MeshBasicMaterial({ color: 0xffe9a8 });
  for (let z = -18; z <= 18; z += 3) box(scene, 0xd8b23c, [0.35, 0.5, 0.35], [-9.2, 0.25, z]);
  for (const x of [-2, 7, 14, 26]) {
    box(scene, 0x45557d, [0.14, 5, 0.14], [x, 2.5, -7]);
    box(scene, lamp, [0.7, 0.16, 0.3], [x, 5, -6.8]);
  }

  // The customs checkpoint: a booth, its sign, a barrier and an officer who inspects the load.
  const booth = group();
  box(booth, 0xe8edf7, [3, 2.6, 2], [4.2, 1.3, -4.6]);
  box(booth, 0x14213d, [2.2, 0.9, 0.06], [4.2, 1.75, -3.58]);
  box(booth, 0x558928, [3.4, 0.22, 2.4], [4.2, 2.72, -4.6]);
  const board = (text: string, color: string, size: [number, number]) => {
    const texture = canvasTexture(512, 128, (g) => {
      g.fillStyle = color;
      g.fillRect(0, 0, 512, 128);
      g.fillStyle = "#ffffff";
      g.font = "700 72px system-ui, sans-serif";
      g.textAlign = "center";
      g.fillText(text, 256, 90);
    });
    textures.push(texture);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    return new THREE.Mesh(new THREE.PlaneGeometry(...size), material);
  };
  const customsSign = board("CUSTOMS", "#023ca3", [3, 0.75]);
  customsSign.position.set(4.2, 3.25, -3.55);
  booth.add(customsSign);
  const cleared = board("\u2713 CLEARED", "#558928", [3.6, 0.9]);
  scene.add(cleared);

  box(scene, 0x45557d, [0.35, 1.2, 0.35], [7.6, 0.6, -2.6]);
  const barrier = group();
  barrier.position.set(7.6, 1.15, -2.6);
  for (let i = 0; i < 8; i++) box(barrier, i % 2 ? 0xffffff : 0xd0402c, [0.16, 0.16, 0.66], [0, 0, 0.33 + i * 0.66]);

  const officer = group();
  officer.position.set(5.4, 0, 2.7);
  officer.rotation.y = -2.6;
  officer.scale.setScalar(1.3);
  for (const x of [-0.14, 0.14]) box(officer, 0x14213d, [0.2, 0.75, 0.24], [x, 0.38, 0]);
  box(officer, 0xf2f5fb, [0.6, 0.66, 0.34], [0, 1.08, 0]);
  box(officer, 0x14213d, [0.62, 0.09, 0.36], [0, 0.78, 0]);
  box(officer, 0x023ca3, [0.09, 0.4, 0.02], [0, 1.14, 0.18]);
  box(officer, 0xf2b807, [0.1, 0.1, 0.02], [-0.18, 1.26, 0.18]);
  for (const x of [-0.24, 0.24]) box(officer, 0x14213d, [0.16, 0.06, 0.2], [x, 1.43, 0]);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), paint(0xc98d63));
  head.position.set(0, 1.64, 0);
  officer.add(head);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.21, 0.13, 24), paint(0x14213d));
  cap.position.set(0, 1.82, 0);
  officer.add(cap);
  box(officer, 0x14213d, [0.3, 0.04, 0.18], [0, 1.77, 0.2]);
  box(officer, 0xf2b807, [0.08, 0.06, 0.02], [0, 1.83, 0.22]);
  box(officer, 0xf2f5fb, [0.15, 0.62, 0.18], [-0.39, 1.07, 0]);
  // The right arm lifts a scanner towards the container.
  const arm = group(officer);
  arm.position.set(0.39, 1.36, 0);
  box(arm, 0xf2f5fb, [0.15, 0.6, 0.18], [0, -0.3, 0]);
  box(arm, 0x14213d, [0.24, 0.1, 0.34], [0, -0.64, 0.06]);

  const beamPaint = new THREE.MeshBasicMaterial({ color: 0x8dff6a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 2.7), beamPaint);
  scene.add(beam);

  // The dock: a yellow door frame, a canopy and a cool light inside the store.
  for (const z of [-1.7, 1.7]) box(scene, 0xd8b23c, [0.2, 3.3, 0.18], [14.92, 1.75, z]);
  box(scene, 0xd8b23c, [0.2, 0.18, 3.6], [14.92, 3.38, 0]);
  box(scene, 0x023ca3, [1.3, 0.14, 4.4], [14.5, 3.75, 0]);
  const chill = new THREE.PointLight(0x9fd0ff, 0, 14, 1.4);
  chill.position.set(19.5, 4, 0.5);
  scene.add(chill);

  // Ship fittings and truck lights.
  box(ship, 0x14213d, [0.12, 3, 0.12], [0, 3.1, 9]);
  for (const x of [-3.5, 3.5]) {
    box(ship, 0xcfd8ea, [0.06, 0.06, 17], [x, 2.2, -1]);
    for (let z = -9.5; z <= 7.5; z += 1.7) box(ship, 0xcfd8ea, [0.06, 0.6, 0.06], [x, 1.9, z]);
  }
  for (const z of [-0.8, 0.8]) box(truck, lamp, [0.06, 0.2, 0.34], [-4.98, 1.1, z]);
  box(truck, 0x023ca3, [1.66, 0.22, 2.36], [-4.15, 1.3, 0]);

  // Cartons ride in the container, then take their places on the racks.
  const cartons = Array.from({ length: 36 }, (_, i) => {
    const carton = group();
    box(carton, 0xc99a62, [0.72, 0.6, 0.66], [0, 0, 0]);
    box(carton, 0x6fa83a, [0.73, 0.15, 0.67], [0, 0.05, 0]);
    const column = i % 3;
    const depth = Math.floor(i / 3) % 4;
    const level = Math.floor(i / 12);
    const slot = i % 12;
    return {
      carton,
      inside: new THREE.Vector3(2.2 - depth * 0.85, 0.48 + level * 0.64, -0.72 + column * 0.72),
      rack: new THREE.Vector3(rackX[slot % 4], 0.65 + Math.floor(i / 12) * 1.15, -2.2 + Math.floor(slot / 4) * 0.8),
      // Those nearest the doors, and on top, come out first.
      start: 0.745 + (depth * 9 + (2 - level) * 3 + column) * 0.0022,
    };
  });

  // Cold air drifting inside the store.
  const flakes = new Float32Array(260 * 3);
  for (let i = 0; i < 260; i++) {
    flakes.set([15.5 + Math.random() * 7.4, Math.random() * 4.6 + 0.3, -3.2 + Math.random() * 6.4], i * 3);
  }
  const snowShape = new THREE.BufferGeometry();
  snowShape.setAttribute("position", new THREE.BufferAttribute(flakes, 3));
  const snowPaint = new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0 });
  const snow = new THREE.Points(snowShape, snowPaint);
  scene.add(snow);

  const paper = canvasTexture(512, 680, (g) => {
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, 512, 680);
    g.fillStyle = "#023ca3";
    g.fillRect(0, 0, 512, 110);
    g.fillStyle = "#ffffff";
    g.font = "700 46px system-ui, sans-serif";
    g.fillText("Sale Bill", 40, 72);
    g.fillStyle = "#cbd5e1";
    for (let row = 0; row < 8; row++) {
      g.fillRect(40, 170 + row * 48, 250 - (row % 3) * 40, 14);
      g.fillRect(370, 170 + row * 48, 100, 14);
    }
    g.fillStyle = "#558928";
    g.fillRect(40, 580, 432, 56);
  });
  const billPaint = new THREE.MeshBasicMaterial({ map: paper, transparent: true, opacity: 0, side: THREE.DoubleSide, fog: false });
  const bill = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), billPaint);
  scene.add(bill);

  scene.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh || mesh === water) return;
    const material = mesh.material as THREE.Material;
    if (material.transparent || material instanceof THREE.MeshBasicMaterial) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  });

  // The object Pomario helps with at each step, for the marker drawn over the canvas.
  const anchors = [
    () => new THREE.Vector3(SHIP_X, 6.2, ship.position.z - 6),
    () => container.position.clone().add(new THREE.Vector3(0, 2.8, 0)),
    () => new THREE.Vector3(5.4, 2.7, 2.7),
    () => new THREE.Vector3(19.2, 6.2, 2),
    () => new THREE.Vector3(19.4, 3.6, -1),
    () => bill.position.clone().add(new THREE.Vector3(0, 2.2, 0)),
  ];
  const marker = new THREE.Vector3();
  const look = new THREE.Vector3();
  const eye = new THREE.Vector3();
  const seaAt = sea.getAttribute("position") as THREE.BufferAttribute;
  let aspect = 1;

  const aim = (p: number) => {
    let i = 0;
    while (i < shots.length - 2 && p > shots[i + 1][0]) i++;
    const [from, to] = [shots[i], shots[i + 1]];
    const t = span(p, from[0], to[0]);
    eye.lerpVectors(from[1], to[1], t);
    look.lerpVectors(from[2], to[2], t);
    // Narrow screens stand further back so the scene still fits.
    eye.sub(look).multiplyScalar(Math.max(1, 1.05 / aspect)).add(look);
    camera.position.copy(eye);
    camera.lookAt(look);
  };

  return {
    resize(width: number, height: number) {
      aspect = width / Math.max(height, 1);
      renderer.setSize(width, height, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    },

    render(p: number, seconds: number) {
      for (let i = 0; i < seaAt.count; i++) {
        seaAt.setZ(i, Math.sin(seaAt.getX(i) * 0.8 + seconds * 1.6) * 0.09 + Math.cos(seaAt.getY(i) * 0.7 + seconds) * 0.09);
      }
      seaAt.needsUpdate = true;

      // 1. The ship sails in along the quay, then leaves the frame's attention.
      const docked = span(p, 0, 0.17);
      ship.position.set(SHIP_X, Math.sin(seconds * 1.2) * 0.05, -30 * (1 - docked));

      // 2. The crane: go to the container, lower, lift, carry across, set down.
      const over = span(p, 0.14, 0.2);
      const hooked = span(p, 0.2, 0.24);
      const raised = span(p, 0.25, 0.3);
      const across = span(p, 0.3, 0.38);
      const lowered = span(p, 0.38, 0.44);
      const released = span(p, 0.45, 0.5);
      const trolleyX = mix(mix(PICK_X, SHIP_X, over), PICK_X, across);

      // 3. The truck backs up to the customs barrier, is checked, then drives on to the cold store.
      const toCheck = span(p, 0.48, 0.55);
      const inspect = span(p, 0.53, 0.56);
      const lift = span(p, 0.585, 0.615);
      const toStore = span(p, 0.615, 0.69);
      const truckX = mix(mix(PICK_X, CHECK_X, toCheck), DOCK_X, toStore);
      truck.position.set(truckX, 0, 0);
      arm.rotation.x = -1.5 * inspect * (1 - lift);
      barrier.rotation.x = -1.4 * lift * (1 - span(p, 0.7, 0.73));
      beamPaint.opacity = inspect * (1 - lift) * 0.7;
      beam.position.set(CHECK_X + Math.sin(seconds * 2.4) * 2.8, 2.45, 1.36);
      (cleared.material as THREE.Material).opacity = lift * (1 - span(p, 0.66, 0.69));
      cleared.position.set(truckX, mix(3.4, 4.3, lift), 1.3);

      const height = mix(mix(DECK_Y, LIFT_Y, raised), BED_Y, lowered);
      if (p < 0.25) container.position.set(SHIP_X, DECK_Y + ship.position.y, rowZ + ship.position.z);
      else if (p < 0.45) container.position.set(trolleyX, height, mix(rowZ, 0, across));
      else container.position.set(truckX, BED_Y, 0);

      const hookZ = mix(mix(0, rowZ, over), 0, across);
      const resting = p < 0.45 ? mix(8.2, height + 2.7, Math.max(hooked, p >= 0.25 ? 1 : 0)) : mix(BED_Y + 2.7, 8.6, released);
      trolley.position.x = trolleyX;
      spreader.position.set(trolleyX, resting, hookZ);
      for (const cable of cables) {
        const length = 10.2 - resting;
        cable.mesh.scale.y = length;
        cable.mesh.position.set(trolleyX + cable.dx, resting + length / 2, hookZ);
      }

      // 4. Doors swing fully back and the cartons move onto the racks.
      const open = span(p, 0.7, 0.745);
      for (const { hinge, side } of doors) hinge.rotation.y = side * open * 2.6;
      for (const c of cartons) {
        const t = span(p, c.start, c.start + 0.075);
        const from = c.inside.clone().add(container.position);
        c.carton.position.lerpVectors(from, c.rack, t);
        c.carton.position.y += Math.sin(t * Math.PI) * 0.5;
        // Cartons stay hidden while the container is closed, so none poke through the walls.
        c.carton.visible = p > 0.7;
      }
      snowPaint.opacity = span(p, 0.76, 0.86);
      chill.intensity = span(p, 0.72, 0.84) * 14;
      snow.position.y = -((seconds * 0.15) % 0.3);

      // 5. The bill rises out of the store.
      const billed = span(p, 0.9, 0.97);
      billPaint.opacity = billed;
      bill.position.set(13.2, mix(3, 8.4, billed), 3);

      aim(p);
      bill.lookAt(camera.position);
      cleared.lookAt(camera.position);
      renderer.render(scene, camera);
    },

    /** Where the current step's object is on screen, as percentages of the canvas. */
    anchor(step: number) {
      marker.copy(anchors[step]()).project(camera);
      return {
        x: THREE.MathUtils.clamp((marker.x + 1) * 50, 6, 94),
        y: THREE.MathUtils.clamp((1 - marker.y) * 50, 12, 80),
      };
    },

    dispose() {
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
        for (const material of materials) material.dispose();
      });
      signTexture.dispose();
      for (const texture of textures) texture.dispose();
      paper.dispose();
      renderer.dispose();
    },
  };
}
