import * as THREE from "three";

const SIZE = 3.6;

/** Every material fades between "run by the agency" (grey, unlit) and "in-house" (its own color, lit). */
interface Finish {
  material: THREE.MeshPhysicalMaterial;
  lit: THREE.Color;
  grey: THREE.Color;
  glow: number;
}

export interface Part {
  group: THREE.Group;
  /** Center when the machine is closed and when it is apart */
  closed: number;
  open: number;
  /** 0 = the agency, 1 = in-house */
  setOwned: (owned: number) => void;
}

function finishes() {
  const list: Finish[] = [];
  const add = (color: string, grey: string, options: THREE.MeshPhysicalMaterialParameters = {}, glow = 0) => {
    const material = new THREE.MeshPhysicalMaterial({ color, ...options });
    list.push({ material, lit: new THREE.Color(color), grey: new THREE.Color(grey), glow });
    return material;
  };
  const setOwned = (owned: number) => {
    for (const { material, lit, grey, glow } of list) {
      material.color.lerpColors(grey, lit, owned);
      material.emissiveIntensity = glow * owned;
    }
  };
  return { add, setOwned };
}

const ivory = { roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 };
const metal = { metalness: 0.65, roughness: 0.34 };

/** A flat rounded square with soft edges, centered on its own height. */
function plate(size: number, height: number, radius = 0.42, bevel = 0.05) {
  const half = size / 2 - bevel;
  const r = radius - bevel;
  const shape = new THREE.Shape();
  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half).absarc(half - r, -half + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(half, half - r).absarc(half - r, half - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-half + r, half).absarc(-half + r, half - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-half, -half + r).absarc(-half + r, -half + r, r, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 10,
  });
  return geometry.rotateX(-Math.PI / 2).translate(0, -height / 2 + bevel, 0);
}

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, y = 0) {
  const object = new THREE.Mesh(geometry, material);
  object.position.y = y;
  object.castShadow = object.receiveShadow = true;
  return object;
}

function copies(geometry: THREE.BufferGeometry, material: THREE.Material, places: [number, number, number][]) {
  const object = new THREE.InstancedMesh(geometry, material, places.length);
  const matrix = new THREE.Matrix4();
  places.forEach(([x, y, z], index) => object.setMatrixAt(index, matrix.makeTranslation(x, y, z)));
  object.castShadow = object.receiveShadow = true;
  return object;
}

function grid(count: number, step: number, y = 0) {
  const places: [number, number, number][] = [];
  const start = (-(count - 1) * step) / 2;
  for (let i = 0; i < count * count; i++) places.push([start + (i % count) * step, y, start + Math.floor(i / count) * step]);
  return places;
}

/** The portal's screen: only shapes, no invented text or numbers. */
function screenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const c = canvas.getContext("2d")!;
  const box = (x: number, y: number, w: number, h: number, color: string, r = 14) => {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  c.fillStyle = "#17171a";
  c.fillRect(0, 0, 1024, 1024);
  box(0, 0, 232, 1024, "#222226", 0);
  box(44, 48, 60, 60, "#d98a55", 30);
  [190, 262, 334, 406].forEach((y, i) => box(44, y, [144, 116, 132, 98][i], 26, i === 0 ? "#d98a55" : "#66666c"));
  box(284, 52, 330, 46, "#ededec");
  box(904, 44, 64, 64, "#66666c", 32);
  box(284, 154, 684, 236, "#c77d4e", 28);
  box(328, 200, 260, 34, "#24140b");
  box(328, 256, 380, 22, "#8b5a3c");
  box(328, 312, 156, 44, "#ededec", 22);
  [284, 640].forEach((x) => {
    box(x, 430, 328, 226, "#2b2b30", 28);
    box(x + 36, 470, 60, 60, "#e8a673", 18);
    box(x + 36, 562, 190, 24, "#ededec");
    box(x + 36, 604, 126, 18, "#8b8b90");
  });
  [700, 774, 848, 922].forEach((y, i) => {
    box(284, y, 684, 54, "#222226", 16);
    box(312, y + 17, [230, 180, 260, 200][i], 20, "#a9a9ac");
    box(862, y + 17, 78, 20, i === 1 ? "#d98a55" : "#66666c");
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function part(closed: number, open: number, build: (group: THREE.Group, add: ReturnType<typeof finishes>["add"]) => void): Part {
  const group = new THREE.Group();
  const { add, setOwned } = finishes();
  build(group, add);
  return { group, closed, open, setOwned };
}

/** Frontend, API, Data and Operations, from the top down. */
export function createParts(): Part[] {
  const frontend = part(1.08, 2.85, (group, add) => {
    group.add(mesh(plate(SIZE, 0.36), add("#e9e6e2", "#6a6a6e", ivory)));
    const texture = screenTexture();
    const screen = add("#ffffff", "#464649", { map: texture, emissive: "#ffffff", emissiveMap: texture, roughness: 0.22, clearcoat: 1 }, 0.85);
    const glass = mesh(new THREE.PlaneGeometry(3, 3).rotateX(-Math.PI / 2), screen, 0.184);
    glass.castShadow = false;
    group.add(glass);
  });

  const api = part(0.63, 1.12, (group, add) => {
    const brass = add("#f0c9a0", "#77777b", metal);
    group.add(mesh(plate(SIZE, 0.2), add("#b06a47", "#55555a", { roughness: 0.38, clearcoat: 0.7 })));
    group.add(copies(new THREE.CylinderGeometry(0.085, 0.085, 0.44, 20), brass, grid(6, 0.5)));
    // Connectors along the edges, two on each side
    const plug = plate(0.62, 0.3, 0.12, 0.03);
    const reach = SIZE / 2 - 0.02;
    group.add(copies(plug.scale(1, 1, 0.5), brass, [[-0.8, 0, reach], [0.8, 0, reach], [-0.8, 0, -reach], [0.8, 0, -reach]]));
    group.add(copies(plug.clone().rotateY(Math.PI / 2), brass, [[reach, 0, -0.8], [reach, 0, 0.8], [-reach, 0, -0.8], [-reach, 0, 0.8]]));
  });

  const data = part(-0.14, -0.85, (group, add) => {
    const deck = add("#34343a", "#3f3f43", { roughness: 0.42, clearcoat: 0.5 });
    group.add(mesh(plate(SIZE, 0.12, 0.42, 0.03), deck, -0.44), mesh(plate(SIZE, 0.12, 0.42, 0.03), deck, 0.44));
    const spots = grid(3, 1.08);
    group.add(copies(new THREE.CylinderGeometry(0.46, 0.46, 0.76, 48), add("#e9e6e2", "#727276", ivory), spots));
    const ring = new THREE.TorusGeometry(0.462, 0.026, 10, 48).rotateX(Math.PI / 2);
    const rings = [-0.18, 0.02, 0.22].flatMap((y) => grid(3, 1.08, y));
    group.add(copies(ring, add("#d98a55", "#525257", { emissive: "#d9692c", roughness: 0.4 }, 1.4), rings));
  });

  const operations = part(-1.17, -2.85, (group, add) => {
    const frame = add("#47474e", "#505055", { roughness: 0.4, clearcoat: 0.5 });
    group.add(mesh(plate(SIZE, 0.14, 0.42, 0.03), frame, 0.42), mesh(plate(SIZE, 0.4), frame, -0.3));
    const fins: [number, number, number][] = Array.from({ length: 15 }, (_, i) => [-1.47 + i * 0.21, 0.13, 0]);
    group.add(copies(new THREE.BoxGeometry(0.07, 0.5, 3.3), add("#d08a58", "#77777b", metal), fins));
    // Status lights on the front edges
    const lamp = add("#ffd9b8", "#39393c", { emissive: "#ffb27a", roughness: 0.3 }, 2.6);
    const edge = SIZE / 2 + 0.005;
    const lights: [number, number, number][] = [-0.36, -0.12, 0.12, 0.36].flatMap((x) => [[x, -0.3, edge], [edge, -0.3, x]] as [number, number, number][]);
    group.add(copies(new THREE.SphereGeometry(0.045, 16, 12), lamp, lights));
  });

  return [frontend, api, data, operations];
}

/** A small dark room with a few large lights, only seen as reflections. */
export function createRoom(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color("#131315");
  const light = (color: string, strength: number, size: [number, number], position: [number, number, number]) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(...size), material);
    panel.position.set(...position);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  };
  light("#fff1e6", 7, [7, 5], [-5, 7, 4]);
  light("#fff0e4", 4.5, [3, 8], [8, 2, 2]);
  light("#e8a673", 4.5, [2, 8], [-8, 0, -4]);
  light("#e8a673", 5, [9, 1.4], [0, 4, -8]);
  light("#ffe6d6", 1.6, [9, 5], [1, 1, 9]);
  const generator = new THREE.PMREMGenerator(renderer);
  const { texture } = generator.fromScene(room, 0.03);
  generator.dispose();
  return texture;
}
